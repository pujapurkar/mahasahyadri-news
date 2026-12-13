import type { MetadataRoute } from 'next';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://mahasahyadri.com';
  const res = await query(
    `SELECT "Id", "PublishDate" FROM "NewsArticles" WHERE "PublishDate" <= NOW() ORDER BY "PublishDate" DESC`,
    []
  );

  const articles = res.rows.map((r: any) => ({
    url: `${base}/user/news/${r.Id}`,
    lastModified: new Date(r.PublishDate),
  }));

  return [
    { url: `${base}/user/dashboard`, lastModified: new Date() },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    { url: `${base}/privacy-policy` },
    ...articles,
  ];
}