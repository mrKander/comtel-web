import { Container } from '../layout/Container';
import { SectionHeading } from '../layout/SectionHeading';

const items = [
  {
    title: 'Безопасность',
    text: 'Видеонаблюдение, СКУД, обслуживание пожарной и охранной сигнализации.',
  },
  {
    title: 'Связь',
    text: 'IP-телефония, call-центры, монтаж и модернизация систем связи.',
  },
  {
    title: 'ИТ',
    text: 'Поддержка инфраструктуры, серверов, сетей и рабочих мест для B2B-заказчиков.',
  },
];

export function HomeDirections() {
  return (
    <section className="home-directions">
      <Container>
        <SectionHeading
          eyebrow="Направления"
          title="Ключевые направления КОМТЕЛ"
          description="Решения для корпоративных заказчиков в области систем безопасности, связи и ИТ-инфраструктуры."
        />

        <div className="home-directions__grid">
          {items.map((item) => (
            <article key={item.title} className="home-directions__card">
              <h3 className="home-directions__title">{item.title}</h3>
              <p className="home-directions__text">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
