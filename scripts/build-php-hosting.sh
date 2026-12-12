#!/usr/bin/env bash
# Builds the PHP + MySQL hosting package: plain HTML site (Next.js static export) + PHP admin/API.
# Output: dist/ujjaindia-website-php-mysql.zip   (run from the project root: bash scripts/build-php-hosting.sh)
set -euo pipefail
ROOT=$(pwd); WORK=${WORK:-/tmp/ujj-php-build}; OUT=$ROOT/dist
mkdir -p "$WORK" "$OUT"
rm -rf "$WORK/src" "$WORK/public" "$WORK/out" "$WORK/.next"
cp -r src public package.json package-lock.json tsconfig.json "$WORK/"
cd "$WORK"
rm -rf src/app/api src/app/admin src/proxy.ts src/components/admin
sed -i 's/^export const dynamicParams = true;/export const dynamicParams = false;/; /^export const revalidate = /d' \
  'src/app/insights/[slug]/page.tsx' 'src/app/portfolio/[slug]/page.tsx' src/app/insights/page.tsx src/app/portfolio/page.tsx src/app/page.tsx src/app/sitemap.ts
sed -i 's#const OFFLINE_URL = "/offline";#const OFFLINE_URL = "/offline/";#; s#const VERSION = "ujj-v1";#const VERSION = "ujj-php-v1";#' public/sw.js
cat > next.config.ts <<'CFG'
import type { NextConfig } from "next";
const nextConfig: NextConfig = { poweredByHeader: false, output: "export", trailingSlash: true, images: { unoptimized: true } };
export default nextConfig;
CFG
[ -d node_modules ] && cmp -s package-lock.json node_modules/.package-lock.json 2>/dev/null || npm ci --no-audit --no-fund >/dev/null
NEXT_PUBLIC_PHP_API=1 DATABASE_URL= npx next build > build.log 2>&1 || { tail -30 build.log; exit 1; }

PKG=$WORK/pkg/ujjaindia-website; rm -rf "$WORK/pkg"; mkdir -p "$PKG"
cp -r out "$PKG/public_html"
cp -r "$ROOT/php-hosting/public_html/." "$PKG/public_html/"
cp "$ROOT/php-hosting/database.sql" "$ROOT/php-hosting/INSTALL.txt" "$PKG/"
rm -f "$OUT/ujjaindia-website-php-mysql.zip"
(cd "$WORK/pkg" && zip -qr "$OUT/ujjaindia-website-php-mysql.zip" ujjaindia-website -x '*.DS_Store')
echo "Built $OUT/ujjaindia-website-php-mysql.zip"
