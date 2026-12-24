// Copies the docs markdown (www/docs/content) into Starlight's content folder, converting it
// on the way. The source files are never modified.
//
// Conversions:
//   - the first "# Heading" becomes the page title in frontmatter
//   - the first paragraph becomes the page description (meta description)
//   - page-meta.json gives a page the title and description search results show, in place of its heading and first
//     paragraph; see README.md
//   - "?p=doc/layout/row" links become "/docs/doc/layout/row/"
//   - "::: sdk js ... :::" sections become Starlight <Tabs>, which makes the page .mdx;
//     headings inside them move one level down, and the page's contents list level 2 only
//   - each XML block becomes tabs with the same snippet in the languages in CODE_TABS, generated
//     by the engine
//   - standalone "---" lines outside code are dropped, as the current renderer hides <hr>
//
// All tabs share one sync key, so a language picked in the header, in a code block or on the
// install page shows everywhere, and Starlight remembers it across pages.
//
// Usage: node scripts/sync-content.mjs            one sync
//        node scripts/sync-content.mjs --watch    sync, then resync on every change

import { promises as fs, watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const SRC = path.resolve(root, '../www/docs/content');
const EXTRA = path.resolve(root, 'extra');
const DEST = path.resolve(root, 'src/content/docs');
const CODEGEN = path.resolve(root, '../www/assets/js/lpdf-demo');
const BASE = '/docs';
const PAGE_META = path.resolve(root, 'page-meta.json');

// The pages in these folders are the XML reference, and their title in search results says so.
const REFERENCE_FOLDERS = ['doc/', 'xml/', 'data/'];
const REFERENCE_SUFFIX = ' — Lpdf XML reference';

// The sync key and labels are shared with src/components/code-lang-select.astro.
const SYNC_KEY = 'lang';
const SDK_LABELS = { js: 'JavaScript', python: 'Python', java: 'Java', dotnet: 'C#', php: 'PHP' };

// The languages the generated code is shown in, in tab order: JavaScript, Python, Java, C# and PHP. The SDKs share
// one API: the attribute classes and constants of each follow lpdf.xsd, so the code reads alike in every language.
// Two checks stand behind the code. Each SDK's CI has the generator write the code of every fixture of core and of a
// document for every attribute and every value of an enumeration of the schema (one value of the others), builds it
// with the SDK, and fails when it renders another PDF than the XML (scripts/check-codegen-sdk.mjs in lpdfio/lpdf). It
// leaves out what the generator cannot write, which is data binding, and what the engine ignores. So a
// name an SDK lacks is found for nearly every attribute, not only where an example uses it. scripts/check-codegen.mjs
// here runs the JavaScript of every XML example in these docs with the JS SDK and fails on the same terms, on every
// `npm run check`: only JavaScript, but these very examples, whose elements combine in ways the corpus, one attribute
// at a time, does not. The generator's targets are js,
// python, java, dotnet and php; the C# code is highlighted as csharp.
const CODE_TABS = [
    { target: 'js', lang: 'js' },
    { target: 'python', lang: 'python' },
    { target: 'java', lang: 'java' },
    { target: 'dotnet', lang: 'csharp' },
    { target: 'php', lang: 'php' },
];

let codegenLoad;

/**
 * Loads the engine's XML-to-code generator: the same WASM build the site's demo runs in the
 * browser, run here once per process so the pages ship the generated code as plain HTML.
 */
function loadCodegen()
{
    codegenLoad ??= (async () =>
    {
        const web = await import(pathToFileURL(path.join(CODEGEN, 'lpdf-web.js')).href);
        await web.default({ module_or_path: await fs.readFile(path.join(CODEGEN, 'lpdf_bg.wasm')) });
        return (xml, target) => web.codegen_fragment_wasm(xml, JSON.stringify({ target }));
    })();
    return codegenLoad;
}

async function walk(dir, rel = '')
{
    const out = [];
    let entries = [];
    try { entries = await fs.readdir(path.join(dir, rel), { withFileTypes: true }); }
    catch { return out; }
    for (const e of entries)
    {
        const r = rel ? `${rel}/${e.name}` : e.name;
        if (e.isDirectory()) out.push(...await walk(dir, r));
        else if (/\.mdx?$/.test(e.name)) out.push(r);
    }
    return out;
}

/** Plain text of the first prose paragraph, for the meta description. */
function firstParagraph(body)
{
    let inFence = false;
    const para = [];
    for (const line of body.split('\n'))
    {
        if (/^```/.test(line)) { inFence = !inFence; if (para.length) break; continue; }
        if (inFence) continue;
        const t = line.trim();
        if (!t) { if (para.length) break; continue; }
        if (/^(#|\||[-*+] |\d+\. |:::|<|>|import )/.test(t)) { if (para.length) break; continue; }
        para.push(t);
    }
    let text = para.join(' ')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/`([^`]*)`/g, '$1')
        .replace(/(\*\*|__|\*|_)(\S[^*_]*?)\1/g, '$2')
        .replace(/\s+/g, ' ')
        .trim();
    if (text.length > 160)
    {
        text = text.slice(0, 157);
        text = text.slice(0, text.lastIndexOf(' ')) + '…';
    }
    return text;
}

/**
 * Moves "##" and "###" headings one level down, under the "##" the page puts above the tabs, so the
 * headings stay in order from that one.
 */
function demoteHeadings(md)
{
    let inFence = false;
    return md.split('\n').map(line =>
    {
        if (/^```/.test(line)) inFence = !inFence;
        return !inFence && /^#{2,3} /.test(line) ? `#${line}` : line;
    }).join('\n');
}

/**
 * Turns each run of "::: sdk" sections into Starlight tabs.
 *
 * @returns the body, and whether a tab holds a heading.
 */
function sdkToTabs(body)
{
    let headings = false;
    const converted = body.replace(/(?:^::: sdk \w+\n[\s\S]*?^:::[ \t]*$\n*)+/gm, run =>
    {
        const items = [...run.matchAll(/^::: sdk (\w+)\n([\s\S]*?)^:::[ \t]*$/gm)].map(([, sdk, inner]) =>
        {
            const demoted = demoteHeadings(inner.trim());
            headings ||= demoted !== inner.trim();
            return `<TabItem label="${SDK_LABELS[sdk] ?? sdk}">\n\n${demoted}\n\n</TabItem>`;
        });
        return `<Tabs syncKey="${SYNC_KEY}">\n\n${items.join('\n\n')}\n\n</Tabs>\n\n`;
    });
    return { body: converted, headings };
}

/** The number of top-level elements in an XML snippet. */
function rootCount(xml)
{
    let depth = 0;
    let roots = 0;
    for (const tag of xml.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/)?[a-zA-Z][^>]*?(\/)?>/g))
    {
        const [, closing, selfClosing] = tag;
        if (closing) depth--;
        else
        {
            if (depth === 0) roots++;
            if (!selfClosing) depth++;
        }
    }
    return roots;
}

/**
 * The same XML snippet in each language in CODE_TABS, or the reason it stays XML only. The generator falls back
 * to L.element for an element it does not know and leaves TODO comments for features it cannot express
 * (data binding), which the SDKs do not have; the JavaScript parse catches a snippet that is not code.
 */
function generateCode(xml, codegen)
{
    // Several root elements come out as several statements with nothing between them.
    if (rootCount(xml) > 1) return { reason: 'several root elements' };
    // A map of LCrossIndustryInvoice is a file of its own, which no builder writes.
    if (/^\s*(<!--[\s\S]*?-->\s*)*<cross-industry-invoice-map\b/.test(xml)) return { reason: 'an invoice map, not a document' };

    const variants = [];
    for (const { target, lang } of CODE_TABS)
    {
        let code;
        try { code = codegen(xml, target).trimEnd(); }
        catch (err) { return { reason: `generator error: ${err}` }; }
        if (code.includes('L.element(') || code.includes('L::element(') || code.includes('L.Element(')) return { reason: 'unknown element' };
        if (code.includes('TODO')) return { reason: 'unsupported feature' };
        variants.push({ label: SDK_LABELS[target], lang, code });
    }
    // Compiles only, never runs: the code is the generator's own output.
    try { new vm.Script(variants[0].code); }
    catch { return { reason: 'invalid code' }; }
    return { variants };
}

/**
 * Turns each XML block into tabs: XML first, then the generated SDK code. Blocks inside
 * "::: sdk" sections are SDK configuration (a .csproj, say) and stay as written, as does any
 * block the generator cannot express.
 */
function xmlToCodeTabs(body, rel, codegen, xmlOnly)
{
    const lines = body.split('\n');
    const out = [];
    let inSdk = false;
    let block = 0;
    for (let i = 0; i < lines.length; i++)
    {
        const line = lines[i];
        if (/^::: sdk \w+\s*$/.test(line)) inSdk = true;
        else if (/^:::\s*$/.test(line)) inSdk = false;

        if (!/^```/.test(line)) { out.push(line); continue; }

        let end = i + 1;
        while (end < lines.length && !/^```\s*$/.test(lines[end])) end++;
        const fence = lines.slice(i, end + 1);
        i = end;

        if (!/^```xml\s*$/.test(line) || inSdk) { out.push(...fence); continue; }
        block++;
        const xml = fence.slice(1, -1).join('\n');
        const { variants, reason } = generateCode(xml, codegen);
        if (!variants)
        {
            xmlOnly.push(`${rel} block ${block}: ${reason}`);
            out.push(...fence);
            continue;
        }
        const items = [
            `<TabItem label="XML">\n\n${fence.join('\n')}\n\n</TabItem>`,
            ...variants.map(({ label, lang, code }) => `<TabItem label="${label}">\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n</TabItem>`),
        ];
        out.push(`<Tabs syncKey="${SYNC_KEY}">\n\n${items.join('\n\n')}\n\n</Tabs>`);
    }
    return out.join('\n');
}

/**
 * What search results and shared links show for a page: the `<title>` and og:title, and the description. The page's
 * own heading and the sidebar stay short, so the title is only set as `head` frontmatter, and only where the page has
 * something better to say than its heading.
 */
function searchMeta(rel, heading, body, meta)
{
    const key = rel.replace(/\.mdx?$/, '');
    const title = meta[key]?.title
        ?? (REFERENCE_FOLDERS.some(folder => key.startsWith(folder)) ? heading + REFERENCE_SUFFIX : undefined);
    return { title, description: meta[key]?.description ?? firstParagraph(body) };
}

function transform(rel, text, codegen, xmlOnly, meta)
{
    const lines = text.replace(/\r\n/g, '\n').split('\n');

    let title = path.basename(rel).replace(/\.mdx?$/, '');
    const first = lines.findIndex(l => l.trim() !== '');
    if (first >= 0 && /^# /.test(lines[first]))
    {
        title = lines[first].slice(2).trim();
        lines.splice(first, 1);
    }

    let inFence = false;
    const kept = [];
    for (const line of lines)
    {
        if (/^```/.test(line)) inFence = !inFence;
        if (!inFence && /^---\s*$/.test(line)) continue;
        kept.push(line);
    }
    let body = kept.join('\n').replace(/^\n+/, '');

    body = body.replace(/\]\(\/?\?p=([^)#\s]+)(#[^)\s]*)?\)/g,
        (_, p, hash = '') => `](${BASE}/${p.replace(/\./g, '/')}/${hash})`);

    const { title: searchTitle, description } = searchMeta(rel, title, body, meta);

    const tabs = sdkToTabs(xmlToCodeTabs(body, rel, codegen, xmlOnly));
    body = tabs.body;

    let ext = '.md';
    if (body.includes('<Tabs '))
    {
        ext = '.mdx';
        body = `import { Tabs, TabItem } from '@astrojs/starlight/components';\n\n${body}`;
    }

    const fm = ['---', `title: ${JSON.stringify(title)}`];
    if (description) fm.push(`description: ${JSON.stringify(description)}`);
    if (searchTitle)
    {
        // Starlight takes a page's own `<title>` and og:title in place of the ones it builds from the heading.
        fm.push(
            'head:',
            '  - tag: title',
            `    content: ${JSON.stringify(searchTitle)}`,
            '  - tag: meta',
            '    attrs:',
            '      property: og:title',
            `      content: ${JSON.stringify(searchTitle)}`);
    }
    // "On this page" lists levels 2 and 3, so the headings inside tabs, at level 3, would be listed once per tab.
    if (tabs.headings) fm.push('tableOfContents:', '  maxHeadingLevel: 2');
    fm.push('---', '', '');
    return {
        out: rel.replace(/\.mdx?$/, ext),
        content: fm.join('\n') + body,
        page: { title: searchTitle ?? title, description },
    };
}

/**
 * Syncs the content once. Returns the title and description each page gets in search results, by the page's path
 * in the content folder.
 */
export async function syncOnce()
{
    const outputs = new Map();
    const pages = new Map();
    const codegen = await loadCodegen();
    const meta = JSON.parse(await fs.readFile(PAGE_META, 'utf8'));
    const xmlOnly = [];

    for (const rel of await walk(SRC))
    {
        const { out, content, page } = transform(rel, await fs.readFile(path.join(SRC, rel), 'utf8'), codegen, xmlOnly, meta);
        outputs.set(out, content);
        pages.set(rel.replace(/\.mdx?$/, ''), page);
    }
    // Pages written for the site rather than taken from the markdown, such as the landing page.
    for (const rel of await walk(EXTRA))
    {
        outputs.set(rel, await fs.readFile(path.join(EXTRA, rel), 'utf8'));
    }

    let written = 0;
    for (const [rel, content] of outputs)
    {
        const file = path.join(DEST, rel);
        let current = null;
        try { current = await fs.readFile(file, 'utf8'); } catch { /* new file */ }
        if (current === content) continue;
        await fs.mkdir(path.dirname(file), { recursive: true });
        await fs.writeFile(file, content, 'utf8');
        written++;
    }

    let removed = 0;
    for (const rel of await walk(DEST))
    {
        if (outputs.has(rel)) continue;
        await fs.rm(path.join(DEST, rel));
        removed++;
    }

    console.log(`[sync] ${outputs.size} pages, ${written} written, ${removed} removed`);
    if (xmlOnly.length) console.log(`[sync] ${xmlOnly.length} XML blocks without code tabs:\n  ${xmlOnly.join('\n  ')}`);
    return pages;
}

export function watchContent()
{
    let timer;
    const resync = () =>
    {
        clearTimeout(timer);
        timer = setTimeout(() => syncOnce().catch(err => console.error('[sync]', err)), 150);
    };
    for (const dir of [SRC, EXTRA]) watch(dir, { recursive: true }, resync);
    watch(PAGE_META, resync);
    console.log(`[sync] watching ${path.relative(root, SRC)}, ${path.relative(root, EXTRA)} and ${path.relative(root, PAGE_META)}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
{
    await syncOnce();
    if (process.argv.includes('--watch')) watchContent();
}
