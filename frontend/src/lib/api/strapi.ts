import { type CaseStudy, type StrapiListResponse } from '../types/content';

const STRAPI_URL =
  process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL || 'http://comtel-backend:1337';

async function fetchStrapi<T>(path: string): Promise<T | null> {
  const response = await fetch(`${STRAPI_URL}${path}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return null;
  }

  return (await response.json()) as T;
}

export async function getCases(): Promise<Array<CaseStudy & { id: number; documentId?: string }>> {
  const payload = await fetchStrapi<StrapiListResponse<CaseStudy>>('/api/case-studies?populate=coverImage&populate=gallery');
  return payload?.data ?? [];
}

export async function getCaseBySlug(
  slug: string
): Promise<(CaseStudy & { id: number; documentId?: string }) | null> {
  const payload = await fetchStrapi<StrapiListResponse<CaseStudy>>(
    `/api/case-studies?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=coverImage&populate=gallery`
  );

  return payload?.data?.[0] ?? null;
}

export async function getCaseSlugs(): Promise<string[]> {
  const payload = await fetchStrapi<StrapiListResponse<Pick<CaseStudy, 'slug'>>>(
    '/api/case-studies?fields[0]=slug'
  );

  return payload?.data?.map((item) => item.slug).filter(Boolean) as string[];
}
