import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/subadmin/', '/forgot-password', '/api/'],
    },
    sitemap: 'https://mahasahyadri.com/sitemap.xml',
  };
}