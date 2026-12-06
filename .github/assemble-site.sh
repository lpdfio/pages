#!/usr/bin/env bash
#
# Builds the folder that gets deployed: the static site in www/, with the docs site's build
# (docs-site/dist) served at /docs in place of the old docs, and the guides' build (docs-site/guides/dist) at /guides.
#
# www/docs is left out. It holds the docs markdown, which docs-site reads at build time, and the old
# docs page; neither is served any more. Run it after `npm run build` and `npm run build:guides` in docs-site.
#
# Usage: assemble-site.sh <output-dir>
set -euo pipefail

out=${1:?usage: assemble-site.sh <output-dir>}
docs=docs-site/dist
guides=docs-site/guides/dist

if [ ! -f "$docs/index.html" ]; then
    echo "::error::$docs/index.html is missing — build the docs first ('npm run build' in docs-site)"
    exit 1
fi

if [ ! -f "$guides/index.html" ]; then
    echo "::error::$guides/index.html is missing — build the guides first ('npm run build:guides' in docs-site)"
    exit 1
fi

rm -rf "$out"
mkdir -p "$out/docs"
cp -a www/. "$out/"
rm -rf "$out/docs"
mkdir -p "$out/docs"
cp -a "$docs/." "$out/docs/"
mkdir -p "$out/guides"
cp -a "$guides/." "$out/guides/"

# The docs as text for language models (starlight-llms-txt in docs-site/astro.config.mjs). llms.txt lists the texts,
# with absolute links to them under /docs, and the convention looks for it at the root of the site.
if [ ! -f "$out/docs/llms.txt" ]; then
    echo "::error::$out/docs/llms.txt is missing — the docs build did not write it"
    exit 1
fi
cp "$out/docs/llms.txt" "$out/llms.txt"

# The pre stage is served from a branch, and Pages runs Jekyll over a branch: it drops every folder
# whose name starts with an underscore, which is where Starlight puts its CSS and JS (_astro).
touch "$out/.nojekyll"

# Draws what the pages fill in with script into their HTML: the text of the support and license pages, the tiers of
# the pricing page, and the links of the nav and the footer. A reader that doesn't run script gets the page, not an
# empty one. It loads the bundle each page names, so it runs on the assembled copy; the links carry the placeholders
# set-stage.sh replaces.
node docs-site/scripts/prerender-pages.mjs "$out"
for page in support license; do
    if ! grep -q '<h1' "$out/$page/index.html"; then
        echo "::error::$out/$page/index.html has no text in its HTML — the prerender did not draw it"
        exit 1
    fi
done
if [ "$(grep -o 'class="tier-card tier-card--' "$out/pricing/index.html" | wc -l)" -ne 3 ]; then
    echo "::error::$out/pricing/index.html does not have its three tiers in its HTML — the prerender did not draw them"
    exit 1
fi

# Fail here rather than deploy the wrong thing.
if [ -e "$out/docs/content" ] || grep -q 'docs-landing' "$out/docs/index.html"; then
    echo "::error::the old docs are still in $out/docs"
    exit 1
fi
if [ ! -f "$out/docs/pagefind/pagefind.js" ]; then
    echo "::error::the docs search index is missing from $out/docs/pagefind"
    exit 1
fi

if [ ! -f "$out/guides/pagefind/pagefind.js" ]; then
    echo "::error::the guides' search index is missing from $out/guides/pagefind"
    exit 1
fi

echo "Assembled $out: $(find "$out" -type f | wc -l) files, docs at /docs, guides at /guides"
