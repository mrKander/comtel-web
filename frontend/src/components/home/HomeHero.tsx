import { Button } from '../ui/Button';
import { Container } from '../layout/Container';

type HomeHeroProps = {};

export function HomeHero(_: HomeHeroProps) {
  return (
    <section className="home-hero">
      <Container>
        <div className="home-hero__content">
          <div className="home-hero__copy">
            <p className="home-hero__kicker">Безопасность • ИТ • Связь</p>
            <h1 className="home-hero__title">
              <span>Инженерные решения</span>
              <span>для бизнеса</span>
            </h1>
            <p className="home-hero__text">
              Проектируем, внедряем и сопровождаем системы безопасности, ИТ и связи
              для коммерческих и инфраструктурных объектов.
            </p>
            <div className="home-hero__actions">
              <Button href="/contacts">Обсудить проект</Button>
              <Button href="/cases" variant="secondary">
                Смотреть проекты
              </Button>
            </div>
          </div>

          <div className="home-hero__visual" aria-hidden="true">
            <div className="home-hero__image-wrap">
              <div className="home-hero__image-overlay" />
              <div className="home-hero__image-grid">
                <div className="home-hero__image-card home-hero__image-card--primary">
                  <span className="home-hero__image-label">Комплексный подход</span>
                  <strong>От проектирования до сопровождения</strong>
                  <p>Работаем с объектом как с системой, а не как с набором разрозненных поставок.</p>
                </div>

                <div className="home-hero__image-card home-hero__image-card--accent">
                  <span className="home-hero__image-label">Сроки и качество</span>
                  <strong>Точная реализация под задачи заказчика</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
