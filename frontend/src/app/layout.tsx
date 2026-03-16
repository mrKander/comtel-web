import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export const metadata: Metadata = {
  title: 'КОМТЕЛ',
  description: 'Инженерные решения в области безопасности, ИТ и связи для коммерческих и инфраструктурных объектов.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <main style={{ flex: '1 0 auto' }}>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
