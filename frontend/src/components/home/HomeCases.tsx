import Link from 'next/link';
import { Container } from '../layout/Container';
import { SectionHeading } from '../layout/SectionHeading';

type CaseItem = {
  id: number;
  title?: string;
  slug?: string;
  description?: string;
  shortDescription?: string;
  challenge?: string;
  solution?: string;
  result?: string;
  category?: 'security' | 'it' | 'communication' | string;
  isFeatured?: boolean;
  image?: unknown;
  cover?: unknown;
  coverImage?: unknown;
  gallery?: unknown;
};

function resolveMediaUrl(media: unknown): string {
  if (!media || typeof media !== 'object') {
    return '';
  }

  const source = media as Record<string, unknown>;

  const directUrl = source.url;
  if (typeof directUrl === 'string' && directUrl.length > 0) {
    return directUrl.startsWith('http') ? directUrl : `https://web.comtelru.com${directUrl}`;
  }

  const nestedData = source.data;
  if (nestedData && typeof nestedData === 'object') {
    const nested = nestedData as Record<string, unknown>;

    const nestedUrl = nested.url;
    if (typeof nestedUrl === 'string' && nestedUrl.length > 0) {
      return nestedUrl.startsWith('http') ? nestedUrl : `https://web.comtelru.com${nestedUrl}`;
    }

    const nestedAttributes = nested.attributes;
    if (nestedAttributes && typeof nestedAttributes === 'object') {
      const attrs = nestedAttributes as Record<string, unknown>;
      const attrsUrl = attrs.url;
      if (typeof attrsUrl === 'string' && attrsUrl.length > 0) {
        return attrsUrl.startsWith('http') ? attrsUrl : `https://web.comtelru.com${attrsUrl}`;
      }
    }
  }

  return '';
}

function resolveGalleryPreviewUrl(gallery: unknown): string {
  if (!Array.isArray(gallery) || gallery.length === 0) {
    return '';
  }

  for (const item of gallery) {
    const url = resolveMediaUrl(item);
    if (url) {
      return url;
    }
  }

  return '';
}

function getCaseCategoryLabel(category?: string): string {
  if (category === 'security') {
    return 'Безопасность';
  }

  if (category === 'it') {
    return 'ИТ';
  }

  if (category === 'communication') {
    return 'Связь';
  }

  return 'Проект';
}

export function HomeCases({ cases }: { cases: CaseItem[] }) {
  const normalizedCases = Array.isArray(cases) ? cases.filter(Boolean) : [];
  const featuredCase = normalizedCases.find((item) => item.isFeatured) ?? normalizedCases[0];
  const secondaryCases = normalizedCases.filter((item) => item.id !== featuredCase?.id);
  const visibleSecondaryCases = secondaryCases.slice(0, 4);

  return (
    <section className="home-cases">
      <Container>
        <SectionHeading
          eyebrow="Проекты"
          title="Реализованные проекты"
          description="Реализованные проекты в области безопасности, ИТ и связи для коммерческих, производственных и инфраструктурных объектов."
        />

        {normalizedCases.length > 0 && featuredCase ? (
          <div
            className={`home-cases__layout home-cases__layout--count-${Math.min(normalizedCases.length, 5)}${visibleSecondaryCases.length === 0 ? ' home-cases__layout--single' : ''}`}
          >
            {(() => {
              const imageUrl =
                resolveMediaUrl(featuredCase.coverImage) ||
                resolveMediaUrl(featuredCase.image) ||
                resolveMediaUrl(featuredCase.cover) ||
                resolveGalleryPreviewUrl(featuredCase.gallery);

              const caseHref = featuredCase.slug ? `/cases/${featuredCase.slug}` : '/cases';

              return (
                <article className={`home-cases__featured${imageUrl ? '' : ' home-cases__featured--no-image'}`}>
                  <div className="home-cases__featured-main">
                    <div className="home-cases__featured-copy">
                      <span className="home-cases__eyebrow">{getCaseCategoryLabel(featuredCase.category)}</span>
                      <h3 className="home-cases__featured-title">{featuredCase.title}</h3>
                      <p className="home-cases__featured-text">
                        {featuredCase.shortDescription || featuredCase.description || featuredCase.result || featuredCase.solution}
                      </p>

                      <div className="home-cases__featured-actions">
                        <Link href={caseHref} className="home-cases__button home-cases__button--primary">
                          Смотреть проект
                        </Link>
                        <Link href="/cases" className="home-cases__button home-cases__button--secondary">
                          Все проекты
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`home-cases__featured-image${imageUrl ? '' : ' home-cases__featured-image--empty'}`}
                      style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
                    >
                      <div className="home-cases__featured-overlay" />
                    </div>
                  </div>
                </article>
              );
            })()}

            {visibleSecondaryCases.length > 0 ? (
              <div
                className={`home-cases__rail${visibleSecondaryCases.length === 1 ? ' home-cases__rail--single' : ''}${visibleSecondaryCases.length >= 3 ? ' home-cases__rail--grid' : ''}`}
              >
                {visibleSecondaryCases.map((item) => {
                  const imageUrl =
                    resolveMediaUrl(item.coverImage) ||
                    resolveMediaUrl(item.image) ||
                    resolveMediaUrl(item.cover) ||
                    resolveGalleryPreviewUrl(item.gallery);

                  const caseHref = item.slug ? `/cases/${item.slug}` : '/cases';

                  return (
                    <article
                      key={item.id}
                      className={`home-cases__card home-cases__card--compact${imageUrl ? '' : ' home-cases__card--no-image'}`}
                    >
                      <div
                        className={`home-cases__image${imageUrl ? '' : ' home-cases__image--empty'}`}
                        style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
                      />

                      <div className="home-cases__content">
                        <span className="home-cases__eyebrow">{getCaseCategoryLabel(item.category)}</span>
                        <h3 className="home-cases__title">{item.title}</h3>
                        <p className="home-cases__text">
                          {item.shortDescription || item.description || item.result || item.solution}
                        </p>

                        <Link href={caseHref} className="home-cases__button home-cases__button--ghost">
                          Открыть проект
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="home-cases__footer">
          <Link href="/cases" className="home-cases__all">
            Все проекты
          </Link>
        </div>
      </Container>
    </section>
  );
}