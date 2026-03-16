'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Container } from '../layout/Container';
import { SectionHeading } from '../layout/SectionHeading';
import type { Service } from '../../lib/types/content';

type HomeServicesProps = {
  services: Array<Service & { id: number; documentId?: string }>;
};

type DirectionKey = Service['category'];

type DirectionCard = {
  key: DirectionKey;
  tabLabel: string;
  title: string;
  description: string;
  lead: string;
  points: [string, string, string];
  metrics: [string, string];
  visualClass: string;
};

const directionCards: DirectionCard[] = [
  // Directions panel cards
  {
    key: 'security',
    tabLabel: 'Безопасность',
    title: 'Системы безопасности',
    description: 'Проектируем и внедряем комплексные системы безопасности для коммерческих и инфраструктурных объектов.',
    lead: 'Подходим к безопасности как к инженерной системе: от обследования объекта до ввода в эксплуатацию и сопровождения.',
    points: ['Проектирование', 'Внедрение', 'Сопровождение'],
    metrics: ['Коммерческие объекты', 'Инфраструктурные площадки'],
    visualClass: 'home-services__visual--security',
  },
  {
    key: 'it',
    tabLabel: 'ИТ',
    title: 'ИТ-инфраструктура',
    description: 'Создаём серверную, сетевую и вычислительную инфраструктуру для стабильной работы бизнеса.',
    lead: 'Подбираем и реализуем ИТ-решения с учётом нагрузки, отказоустойчивости и дальнейшего развития объекта.',
    points: ['Сети', 'Серверы', 'Инфраструктура'],
    metrics: ['Масштабируемая архитектура', 'Поддержка эксплуатации'],
    visualClass: 'home-services__visual--it',
  },
  {
    key: 'communication',
    tabLabel: 'Связь',
    title: 'Решения в области связи',
    description: 'Разворачиваем системы связи для офисов, промышленных площадок и распределённых команд.',
    lead: 'Проектируем каналы и инженерные решения связи так, чтобы объект работал как единая и управляемая система.',
    points: ['СКС', 'Телефония', 'Инженерная связь'],
    metrics: ['Офисы и площадки', 'Распределённые команды'],
    visualClass: 'home-services__visual--communication',
  },
];

const AUTO_ROTATE_INTERVAL = 7000;

function ServiceIcon({ category }: { category: DirectionKey }) {
  if (category === 'security') {
    return (
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="securityShieldGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4da0ea" />
            <stop offset="100%" stopColor="#1f74c9" />
          </linearGradient>
          <linearGradient id="securityAccentGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8a4c" />
            <stop offset="100%" stopColor="#f26b2a" />
          </linearGradient>
        </defs>
        <path
          d="M32 10 46 15v11c0 10.2-5.7 19.3-14 23-8.3-3.7-14-12.8-14-23V15l14-5Z"
          fill="url(#securityShieldGradient)"
        />
        <path
          d="M32 18a7 7 0 0 1 7 7c0 2.3-.9 4.2-2.3 5.6l3.1 3.2a2.4 2.4 0 1 1-3.4 3.4l-3.2-3.1A7 7 0 1 1 32 18Z"
          fill="#ffffff"
          fillOpacity="0.96"
        />
        <path
          d="M42.5 40.5c3.2 0 5.8 2.6 5.8 5.8S45.7 52 42.5 52s-5.8-2.6-5.8-5.7c0-3.2 2.6-5.8 5.8-5.8Z"
          fill="url(#securityAccentGradient)"
        />
        <path
          d="M42.5 43.4a2.9 2.9 0 0 1 2.8 2.9 2.8 2.8 0 1 1-5.6 0 2.9 2.9 0 0 1 2.8-2.9Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />
      </svg>
    );
  }

  if (category === 'communication') {
    return (
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="#eef4fb" />
        <path
          d="M24 22c2 6 8 12 14 14l4-4c1-.8 2.4-1 3.6-.5l4.2 1.7c1.4.6 2.2 2 2 3.6-.7 7-6.4 11.2-13.7 9.7C26 44.1 17.9 36 16.5 25.9c-1.5-7.3 2.7-13 9.7-13.7 1.6-.2 3 .6 3.6 2l1.7 4.2c.5 1.2.3 2.6-.5 3.6l-4 4z"
          fill="#1f74c9"
        />
        <path d="M38 18c5 1 9 5 10 10" stroke="#f26b2a" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M42 14c7 1.3 12.7 7 14 14" stroke="#f26b2a" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="itGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4da0ea" />
          <stop offset="100%" stopColor="#1f74c9" />
        </linearGradient>
      </defs>
      <rect x="14" y="16" width="36" height="10" rx="3" fill="url(#itGradient)" />
      <rect x="14" y="28" width="36" height="10" rx="3" fill="url(#itGradient)" opacity="0.85" />
      <rect x="14" y="40" width="36" height="10" rx="3" fill="url(#itGradient)" opacity="0.7" />
      <circle cx="22" cy="21" r="2" fill="#ffffff" />
      <circle cx="22" cy="33" r="2" fill="#ffffff" />
      <circle cx="22" cy="45" r="2" fill="#ffffff" />
    </svg>
  );
}

export function HomeServices({ services }: HomeServicesProps) {
  const [activeKey, setActiveKey] = useState<DirectionKey>('security');
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(true);
  const touchStartXRef = useRef<number | null>(null);
  const touchDeltaXRef = useRef(0);

  const activeCard = useMemo(
    () => directionCards.find((card) => card.key === activeKey) ?? directionCards[0],
    [activeKey],
  );

  const activeIndex = directionCards.findIndex((card) => card.key === activeCard.key);

  const setActiveDirection = (key: DirectionKey) => {
    setIsAutoRotateEnabled(false);
    setActiveKey(key);
  };

  const goToDirectionByOffset = (offset: number) => {
    const nextIndex = (activeIndex + offset + directionCards.length) % directionCards.length;
    setActiveKey(directionCards[nextIndex].key);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
    touchDeltaXRef.current = 0;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null) {
      return;
    }

    touchDeltaXRef.current = (event.touches[0]?.clientX ?? 0) - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null) {
      return;
    }

    const swipeThreshold = 48;
    const deltaX = touchDeltaXRef.current;

    touchStartXRef.current = null;
    touchDeltaXRef.current = 0;

    if (Math.abs(deltaX) < swipeThreshold) {
      return;
    }

    setIsAutoRotateEnabled(false);
    goToDirectionByOffset(deltaX < 0 ? 1 : -1);
  };

  useEffect(() => {
    if (!isAutoRotateEnabled) {
      return;
    }

    const intervalId = window.setInterval(() => {
      goToDirectionByOffset(1);
    }, AUTO_ROTATE_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, isAutoRotateEnabled]);

  return (
    <section className="home-services">
      <Container>
        <SectionHeading
          eyebrow="Направления"
          title="Основные направления"
          description="Системы безопасности, ИТ-инфраструктура и решения в области связи для коммерческих и инфраструктурных объектов."
        />

        <div className="home-services__tabs" role="tablist" aria-label="Основные направления КОМТЕЛ">
          {directionCards.map((card) => {
            const isActive = card.key === activeCard.key;

            return (
              <button
                key={card.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`home-services__tab${isActive ? ' home-services__tab--active' : ''}`}
                onClick={() => setActiveDirection(card.key)}
              >
                {card.tabLabel}
              </button>
            );
          })}
        </div>

        <article
          className="home-services__panel"
          role="tabpanel"
          aria-label={activeCard.title}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsAutoRotateEnabled(false)}
          onFocusCapture={() => setIsAutoRotateEnabled(false)}
        >
          <div className="home-services__panel-content">
            <div className="home-services__panel-copy">
              <p className="home-services__panel-kicker">{activeCard.tabLabel}</p>
              <h3 className="home-services__panel-title">{activeCard.title}</h3>
              <p className="home-services__panel-description">{activeCard.description}</p>
              <p className="home-services__panel-lead">{activeCard.lead}</p>

              <ul className="home-services__points" aria-label={`Ключевые решения направления ${activeCard.title}`}>
                {activeCard.points.map((point) => (
                  <li key={point} className="home-services__point">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="home-services__metrics" aria-label={`Применение направления ${activeCard.title}`}>
                {activeCard.metrics.map((metric) => (
                  <span key={metric} className="home-services__metric">
                    {metric}
                  </span>
                ))}
              </div>

              <Link href="/services" className="home-services__button">
                Подробнее о направлении
              </Link>
            </div>

            <div className={`home-services__visual ${activeCard.visualClass}`} aria-hidden="true">
              <div className="home-services__visual-icon">
                <ServiceIcon category={activeCard.key} />
              </div>
              <div className="home-services__visual-card home-services__visual-card--primary">
                <span className="home-services__visual-label">Комплексный подход</span>
                <strong>{activeCard.points[0]}</strong>
                <span>Подбираем решение под объект, задачи эксплуатации и требования к системе.</span>
              </div>
              <div className="home-services__visual-card home-services__visual-card--accent">
                <span className="home-services__visual-label">Реализация</span>
                <strong>{activeCard.points[1]}</strong>
                <span>Доводим проект до рабочего результата и последующего сопровождения.</span>
              </div>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
