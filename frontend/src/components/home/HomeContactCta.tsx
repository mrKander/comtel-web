import { Container } from '../layout/Container';
import type { GlobalSettings } from '../../lib/types/content';

type HomeContactCtaProps = {
  settings: GlobalSettings | null;
};

function toTelHref(phone?: string | null) {
  if (!phone) return '#';
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

function toMailHref(email?: string | null) {
  if (!email) return '#';
  return `mailto:${email}`;
}

export function HomeContactCta({ settings }: HomeContactCtaProps) {
  return (
    <section className="home-contact-cta">
      <Container>
        <div className="home-contact-cta__box">
          <div className="home-contact-cta__intro">
            <p className="eyebrow">Контакты</p>
            <h2 className="section-title">Обсудим задачу и предложим решение</h2>
            <p className="home-contact-cta__text">
              Свяжитесь с нами по телефону или электронной почте. Поможем определить
              состав работ, подобрать инженерное решение и обсудить реализацию для
              вашего коммерческого или инфраструктурного объекта.
            </p>
          </div>

          <div className="home-contact-cta__grid">
            <div className="home-contact-cta__item">
              <p className="home-contact-cta__label">Телефон</p>
              <a className="home-contact-cta__value home-contact-cta__value--link" href={toTelHref(settings?.phone)}>
                {settings?.phone || '—'}
              </a>
            </div>

            <div className="home-contact-cta__item">
              <p className="home-contact-cta__label">Email</p>
              <a className="home-contact-cta__value home-contact-cta__value--link" href={toMailHref(settings?.email)}>
                {settings?.email || '—'}
              </a>
            </div>

            <div className="home-contact-cta__item home-contact-cta__item--wide">
              <p className="home-contact-cta__label">Адрес</p>
              <p className="home-contact-cta__value">{settings?.address || '—'}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
