#!/usr/bin/env bash
#
# Points an assembled site at one stage.
#
# The committed lpdf-pages*.js bundles carry three deploy-time placeholders, __PORTAL_URL__, __PAGES_URL__
# and __CODESENSE_URL__ (check-sentinels.sh guards that), and so do the pages once assemble-site.sh has drawn
# the footer's links into them. The portal and Terms, Privacy and Refunds are Codesense-wide, not lpdf's, so
# they live on codesense.dev for every product (my.codesense.dev and codesense.dev); only the marketing site is
# on lpdf.io.
#
# Prod carries no 'pre' anywhere: my.codesense.dev, codesense.dev, lpdf.io. Pre gets its own CNAME; prod keeps
# the committed one.
#
# Usage: set-stage.sh <site-dir> pre|prod
set -euo pipefail

site=${1:?usage: set-stage.sh <site-dir> pre|prod}
stage=${2:?usage: set-stage.sh <site-dir> pre|prod}
# Each kind of page loads its own bundle (lpdf-pages.js, lpdf-pages-pricing.js, ...), and every one carries the placeholders.
bundles=("$site"/assets/js/lpdf-pages*.js)
if [ ! -f "${bundles[0]}" ]; then
    echo "::error::no lpdf-pages*.js bundle in $site/assets/js"
    exit 1
fi

case "$stage" in
    pre)
        portal=https://my-pre.codesense.dev
        pages=https://pre.lpdf.io
        codesense=https://pre.codesense.dev
        ;;
    prod)
        portal=https://my.codesense.dev
        pages=https://lpdf.io
        codesense=https://codesense.dev
        ;;
    *)
        echo "::error::unknown stage '$stage' — expected pre or prod"
        exit 1
        ;;
esac

sed -i "s|__PORTAL_URL__|$portal|g" "${bundles[@]}"
sed -i "s|__PAGES_URL__|$pages|g" "${bundles[@]}"
sed -i "s|__CODESENSE_URL__|$codesense|g" "${bundles[@]}"

# The pages carry them too, in the links the footer drew into them (assemble-site.sh runs the prerender).
grep -rl --null -E '__PORTAL_URL__|__PAGES_URL__|__CODESENSE_URL__' "$site" --include='*.html' | while IFS= read -r -d '' page; do
    sed -i "s|__PORTAL_URL__|$portal|g" "$page"
    sed -i "s|__PAGES_URL__|$pages|g" "$page"
    sed -i "s|__CODESENSE_URL__|$codesense|g" "$page"
done || true

if [ "$stage" = pre ]; then
    echo "pre.lpdf.io" > "$site/CNAME"
fi

# Pre must stay out of search results. Prod allows everything, as it did with no robots file, and
# points crawlers at both sitemaps: the pages' (www/sitemap.xml, from sitemap.yaml) and the docs'.
if [ "$stage" = pre ]; then
    printf 'User-agent: *\nDisallow: /\n' > "$site/robots.txt"
else
    printf 'User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\nSitemap: %s/docs/sitemap-index.xml\n' "$pages" "$pages" > "$site/robots.txt"
fi

# Check what was written, so a stage never ships with a placeholder left in or another stage's host.
if grep -qE '__PORTAL_URL__|__PAGES_URL__|__CODESENSE_URL__' "${bundles[@]}" || grep -rqE '__PORTAL_URL__|__PAGES_URL__|__CODESENSE_URL__' "$site" --include='*.html'; then
    echo "::error::a placeholder is still in a bundle or a page after setting the $stage URLs"
    exit 1
fi
# pre\.codesense\.dev finds my-pre.codesense.dev too
if [ "$stage" = prod ] && { grep -qE 'pre\.codesense\.dev|pre\.lpdf\.io' "${bundles[@]}" "$site/CNAME" \
        || grep -rqE 'pre\.codesense\.dev|pre\.lpdf\.io' "$site" --include='*.html'; }; then
    echo "::error::the prod site refers to a pre host"
    exit 1
fi
expected=$([ "$stage" = pre ] && echo pre.lpdf.io || echo lpdf.io)
if [ "$(tr -d '[:space:]' < "$site/CNAME")" != "$expected" ]; then
    echo "::error file=$site/CNAME::CNAME is not $expected"
    exit 1
fi

echo "Set $site to $stage: portal $portal, pages $pages, codesense.dev $codesense"
