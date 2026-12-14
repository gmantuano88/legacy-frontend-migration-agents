// Accesso all'API di Wagtail (bakerydemo).
// Per ora usa l'API v2 standard; l'endpoint dedicato arriva con la scheda della BlogPage.

const WAGTAIL_URL = import.meta.env.WAGTAIL_URL ?? 'http://localhost:8000';

export interface BlogPageSummary {
  id: number;
  title: string;
  meta: { slug: string; html_url: string };
}

export interface BlogPageDetail extends BlogPageSummary {
  subtitle: string;
  introduction: string;
  date_published: string | null;
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(new URL(path, WAGTAIL_URL));
  if (!response.ok) {
    throw new Error(`Wagtail API ${response.status} su ${path}`);
  }
  return response.json() as Promise<T>;
}

// L'API restituisce al massimo 20 elementi per richiesta (WAGTAILAPI_LIMIT_MAX).
const PAGE_SIZE = 20;

export async function listBlogPages(): Promise<BlogPageSummary[]> {
  const pages: BlogPageSummary[] = [];
  let total = Infinity;
  while (pages.length < total) {
    const data = await getJson<{ meta: { total_count: number }; items: BlogPageSummary[] }>(
      `/api/v2/pages/?type=blog.BlogPage&limit=${PAGE_SIZE}&offset=${pages.length}`,
    );
    total = data.meta.total_count;
    if (data.items.length === 0) break;
    pages.push(...data.items);
  }
  return pages;
}

export function getBlogPage(id: number): Promise<BlogPageDetail> {
  return getJson<BlogPageDetail>(`/api/v2/pages/${id}/`);
}
