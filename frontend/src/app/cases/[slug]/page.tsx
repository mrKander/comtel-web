import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCaseBySlug, getCaseSlugs, getCases } from '../../../lib/api/strapi';
import type { StrapiMedia } from '../../../lib/types/content';

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function resolveMediaUrl(media: StrapiMedia | undefined): string {
  if (!media) return '';

  if (typeof media.url === 'string' && media.url.length > 0) {
    return media.url.startsWith('http') ? media.url : `https://web.comtelru.com${media.url}`;
  }

  if (media.data?.attributes?.url) {
    const url = media.data.attributes.url;
    return url.startsWith('http') ? url : `https://web.comtelru.com${url}`;
  }

  if (media.data?.url) {
    const url = media.data.url;
    return url.startsWith('http') ? url : `https://web.comtelru.com${url}`;
  }

  return '';
}

function resolveGallery(media: StrapiMedia[] | StrapiMedia | undefined): StrapiMedia[] {
  if (!media) return [];
  return Array.isArray(media) ? media : [media];
}

function buildGalleryItems(
  media: StrapiMedia[] | StrapiMedia | undefined,
  fallbackTitle?: string,
) {
  const seen = new Set<string>();

  return resolveGallery(media)
    .map((item, index) => ({
      src: resolveMediaUrl(item),
      alt:
        item.alternativeText ||
        (fallbackTitle ? `${fallbackTitle} — фото ${index + 1}` : `Изображение проекта ${index + 1}`),
    }))
    .filter((item) => {
      if (!item.src || seen.has(item.src)) {
        return false;
      }

      seen.add(item.src);
      return true;
    });
}

function buildFacts(caseItem: {
  client?: string;
  slug?: string;
  galleryCount?: number;
}) {
  const facts = [
    caseItem.client ? { label: 'Клиент', value: caseItem.client } : null,
    { label: 'Раздел', value: 'Проекты' },
    { label: 'Формат', value: 'Реализованный проект' },
    caseItem.galleryCount && caseItem.galleryCount > 0
      ? {
          label: 'Материалы',
          value:
            caseItem.galleryCount === 1
              ? '1 фото проекта'
              : `${caseItem.galleryCount} фото проекта`,
        }
      : null,
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  return facts;
}

function buildProjectBlocks(caseItem: {
  title?: string;
  shortDescription?: string;
  description?: string;
  content?: string;
  challenge?: string;
  solution?: string;
  result?: string;
}) {
  const summary = caseItem.shortDescription || caseItem.description;
  const content = caseItem.content || caseItem.description;

  return {
    challenge:
      caseItem.challenge ||
      summary ||
      `Для проекта «${caseItem.title || 'Проект'}» требовалось внедрить решение, отвечающее задачам объекта и ожиданиям бизнеса по надёжности, удобству эксплуатации и масштабируемости.`,
    solution:
      caseItem.solution ||
      content ||
      'Было реализовано техническое решение с учетом требований площадки, сценариев эксплуатации и дальнейшего сопровождения инфраструктуры.',
    result:
      caseItem.result ||
      'Заказчик получил рабочее инженерное решение, готовое к эксплуатации, развитию и дальнейшему сопровождению на объекте.',
  };
}

function getSupplementaryContent(caseItem: {
  content?: string;
  description?: string;
  challenge?: string;
  solution?: string;
  result?: string;
}) {
  const rawContent = (caseItem.content || caseItem.description || '').trim();

  if (!rawContent) {
    return '';
  }

  const hasStructuredBlocks = Boolean(caseItem.challenge || caseItem.solution || caseItem.result);
  const looksLikeMarkdownStructure = /^#{1,6}\s/m.test(rawContent);

  if (hasStructuredBlocks && looksLikeMarkdownStructure) {
    return '';
  }

  return rawContent;
}

export async function generateStaticParams() {
  const slugs = await getCaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function CaseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const caseItem = await getCaseBySlug(slug);
  const allCases = await getCases();

  if (!caseItem) {
    notFound();
  }

  const explicitCoverUrl = resolveMediaUrl(caseItem.coverImage);
  const galleryItems = buildGalleryItems(caseItem.gallery, caseItem.title);
  const coverUrl = explicitCoverUrl || galleryItems[0]?.src || '';
  const gallery = explicitCoverUrl
    ? galleryItems
    : galleryItems.filter((item) => item.src !== coverUrl);

  const facts = buildFacts({
    client: caseItem.client,
    slug: caseItem.slug,
    galleryCount: galleryItems.length,
  });
  const summary = caseItem.shortDescription || caseItem.description;
  const contentText = getSupplementaryContent(caseItem);
  const projectBlocks = buildProjectBlocks(caseItem);
  const currentIndex = allCases.findIndex((item) => item.slug === caseItem.slug);
  const nextCase =
    currentIndex >= 0 && allCases.length > 1
      ? allCases[(currentIndex + 1) % allCases.length]
      : null;

  return (
    <main className="case-detail-page">
      <div className="site-container">
        <div className="case-detail-page__inner">
          <Link href="/cases" className="case-detail-page__back">
            ← Все проекты
          </Link>

          <div className="case-detail-page__hero">
            <div className="case-detail-page__hero-copy">
              <p className="eyebrow">Реализованный проект</p>
              <h1 className="case-detail-page__title section-title">
                {caseItem.title}
              </h1>

              {summary ? (
                <p className="case-detail-page__summary section-description">
                  {summary}
                </p>
              ) : null}
            </div>

            <aside className="case-detail-page__facts case-detail-page__section">
              <h2 className="case-detail-page__section-title case-detail-page__section-title--facts">
                Основная информация
              </h2>
              <div className="case-detail-page__facts-grid">
                {facts.map((fact) => (
                  <div key={fact.label} className="case-detail-page__fact">
                    <p className="case-detail-page__fact-label eyebrow">
                      {fact.label}
                    </p>
                    <p className="case-detail-page__fact-value">{fact.value}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          {coverUrl ? (
            <div
              className="case-detail-page__cover"
              style={{ backgroundImage: `url(${coverUrl})` }}
              aria-label={caseItem.title}
            />
          ) : null}

          <div className="case-detail-page__sections">
            <section className="case-detail-page__section case-detail-page__section--about">
              <h2 className="case-detail-page__section-title">
                О проекте
              </h2>

              <div className="case-detail-page__project-blocks">
                <div className="case-detail-page__project-block case-detail-page__project-block--challenge">
                  <p className="case-detail-page__project-block-label eyebrow">
                    Задача
                  </p>
                  <div className="case-detail-page__project-block-text">
                    {projectBlocks.challenge}
                  </div>
                </div>

                <div className="case-detail-page__project-block case-detail-page__project-block--solution">
                  <p className="case-detail-page__project-block-label eyebrow">
                    Решение
                  </p>
                  <div className="case-detail-page__project-block-text">
                    {projectBlocks.solution}
                  </div>
                </div>

                <div className="case-detail-page__project-block case-detail-page__project-block--result">
                  <p className="case-detail-page__project-block-label case-detail-page__project-block-label--result eyebrow">
                    Результат
                  </p>
                  <div className="case-detail-page__project-block-text">
                    {projectBlocks.result}
                  </div>
                </div>
              </div>

              {contentText ? (
                <div className="case-detail-page__content">
                  {contentText}
                </div>
              ) : null}
            </section>

            {gallery.length > 0 ? (
              <section className="case-detail-page__section case-detail-page__section--gallery">
                <h2 className="case-detail-page__section-title">
                  Галерея
                </h2>
                <div
                  id="gallery"
                  className="case-detail-page__gallery"
                  style={{
                    gridTemplateColumns:
                      gallery.length >= 4
                        ? 'repeat(3, minmax(0, 1fr))'
                        : gallery.length > 1
                          ? 'repeat(2, minmax(0, 1fr))'
                          : '1fr',
                  }}
                >
                  {gallery.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      className={
                        index === 0 && gallery.length >= 3
                          ? 'case-detail-page__gallery-item case-detail-page__gallery-item--featured case-detail-page__gallery-trigger'
                          : 'case-detail-page__gallery-item case-detail-page__gallery-trigger'
                      }
                      style={{
                        backgroundImage: `url(${image.src})`,
                        gridColumn: index === 0 && gallery.length >= 3 ? '1 / -1' : 'auto',
                      }}
                      aria-label={`Открыть изображение: ${image.alt}`}
                      data-gallery-index={index}
                    />
                  ))}
                </div>

                <div
                  id="case-gallery-lightbox"
                  className="case-detail-page__lightbox"
                  hidden
                  aria-hidden="true"
                >
                  <div className="case-detail-page__lightbox-backdrop" data-gallery-close="true" />
                  <div
                    className="case-detail-page__lightbox-dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Просмотр изображения"
                  >
                    <div className="case-detail-page__lightbox-toolbar">
                      <div className="case-detail-page__lightbox-counter" data-gallery-counter>
                        1 / {gallery.length}
                      </div>
                      <button
                        type="button"
                        className="case-detail-page__lightbox-close"
                        aria-label="Закрыть"
                        data-gallery-close="true"
                      >
                        ×
                      </button>
                    </div>

                    {gallery.length > 1 ? (
                      <button
                        type="button"
                        className="case-detail-page__lightbox-nav case-detail-page__lightbox-nav--prev"
                        aria-label="Предыдущее изображение"
                        data-gallery-prev="true"
                      >
                        ‹
                      </button>
                    ) : null}

                    <div className="case-detail-page__lightbox-figure">
                      <img
                        src={gallery[0]?.src || ''}
                        alt={gallery[0]?.alt || ''}
                        className="case-detail-page__lightbox-image"
                        data-gallery-image
                      />
                      <div className="case-detail-page__lightbox-caption" data-gallery-caption>
                        {gallery[0]?.alt || ''}
                      </div>
                    </div>

                    {gallery.length > 1 ? (
                      <button
                        type="button"
                        className="case-detail-page__lightbox-nav case-detail-page__lightbox-nav--next"
                        aria-label="Следующее изображение"
                        data-gallery-next="true"
                      >
                        ›
                      </button>
                    ) : null}
                  </div>
                </div>

                <script
                  id="case-gallery-data"
                  type="application/json"
                  dangerouslySetInnerHTML={{ __html: JSON.stringify(gallery) }}
                />
                <script
                  dangerouslySetInnerHTML={{
                    __html: `(() => {
  const root = document.currentScript?.previousElementSibling?.previousElementSibling;
  if (!root || root.dataset.galleryBound === 'true') return;
  root.dataset.galleryBound = 'true';

  const dataScript = document.getElementById('case-gallery-data');
  const items = dataScript?.textContent ? JSON.parse(dataScript.textContent) : [];
  if (!Array.isArray(items) || items.length === 0) return;

  const lightbox = document.getElementById('case-gallery-lightbox');
  const imageEl = lightbox?.querySelector('[data-gallery-image]');
  const captionEl = lightbox?.querySelector('[data-gallery-caption]');
  const counterEl = lightbox?.querySelector('[data-gallery-counter]');
  const prevBtn = lightbox?.querySelector('[data-gallery-prev]');
  const nextBtn = lightbox?.querySelector('[data-gallery-next]');
  const closeBtns = lightbox?.querySelectorAll('[data-gallery-close="true"]');
  const triggers = root.querySelectorAll('[data-gallery-index]');

  if (!lightbox || !imageEl || !captionEl || !counterEl || triggers.length === 0) return;

  let activeIndex = 0;

  const render = () => {
    const current = items[activeIndex];
    if (!current) return;
    imageEl.setAttribute('src', current.src || '');
    imageEl.setAttribute('alt', current.alt || '');
    captionEl.textContent = current.alt || '';
    counterEl.textContent = (activeIndex + 1) + ' / ' + items.length;
  };

  const open = (index) => {
    activeIndex = index;
    render();
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const showPrev = () => {
    activeIndex = activeIndex === 0 ? items.length - 1 : activeIndex - 1;
    render();
  };

  const showNext = () => {
    activeIndex = activeIndex === items.length - 1 ? 0 : activeIndex + 1;
    render();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const index = Number(trigger.getAttribute('data-gallery-index') || '0');
      open(index);
    });
  });

  closeBtns?.forEach((button) => {
    button.addEventListener('click', close);
  });

  prevBtn?.addEventListener('click', showPrev);
  nextBtn?.addEventListener('click', showNext);

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
  });
})();`,
                  }}
                />
              </section>
            ) : null}

            {nextCase ? (
              <section className="case-detail-page__section case-detail-page__section--next">
                <div>
                  <p className="case-detail-page__eyebrow eyebrow">
                    Следующий проект
                  </p>
                  <h2 className="case-detail-page__next-title">{nextCase.title}</h2>
                </div>

                <Link
                  href={nextCase.slug ? `/cases/${nextCase.slug}` : '/cases'}
                  className="ui-button ui-button--secondary case-detail-page__action"
                >
                  Открыть проект
                </Link>
              </section>
            ) : null}

            <section className="case-detail-page__section case-detail-page__section--cta">
              <div>
                <p className="case-detail-page__eyebrow eyebrow">
                  Обсудить проект
                </p>
                <h2 className="case-detail-page__cta-title">
                  Нужна похожая реализация для вашего объекта?
                </h2>
              </div>

              <Link
                href="/contacts"
                className="ui-button ui-button--primary case-detail-page__action"
              >
                Обсудить проект
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
