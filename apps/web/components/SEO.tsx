import Head from 'next/head';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
}

export function SEO({ title, description, image, url }: SEOProps) {
  const safeUrl = url ?? 'https://voxora-ashy.vercel.app';
  const safeImage = image ?? `${safeUrl}/favicon.svg`;

  return (
    <Head>
      <title>{title} | Voxora</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#070b17" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${title} | Voxora`} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={safeImage} />
      <meta property="og:url" content={safeUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${title} | Voxora`} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={safeImage} />
      <link rel="canonical" href={safeUrl} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="manifest" href="/manifest.json" />
    </Head>
  );
}
