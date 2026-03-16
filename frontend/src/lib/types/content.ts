export type StrapiEntity<T> = {
  id: number;
  documentId?: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
} & T;

export type StrapiListResponse<T> = {
  data: Array<StrapiEntity<T>>;
  meta?: Record<string, unknown>;
};

export type StrapiSingleResponse<T> = {
  data: StrapiEntity<T> | null;
  meta?: Record<string, unknown>;
};

export type GlobalSettings = {
  siteName: string;
  phone?: string;
  email?: string;
  address?: string;
  telegram?: string;
  whatsapp?: string;
};

export type ServiceCategory = 'security' | 'communication' | 'it';

export type Service = {
  title: string;
  slug: string;
  description?: string;
  category: ServiceCategory;
  content?: string;
  order?: number;
  seoTitle?: string;
  seoDescription?: string;
};

export type StrapiMedia = {
  url?: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: Record<string, unknown>;
  data?: {
    id?: number;
    attributes?: {
      url?: string;
      alternativeText?: string;
      caption?: string;
      width?: number;
      height?: number;
      formats?: Record<string, unknown>;
    };
    url?: string;
  };
};

export type CaseStudy = {
  title: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  client?: string;
  content?: string;
  coverImage?: StrapiMedia;
  gallery?: StrapiMedia[] | StrapiMedia;
  seoTitle?: string;
  seoDescription?: string;
};

export type PageContent = {
  title: string;
  slug: string;
  content?: string;
  seoTitle?: string;
  seoDescription?: string;
};
