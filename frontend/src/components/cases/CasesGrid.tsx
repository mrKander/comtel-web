import Link from 'next/link';

export type CaseItem = {
  id: number;
  title?: string;
  slug?: string;
  description?: string;
  shortDescription?: string;
  category?: string;
  coverImage?: unknown;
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

function getCaseCategoryLabel(category?: string): string {
  switch (category) {
    case 'security':
      return 'Безопасность';
    case 'it':
      return 'ИТ';
    case 'communication':
      return 'Связь';
    default:
      return 'Проект';
  }
}

export function CasesGrid({ cases }: { cases: CaseItem[] }) {
  return (
    <div className="cases-grid">
      {cases?.map((item) => {
        const imageUrl = resolveMediaUrl(item.coverImage);
        const caseHref = item.slug ? `/cases/${item.slug}` : '/cases';
        const description = item.shortDescription || item.description || '';

        return (
          <div key={item.id} className="cases-grid__item">
            <article className="case-card">
              <div
                className={`case-card__image${imageUrl ? '' : ' case-card__image--empty'}`}
                style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
              />

              <div className="case-card__content">
                <span className="case-card__eyebrow">{getCaseCategoryLabel(item.category)}</span>
                <h3 className="case-card__title">{item.title}</h3>
                <p className="case-card__text">{description}</p>

                <Link href={caseHref} className="case-card__link">
                  Подробнее
                </Link>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
