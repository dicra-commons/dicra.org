import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  schema?: object | object[];
  noindex?: boolean;
}

export default function SEO({ title, description, path = '', schema, noindex = false }: SEOProps) {
  const siteUrl = 'https://dicra.org';
  const canonicalUrl = `${siteUrl}${path}`;
  const siteName = 'DiCRA';
  const ogImage = `${siteUrl}/images/dicra/dicra-ss/geospatial.webp`; // High-quality screenshot of the portal

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Robots Directive */}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Branding and Publisher Metadata */}
      <meta name="application-name" content={siteName} />
      <meta name="author" content={siteName} />
      <meta name="publisher" content={siteName} />
      <meta name="theme-color" content="#0a0f1d" />

      {/* Dynamic Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
