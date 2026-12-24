import fs from 'node:fs';
import path from 'node:path';

/**
 * Downloads original Murlidhar Sweets brand assets from www.murlidharsweets.in (cdn.dotpe.in/longtail/*/8770883/*)
 * into organized local folders under public/images/ and writes public/images/ASSET_MANIFEST.json.
 * Reuse status is flagged for owner confirmation prior to commercial launch.
 */

const PUBLIC_IMAGES = path.resolve(process.cwd(), 'public', 'images');
const raw = JSON.parse(fs.readFileSync('scripts/_tmp/next_data.json', 'utf8'));
const ssr = raw?.props?.pageProps?.ssrStore ?? {};

const dirs = ['brand', 'banners', 'categories', 'products', 'gifting', 'store'];
for (const d of dirs) {
  fs.mkdirSync(path.join(PUBLIC_IMAGES, d), { recursive: true });
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const assets = [];

// 1. Brand logo & favicon
assets.push({
  url: 'https://cdn.dotpe.in/longtail/store-logo/8770883/iXunljGN.webp',
  dest: 'brand/murlidhar-logo.webp',
  association: 'Brand Logo',
  type: 'brand',
});
assets.push({
  url: 'https://cdn.dotpe.in/longtail/favicon/8770883/8wzXsPE6.png',
  dest: 'brand/murlidhar-favicon.png',
  association: 'Favicon',
  type: 'brand',
});

// 2. Hero banners (desktop + mobile)
const heroWidget = ssr?.jsonWidgetsReducer?.widgets?.['widget-668bd97f6684e054a7503154']?.props ?? {};
(heroWidget.images ?? []).forEach((img, idx) => {
  const url = img.image_url || img.src;
  if (url && url.includes('8770883')) {
    assets.push({
      url,
      dest: `banners/hero-desktop-${idx + 1}.webp`,
      association: `Hero Banner Desktop ${idx + 1}`,
      type: 'banner',
    });
  }
});
(heroWidget.imagesMobile ?? []).forEach((img, idx) => {
  const url = img.image_url || img.src;
  if (url && url.includes('8770883')) {
    assets.push({
      url,
      dest: `banners/hero-mobile-${idx + 1}.webp`,
      association: `Hero Banner Mobile ${idx + 1}`,
      type: 'banner',
    });
  }
});

// 3. Official categories (27)
const cats = ssr?.catalogReducer?.categories ?? [];
cats.forEach((c) => {
  const url = c.image || c.image_url || '';
  if (!url || !url.includes('8770883')) return;
  const slug = slugify(c.name);
  const isGift = /gift|diwali|hamper/i.test(c.name);
  assets.push({
    url,
    dest: `${isGift ? 'gifting' : 'categories'}/${slug}.webp`,
    association: c.name,
    type: isGift ? 'gifting' : 'category',
  });
});

// 4. Official collections (20) — save distinct high-res images into products/ or gifting/
const cols = ssr?.catalogReducer?.collections ?? [];
cols.forEach((c) => {
  const url = c.image || c.image_url || '';
  if (!url || !url.includes('8770883')) return;
  const slug = slugify(c.name);
  const isGift = /gift|diwali|hamper/i.test(c.name);
  assets.push({
    url,
    dest: `${isGift ? 'gifting' : 'products'}/col-${slug}.webp`,
    association: c.name,
    type: isGift ? 'gifting' : 'collection',
  });
});

async function download(url, destPath) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MurlidharSweetsRedesign/1.0)' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  return buf.length;
}

async function main() {
  const manifest = [];
  for (const a of assets) {
    const destPath = path.join(PUBLIC_IMAGES, a.dest);
    try {
      const bytes = await download(a.url, destPath);
      manifest.push({
        sourceUrl: a.url,
        localPath: `/images/${a.dest}`,
        association: a.association,
        type: a.type,
        bytes,
        reuseStatus: 'Referenced from official murlidharsweets.in storefront — confirm commercial reuse permission with business owner.',
      });
      console.log(`OK: ${a.dest} (${Math.round(bytes / 1024)} KB)`);
    } catch (err) {
      console.warn(`ERR: ${a.dest}: ${err.message}`);
    }
  }

  fs.writeFileSync(
    path.join(PUBLIC_IMAGES, 'ASSET_MANIFEST.json'),
    JSON.stringify(
      {
        brand: 'Murlidhar Sweets',
        referenceWebsite: 'https://www.murlidharsweets.in/',
        generatedAt: new Date().toISOString(),
        totalAssets: manifest.length,
        note: 'All images downloaded locally from the official Murlidhar Sweets reference site. Replace any low-resolution asset with studio photography prior to launch.',
        assets: manifest,
      },
      null,
      2,
    ),
    'utf8',
  );
  console.log(`\nDownloaded ${manifest.length}/${assets.length} original assets.`);
}

main();
