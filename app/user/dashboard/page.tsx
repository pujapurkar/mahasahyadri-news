import type { Metadata } from 'next';
import { query } from '@/lib/db';
import { parseGallery } from '@/lib/utils';
import DashboardClient from './DashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'महासह्याद्री | सह्याद्री निसर्ग बातम्या',
  description: 'महासह्याद्री: गड-किल्ले, घाटवाटा, मंदिरे, वनसंपदा, पशुपक्षी आणि सह्याद्रीतील ताज्या बातम्या.',
  alternates: { canonical: 'https://mahasahyadri.com/' },
};

function stripHtml(s: string) {
  return s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export default async function Page() {
  let initialNews: any[] = [];
  let initialCategories: any[] = [];

  try {
    const res = await query(`
      SELECT NA."Id", NA."Title", NA."Content", NA."Author", NA."PublishDate", NA."Gallery",
             C."CategoryName" AS "Category",
             (SELECT COUNT(*) FROM "Comments" WHERE "NewsId" = NA."Id") AS "CommentCount"
      FROM "NewsArticles" NA
      LEFT JOIN "Categories" C ON NA."CategoryId" = C."CategoryId"
      WHERE NA."PublishDate" <= NOW()
      ORDER BY NA."PublishDate" DESC
      LIMIT 20
    `);
    initialNews = res.rows.map((r: any) => ({
      Id: r.Id,
      Title: r.Title || '',
      Content: stripHtml(r.Content || '').slice(0, 300),
      Category: r.Category || 'विविध',
      Author: r.Author || '',
      PublishDate: new Date(r.PublishDate).toISOString(),
      Gallery: parseGallery(r.Gallery),
      CommentCount: Number(r.CommentCount) || 0,
    }));

    const cat = await query('SELECT "CategoryId","CategoryName","NameMr","NameEn" FROM "Categories"');
    initialCategories = cat.rows;
  } catch (e) {
    console.error('dashboard ssr error', e);
  }

  return <DashboardClient initialNews={initialNews} initialCategories={initialCategories} />;
}