import { getCases } from '../../lib/api/strapi';

import { CasesGrid } from '../../components/cases/CasesGrid';

function getCaseCategory(item: unknown): string | undefined {
  if (!item || typeof item !== 'object') {
    return undefined;
  }

  const maybeCategory = (item as { category?: unknown }).category;
  return typeof maybeCategory === 'string' ? maybeCategory : undefined;
}

export default async function CasesPage() {
  const cases = await getCases();
  const normalizedCases = Array.isArray(cases) ? cases.filter(Boolean) : [];

  const totalCases = normalizedCases.length;
  const securityCases = normalizedCases.filter((item) => getCaseCategory(item) === 'security').length;
  const itCases = normalizedCases.filter((item) => getCaseCategory(item) === 'it').length;
  const communicationCases = normalizedCases.filter((item) => getCaseCategory(item) === 'communication').length;

  return (
    <main className="cases-page">
      <div className="container">
        <header className="cases-page__hero">
          <div className="cases-page__hero-copy">
            <span className="cases-page__eyebrow">проекты</span>
            <h1 className="cases-page__title">Реализованные проекты</h1>
            <p className="cases-page__description">
              Подборка реализованных проектов в области безопасности, ИТ и связи для коммерческих,
              производственных и инфраструктурных объектов.
            </p>
          </div>

          <div className="cases-page__hero-meta">
            <div className="cases-page__hero-card">
              <span className="cases-page__hero-label">Всего проектов</span>
              <strong className="cases-page__hero-value">{totalCases}</strong>
            </div>
            <div className="cases-page__hero-card">
              <span className="cases-page__hero-label">Безопасность</span>
              <strong className="cases-page__hero-value">{securityCases}</strong>
            </div>
            <div className="cases-page__hero-card">
              <span className="cases-page__hero-label">ИТ</span>
              <strong className="cases-page__hero-value">{itCases}</strong>
            </div>
            <div className="cases-page__hero-card">
              <span className="cases-page__hero-label">Связь</span>
              <strong className="cases-page__hero-value">{communicationCases}</strong>
            </div>
          </div>
        </header>

        <section className="cases-page__catalog">
          <div className="cases-page__catalog-head">
            <div>
              <h2 className="cases-page__catalog-title">Каталог проектов</h2>
              <p className="cases-page__catalog-description">
                Реальные внедрения, обслуживание и инженерные решения по ключевым направлениям КОМТЕЛ.
              </p>
            </div>
          </div>

          <CasesGrid cases={normalizedCases} />
        </section>
      </div>
    </main>
  );
}
