import { GetServerSideProps } from 'next';

const Sitemap = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const baseUrl = 'https://voxora-ashy.vercel.app';
  const pages = [
    '',
    'dashboard',
    'owner',
    'manager',
    'super-admin',
    'admin',
    'bd',
    'agency',
    'host',
    'coins-seller',
    'users',
    'rooms',
    'hosts',
    'family',
    'events',
    'gift-store',
    'store',
    'vip',
    'notifications',
    'search',
    'wallet',
    'ranking',
    'reports',
    'settings',
    'profile',
    'terms',
    'about',
    'help-center',
    'unauthorized',
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${pages
      .map((page) => {
        const path = page === '' ? '' : `/${page}`;
        return `<url><loc>${baseUrl}${path}</loc><changefreq>daily</changefreq><priority>0.8</priority></url>`;
      })
      .join('')}
  </urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default Sitemap;
