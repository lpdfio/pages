// Checks that the demo on the landing page starts: it serves a built site, opens it in headless Chrome, scrolls the
// demo into view, and waits until the example select is enabled, the editor holds the example and the viewer has drawn
// a page of its PDF.
//
// The demo loads its engine, its glue and the viewer at runtime, from files beside its script. A file that isn't
// where the code looks for it builds and deploys fine, and the demo shows an error only in the visitor's browser. That
// is how a browser.js built from lpdf-js main, which looks for the engine in a wasm/ folder, went to lpdf.io with the
// engine beside it. check-demo-engine.mjs reads the files; this runs them.
//
// Every request outside the local server is answered with nothing, so the analytics never runs. On a failure it prints
// what the demo shows as its error and every request of the local site that failed.
//
// Chrome is the one at CHROME_PATH or CHROME_BIN (GitHub's Ubuntu runners set CHROME_BIN), or the one installed in the
// usual place for the machine.
//
// Usage: node scripts/check-demo.mjs <site-dir>     exits 1 when the demo doesn't start

import { existsSync, promises as fs } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const CHROME = [
    process.env.CHROME_PATH,
    process.env.CHROME_BIN,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
].filter(Boolean);

// What the site serves, by extension. A wasm served as anything but application/wasm is compiled from its bytes
// rather than streamed, so the type matters to how the engine starts.
const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json',
    '.wasm': 'application/wasm',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.pfb': 'application/octet-stream',
    '.bcmap': 'application/octet-stream',
    '.xml': 'application/xml',
    '.pdf': 'application/pdf',
};
const STEP_TIMEOUT_MS = 60000;

const [siteArg] = process.argv.slice(2);
if (!siteArg)
{
    console.error('Usage: node scripts/check-demo.mjs <site-dir>');
    process.exit(2);
}
const site = path.resolve(siteArg);

/** Serves `site` on a free port of 127.0.0.1, a folder's address as its index.html. */
async function serve()
{
    const server = createServer(async (request, response) =>
    {
        const address = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
        let file = path.join(site, address);
        if (!file.startsWith(site)) return response.writeHead(403).end();
        if (address.endsWith('/')) file = path.join(file, 'index.html');
        try
        {
            const body = await fs.readFile(file);
            response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' }).end(body);
        }
        catch
        {
            response.writeHead(404).end();
        }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    return server;
}

function launch()
{
    const executablePath = CHROME.find(candidate => existsSync(candidate));
    if (!executablePath) throw new Error(`no Chrome found; set CHROME_PATH (looked in ${CHROME.join(', ')})`);
    // Ubuntu 24.04 keeps Chrome's sandbox from starting on GitHub's runners.
    return puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
}

const server = await serve();
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await launch();
const failedRequests = [];
let failure = null;

try
{
    const page = await browser.newPage();
    await page.setViewport({ width: 1350, height: 940 });
    await page.setRequestInterception(true);
    page.on('request', request => (request.url().startsWith(origin) ? request.continue() : request.respond({ status: 204, body: '' })));
    page.on('response', response => response.url().startsWith(origin) && response.status() >= 400
        && failedRequests.push(`${response.status()} ${response.url().slice(origin.length)}`));
    page.on('requestfailed', request => request.url().startsWith(origin)
        && failedRequests.push(`${request.failure()?.errorText} ${request.url().slice(origin.length)}`));

    await page.goto(`${origin}/`, { waitUntil: 'load' });
    if (!await page.$('lpdf-demo')) throw new Error('the landing page has no <lpdf-demo>');

    // The demo starts when it is scrolled into view.
    await page.evaluate(() => document.querySelector('lpdf-demo').scrollIntoView({ block: 'center' }));
    try
    {
        await page.waitForSelector('#lpdf-select:not([disabled])', { timeout: STEP_TIMEOUT_MS });
        await page.waitForFunction(() => document.querySelector('lpdf-demo .cm-line')?.textContent.trim().length > 0,
            { timeout: STEP_TIMEOUT_MS });
        const viewer = await (await page.waitForSelector('lpdf-demo iframe.lpdf-viewer-frame')).contentFrame();
        await viewer.waitForSelector('#viewer .page canvas', { visible: true, timeout: STEP_TIMEOUT_MS });
    }
    catch (error)
    {
        const shown = await page.evaluate(() => document.querySelector('lpdf-demo .lpdf-placeholder--error')?.textContent.trim());
        throw new Error(shown ? `the demo shows: ${shown}` : `the demo didn't start: ${error.message}`);
    }
}
catch (error)
{
    failure = error.message;
}
finally
{
    await browser.close();
    server.close();
}

if (failure)
{
    console.error(`::error::The demo on the landing page doesn't start. ${failure}`);
    for (const request of failedRequests) console.error(`  ${request}`);
    process.exit(1);
}
console.log('The demo started: the engine loaded and the viewer drew the example.');
