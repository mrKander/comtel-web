import { HomeContactCta } from '../components/home/HomeContactCta';
import { HomeHero } from '../components/home/HomeHero';
import { HomeServices } from '../components/home/HomeServices';
import { HomeCases } from '../components/home/HomeCases';
import { getCases } from '../lib/api/strapi';

const homeSettings = {
  siteName: 'КОМТЕЛ',
  phone: '+7 (3452) 69-63-63',
  email: '911@comtelru.com',
  address: '625001, Россия, г. Тюмень, ул. Коммунистическая, 70, корп. 3, стр. 11, офис 301',
} as any;

const homeServices = [
  {
    title: 'Безопасность',
    shortDescription: 'Системы видеонаблюдения, контроль доступа и смежные решения для коммерческих и инфраструктурных объектов.',
    slug: 'security',
  },
  {
    title: 'ИТ',
    shortDescription: 'Сетевые, серверные и инфраструктурные решения для стабильной и масштабируемой работы бизнеса.',
    slug: 'it',
  },
  {
    title: 'Связь',
    shortDescription: 'СКС, телефония и сопутствующая инженерная инфраструктура для офисов, площадок и распределённых команд.',
    slug: 'communication',
  },
] as any;

export default async function HomePage() {
  const cases = await getCases();

  return (
    <main>
      <HomeHero />
      <HomeServices services={homeServices} />
      <HomeCases cases={cases} />
      <HomeContactCta settings={homeSettings} />
    </main>
  );
}
