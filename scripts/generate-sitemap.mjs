import fs from 'node:fs';
import path from 'node:path';

const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

const routes = [
  '/',
  '/privacy-policy',
  '/collection/kaju-katri',
  '/collection/dryfruit-sweets',
  '/collection/milk-sweets',
  '/collection/pedas',
  '/collection/bengali-sweets',
  '/collection/laddu',
  '/collection/halwa',
  '/collection/besan-sweets',
  '/collection/no-sugar-sweets',
  '/collection/namkeen-farsan',
  '/collection/gifting',
  '/collection/festive-specials',
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${siteUrl ? `${siteUrl}${route}` : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
  console.log(`Generated dist/sitemap.xml with ${routes.length} URLs.`);
}
