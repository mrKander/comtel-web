import { Container } from './Container';

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand-group">
          <p className="site-footer__text">
            Инженерные решения в области безопасности, ИТ и связи для коммерческих и инфраструктурных объектов.
          </p>
        </div>
        <div>
          <p className="site-footer__text">© 2026 КОМТЕЛ. Все права защищены.</p>
        </div>
      </Container>
    </footer>
  );
}
