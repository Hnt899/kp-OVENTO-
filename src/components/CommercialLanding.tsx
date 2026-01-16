import React, { useState, useEffect } from 'react';

const CommercialLanding: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMenuOpen && !target.closest('.mobile-menu') && !target.closest('.burger-button')) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  const styles = {
    container: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: '#1a1a1a',
      lineHeight: 1.6,
      width: '100%',
      overflowX: 'hidden' as const,
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,
    
    header: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : '#ffffff',
      boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      padding: '1rem 0',
      width: '100%',
      maxWidth: '100%',
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,

    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,

    logo: {
      fontSize: '1.5rem',
      fontWeight: 700,
      color: '#2563eb',
      textDecoration: 'none',
      flexShrink: 0,
      whiteSpace: 'nowrap' as const,
    } as React.CSSProperties,

    nav: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center',
    } as React.CSSProperties,

    navLink: {
      color: '#4b5563',
      textDecoration: 'none',
      fontSize: '0.95rem',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'color 0.2s',
      whiteSpace: 'nowrap' as const,
    } as React.CSSProperties,

    burgerButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '0.5rem',
      flexDirection: 'column' as const,
      gap: '4px',
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      width: '40px',
      height: '40px',
      flexShrink: 0,
      zIndex: 1001,
    } as React.CSSProperties,

    burgerLine: {
      width: '24px',
      height: '2px',
      backgroundColor: '#1a1a1a',
      transition: 'all 0.3s',
    } as React.CSSProperties,

    mobileMenu: {
      position: 'fixed' as const,
      top: '70px',
      left: 0,
      right: 0,
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      padding: '1.5rem 2rem',
      display: isMenuOpen ? 'flex' : 'none',
      flexDirection: 'column' as const,
      gap: '1.5rem',
      zIndex: 1001,
      maxHeight: 'calc(100vh - 70px)',
      overflowY: 'auto' as const,
      animation: isMenuOpen ? 'slideDown 0.3s ease-out' : 'none',
      width: '100%',
      maxWidth: '100%',
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,

    section: {
      padding: '5rem 2rem',
      maxWidth: '1400px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,

    hero: {
      paddingTop: '8rem',
      paddingBottom: '5rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      textAlign: 'center' as const,
      width: '100%',
    } as React.CSSProperties,

    heroTitle: {
      fontSize: 'clamp(2rem, 5vw, 3.5rem)',
      fontWeight: 800,
      marginBottom: '1.5rem',
      lineHeight: 1.2,
    } as React.CSSProperties,

    heroSubtitle: {
      fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
      marginBottom: '3rem',
      opacity: 0.95,
      fontWeight: 400,
    } as React.CSSProperties,

    buttonGroup: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap' as const,
      marginBottom: '3rem',
    } as React.CSSProperties,

    button: {
      padding: '1rem 2.5rem',
      fontSize: '1.1rem',
      fontWeight: 600,
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      textDecoration: 'none',
      display: 'inline-block',
    } as React.CSSProperties,

    buttonPrimary: {
      backgroundColor: '#ffffff',
      color: '#667eea',
    } as React.CSSProperties,

    buttonSecondary: {
      backgroundColor: 'transparent',
      color: '#ffffff',
      border: '2px solid #ffffff',
    } as React.CSSProperties,

    expressAnalysis: {
      marginTop: '3rem',
      textAlign: 'left' as const,
      maxWidth: '900px',
      margin: '3rem auto 0',
      padding: '0 1rem',
      width: '100%',
    } as React.CSSProperties,

    expressTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      marginBottom: '1.5rem',
      textAlign: 'center' as const,
    } as React.CSSProperties,

    bulletList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    } as React.CSSProperties,

    bulletItem: {
      padding: '0.5rem 0',
      paddingLeft: '1.5rem',
      position: 'relative' as const,
    } as React.CSSProperties,

    bulletMarker: {
      position: 'absolute' as const,
      left: 0,
      top: '0.7rem',
      width: '8px',
      height: '8px',
      backgroundColor: '#ffffff',
      borderRadius: '50%',
    } as React.CSSProperties,

    sectionTitle: {
      fontSize: 'clamp(2rem, 4vw, 2.8rem)',
      fontWeight: 800,
      marginBottom: '3rem',
      textAlign: 'center' as const,
      color: '#1a1a1a',
    } as React.CSSProperties,

    cardsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '2rem',
      marginTop: '2rem',
      width: '100%',
    } as React.CSSProperties,

    card: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '2.5rem',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      transition: 'all 0.3s',
      border: '1px solid #e5e7eb',
      minHeight: '280px',
      display: 'flex',
      flexDirection: 'column' as const,
    } as React.CSSProperties,

    cardTitle: {
      fontSize: '1.3rem',
      fontWeight: 700,
      marginBottom: '1rem',
      color: '#2563eb',
    } as React.CSSProperties,

    cardText: {
      color: '#4b5563',
      lineHeight: 1.7,
    } as React.CSSProperties,

    roadmap: {
      marginTop: '3rem',
    } as React.CSSProperties,

    roadmapItem: {
      display: 'flex',
      gap: '2rem',
      marginBottom: '3rem',
      padding: '2rem',
      backgroundColor: '#f9fafb',
      borderRadius: '12px',
      borderLeft: '4px solid #2563eb',
      position: 'relative' as const,
    } as React.CSSProperties,

    roadmapNumber: {
      fontSize: '2.5rem',
      fontWeight: 800,
      color: '#2563eb',
      minWidth: '60px',
      lineHeight: 1,
    } as React.CSSProperties,

    roadmapContent: {
      flex: 1,
    } as React.CSSProperties,

    roadmapTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      marginBottom: '0.5rem',
      color: '#1a1a1a',
    } as React.CSSProperties,

    roadmapMeta: {
      fontSize: '0.95rem',
      color: '#6b7280',
      marginBottom: '1rem',
      fontWeight: 600,
    } as React.CSSProperties,

    roadmapPrice: {
      fontSize: '1.2rem',
      fontWeight: 700,
      color: '#2563eb',
      marginTop: '0.5rem',
    } as React.CSSProperties,

    roadmapDescription: {
      color: '#4b5563',
      lineHeight: 1.7,
      marginTop: '1rem',
    } as React.CSSProperties,

    scheme90: {
      backgroundColor: '#eff6ff',
      borderRadius: '12px',
      padding: '2rem',
      marginTop: '3rem',
      border: '2px solid #2563eb',
    } as React.CSSProperties,

    schemeTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      marginBottom: '1.5rem',
      color: '#1a1a1a',
      textAlign: 'center' as const,
    } as React.CSSProperties,

    schemeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
    } as React.CSSProperties,

    schemeItem: {
      backgroundColor: '#ffffff',
      padding: '1.5rem',
      borderRadius: '8px',
      border: '1px solid #dbeafe',
    } as React.CSSProperties,

    schemePeriod: {
      fontWeight: 700,
      color: '#2563eb',
      marginBottom: '0.5rem',
    } as React.CSSProperties,

    pricingGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
      marginTop: '2rem',
    } as React.CSSProperties,

    pricingCard: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '2.5rem',
      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
      border: '2px solid #e5e7eb',
      transition: 'all 0.3s',
      position: 'relative' as const,
    } as React.CSSProperties,

    pricingCardFeatured: {
      borderColor: '#2563eb',
      borderWidth: '3px',
      transform: 'scale(1.05)',
    } as React.CSSProperties,

    pricingBadge: {
      position: 'absolute' as const,
      top: '-12px',
      right: '2rem',
      backgroundColor: '#2563eb',
      color: '#ffffff',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.85rem',
      fontWeight: 700,
    } as React.CSSProperties,

    pricingTitle: {
      fontSize: '1.8rem',
      fontWeight: 800,
      marginBottom: '1rem',
      color: '#1a1a1a',
    } as React.CSSProperties,

    pricingPrice: {
      fontSize: '2.5rem',
      fontWeight: 800,
      color: '#2563eb',
      marginBottom: '0.5rem',
    } as React.CSSProperties,

    pricingPeriod: {
      fontSize: '1rem',
      color: '#6b7280',
      marginBottom: '1.5rem',
    } as React.CSSProperties,

    pricingFeatures: {
      listStyle: 'none',
      padding: 0,
      margin: '1.5rem 0',
    } as React.CSSProperties,

    pricingFeature: {
      padding: '0.75rem 0',
      paddingLeft: '1.5rem',
      position: 'relative' as const,
      color: '#4b5563',
    } as React.CSSProperties,

    pricingCheck: {
      position: 'absolute' as const,
      left: 0,
      top: '0.9rem',
      width: '16px',
      height: '16px',
      backgroundColor: '#10b981',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontSize: '10px',
      fontWeight: 700,
    } as React.CSSProperties,

    paymentInfo: {
      backgroundColor: '#f9fafb',
      borderRadius: '12px',
      padding: '2rem',
      marginTop: '3rem',
      border: '1px solid #e5e7eb',
    } as React.CSSProperties,

    paymentTitle: {
      fontSize: '1.3rem',
      fontWeight: 700,
      marginBottom: '1rem',
      color: '#1a1a1a',
    } as React.CSSProperties,

    contactSection: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '20px',
      padding: '4rem 3rem',
      textAlign: 'center' as const,
      color: '#ffffff',
      boxShadow: '0 8px 30px rgba(102, 126, 234, 0.3)',
    } as React.CSSProperties,

    contactTitle: {
      fontSize: 'clamp(2rem, 4vw, 2.5rem)',
      fontWeight: 800,
      marginBottom: '1.5rem',
      color: '#ffffff',
    } as React.CSSProperties,

    contactText: {
      fontSize: '1.3rem',
      color: 'rgba(255, 255, 255, 0.95)',
      marginBottom: '2.5rem',
      maxWidth: '800px',
      margin: '0 auto 2.5rem',
      lineHeight: 1.7,
    } as React.CSSProperties,

    requisites: {
      backgroundColor: '#ffffff',
      borderRadius: '20px',
      padding: '3rem',
      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
      border: '1px solid #e5e7eb',
    } as React.CSSProperties,

    requisitesTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      marginBottom: '2rem',
      color: '#1a1a1a',
    } as React.CSSProperties,

    requisitesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
    } as React.CSSProperties,

    requisitesBlock: {
      marginBottom: '0',
      padding: '1.5rem',
      backgroundColor: '#f9fafb',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
    } as React.CSSProperties,

    requisitesLabel: {
      fontSize: '1rem',
      color: '#2563eb',
      marginBottom: '1rem',
      fontWeight: 700,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
      borderBottom: '2px solid #2563eb',
      paddingBottom: '0.5rem',
    } as React.CSSProperties,

    requisitesValue: {
      fontSize: '1rem',
      color: '#1a1a1a',
      lineHeight: 1.9,
    } as React.CSSProperties,

    footer: {
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      textAlign: 'center' as const,
      padding: '2rem',
      marginTop: '4rem',
    } as React.CSSProperties,

    fadeIn: {
      animation: 'fadeIn 0.6s ease-in',
    } as React.CSSProperties,
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
          <div className="header-content" style={styles.headerContent}>
          <a href="#hero" style={styles.logo} onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            CDI Agency
          </a>
          <nav className="desktop-nav" style={styles.nav}>
            <a style={styles.navLink} onClick={() => scrollToSection('benefits')}>Что даст проект</a>
            <a style={styles.navLink} onClick={() => scrollToSection('stages')}>Этапы</a>
            <a style={styles.navLink} onClick={() => scrollToSection('pricing')}>Цены и оплата</a>
            <a style={styles.navLink} onClick={() => scrollToSection('contact')}>Связаться</a>
            <a style={styles.navLink} onClick={() => scrollToSection('requisites')}>Реквизиты</a>
          </nav>
          <button
            className="burger-button"
            style={styles.burgerButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Меню"
          >
            <div style={{...styles.burgerLine, transform: isMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'}} />
            <div style={{...styles.burgerLine, opacity: isMenuOpen ? 0 : 1}} />
            <div style={{...styles.burgerLine, transform: isMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'}} />
          </button>
        </div>
        <div className="mobile-menu" style={styles.mobileMenu}>
          <a style={styles.navLink} onClick={() => scrollToSection('benefits')}>Что даст проект</a>
          <a style={styles.navLink} onClick={() => scrollToSection('stages')}>Этапы</a>
          <a style={styles.navLink} onClick={() => scrollToSection('pricing')}>Цены и оплата</a>
          <a style={styles.navLink} onClick={() => scrollToSection('contact')}>Связаться</a>
          <a style={styles.navLink} onClick={() => scrollToSection('requisites')}>Реквизиты</a>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" style={{...styles.section, ...styles.hero}}>
        <div style={styles.fadeIn}>
          <h1 className="hero-title" style={styles.heroTitle}>
            Коммерческий проект для OVENTO — комплексное продвижение и рост заявок
          </h1>
          <p className="hero-subtitle" style={styles.heroSubtitle}>
            SEO + Яндекс Директ + 2ГИС + Яндекс Карты + Telegram + VK + Авито
          </p>
          <div className="button-group" style={styles.buttonGroup}>
            <a
              href="https://t.me/CDI_Agency"
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
              style={{...styles.button, ...styles.buttonPrimary}}
            >
              Связаться
            </a>
            <a
              className="button-secondary"
              style={{...styles.button, ...styles.buttonSecondary}}
              onClick={() => scrollToSection('stages')}
            >
              Время разработки
            </a>
          </div>
          <div className="express-analysis" style={styles.expressAnalysis}>
            <h3 className="express-title" style={styles.expressTitle}>Экспресс-анализ сайта</h3>
            <ul style={styles.bulletList}>
              <li style={styles.bulletItem}>
                <span style={styles.bulletMarker} />
                Много страниц услуг = хороший SEO-охват, важно убрать дубли
              </li>
              <li style={styles.bulletItem}>
                <span style={styles.bulletMarker} />
                Сильные УТП: "с 2014", "уборка через час", "отсрочка 30 дней", "дезинфекция в подарок", "20 ₽/м²"
              </li>
              <li style={styles.bulletItem}>
                <span style={styles.bulletMarker} />
                Перед запуском Директа обязательно: аналитика/цели/коллтрекинг + проверка форм/скорости/мобилки
              </li>
              <li style={styles.bulletItem}>
                <span style={styles.bulletMarker} />
                Подготовка посадочных под ключевые услуги
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" style={styles.section}>
        <h2 className="section-title" style={styles.sectionTitle}>Что даст проект</h2>
        <div className="cards-grid" style={styles.cardsGrid}>
          <div className="benefit-card" style={styles.card}>
            <h3 style={styles.cardTitle}>Рост заявок по приоритетным услугам</h3>
            <p style={styles.cardText}>
              Увеличение потока обращений по офисам, помещениям после ремонта, химчистке и другим ключевым направлениям через комплексное продвижение. Мы фокусируемся на тех услугах, которые приносят максимальную прибыль и имеют высокий спрос в Москве. Системный подход к продвижению каждого направления позволяет масштабировать результаты и увеличивать общий поток заявок.
            </p>
          </div>
          <div className="benefit-card" style={styles.card}>
            <h3 style={styles.cardTitle}>Снижение CPL за счёт структуры</h3>
            <p style={styles.cardText}>
              Правильная структура рекламных кампаний, оптимизированные посадочные страницы и ретаргетинг снижают стоимость заявки и повышают эффективность бюджета. Мы разделяем кампании по сегментам (B2B/B2C), кластерам услуг и географии, что позволяет точно настраивать ставки и получать более качественные лиды. Ретаргетинг догоняет тех, кто уже интересовался услугами, что значительно дешевле привлечения новых клиентов.
            </p>
          </div>
          <div className="benefit-card" style={styles.card}>
            <h3 style={styles.cardTitle}>Усиление доверия через карты и отзывы</h3>
            <p style={styles.cardText}>
              Прокачанные карточки в Яндекс Картах и 2ГИС, система отзывов и локальное продвижение усиливают доверие и привлекают локальный спрос. Мы настраиваем витрины услуг, добавляем фото работ, прайс-позиции и организуем сбор отзывов после каждого выполненного заказа. Это особенно важно для B2B-клиентов, которые ищут надёжного подрядчика в своём районе.
            </p>
          </div>
          <div className="benefit-card" style={styles.card}>
            <h3 style={styles.cardTitle}>Прозрачная аналитика</h3>
            <p style={styles.cardText}>
              Настроенные цели, UTM-разметка, отчётность и контроль качества лидов дают полную картину эффективности каждого канала. Вы всегда знаете, откуда приходят заявки, сколько они стоят, какая конверсия у каждого источника. Еженедельные отчёты показывают, что работает, что нужно отключить, а что масштабировать. Никаких "чёрных ящиков" — только прозрачные цифры и понятные выводы.
            </p>
          </div>
          <div className="benefit-card" style={styles.card}>
            <h3 style={styles.cardTitle}>Устойчивая органика через SEO</h3>
            <p style={styles.cardText}>
              Системный рост видимости и органического трафика по услугам и районам без постоянного удорожания клика. SEO работает 24/7 и не требует постоянных вложений в рекламу. Мы оптимизируем ваши существующие страницы услуг, добавляем контент, улучшаем техническую часть и строим ссылочный профиль. Первые результаты видны через 2–3 месяца, а через 6 месяцев органический трафик становится стабильным источником заявок.
            </p>
          </div>
          <div className="benefit-card" style={styles.card}>
            <h3 style={styles.cardTitle}>Быстрые лиды через Авито</h3>
            <p style={styles.cardText}>
              Оптимизированная сетка объявлений под ключевые услуги и гео обеспечивает стабильный поток обращений с высокой конверсией. Авито — это "родная" площадка для клининга в Москве. Мы создаём отдельные объявления под каждый кластер услуг (офисы, после ремонта, химчистка, территории), оптимизируем заголовки под поисковый спрос и настраиваем быстрые ответы в чат. Результат — стабильный поток качественных лидов с хорошей конверсией.
            </p>
          </div>
        </div>
      </section>

      {/* Stages */}
      <section id="stages" style={styles.section}>
        <h2 style={styles.sectionTitle}>Этапы разработки</h2>
        <div style={styles.roadmap}>
          <div className="roadmap-item" style={styles.roadmapItem}>
            <div style={styles.roadmapNumber}>1</div>
            <div style={styles.roadmapContent}>
              <h3 style={styles.roadmapTitle}>Старт, аналитика и упаковка</h3>
              <div style={styles.roadmapMeta}>7–10 рабочих дней</div>
              <div style={styles.roadmapPrice}>65 000 ₽</div>
              <div style={styles.roadmapDescription}>
                Подключение Яндекс Метрики, настройка целей, UTM-разметка, коллтрекинг при необходимости. Анализ спроса и конкурентов, медиаплан, стратегия на 90 дней.
              </div>
            </div>
          </div>

          <div className="roadmap-item" style={styles.roadmapItem}>
            <div style={styles.roadmapNumber}>2</div>
            <div style={styles.roadmapContent}>
              <h3 style={styles.roadmapTitle}>Улучшения сайта перед Директ</h3>
              <div style={styles.roadmapMeta}>10–20 рабочих дней</div>
              <div style={styles.roadmapPrice}>90 000 ₽ / 160 000 ₽ / 240 000 ₽</div>
              <div style={styles.roadmapDescription}>
                Посадочные страницы (3–6 ключевых), усиление офферов, блоки доверия, квиз/калькулятор, оптимизация скорости, базовое SEO.
              </div>
            </div>
          </div>

          <div className="roadmap-item" style={styles.roadmapItem}>
            <div style={styles.roadmapNumber}>3</div>
            <div style={styles.roadmapContent}>
              <h3 style={styles.roadmapTitle}>Яндекс Директ</h3>
              <div style={styles.roadmapMeta}>Запуск: 7–12 рабочих дней + ведение ежемесячно</div>
              <div style={styles.roadmapPrice}>Настройка: 75 000 ₽ | Ведение: 55 000 ₽/мес</div>
              <div style={styles.roadmapDescription}>
                Поиск, РСЯ, ретаргетинг, A/B тесты, оптимизация ставок и минус-слов. Еженедельная оптимизация и контроль качества лидов.
              </div>
            </div>
          </div>

          <div className="roadmap-item" style={styles.roadmapItem}>
            <div style={styles.roadmapNumber}>4</div>
            <div style={styles.roadmapContent}>
              <h3 style={styles.roadmapTitle}>Яндекс Карты + 2ГИС</h3>
              <div style={styles.roadmapMeta}>7–14 рабочих дней + поддержка</div>
              <div style={styles.roadmapPrice}>Настройка: 35 000 ₽ | Поддержка: 15 000 ₽/мес</div>
              <div style={styles.roadmapDescription}>
                Оформление карточек, витрина услуг, система отзывов, единый NAP, оптимизация для локального поиска.
              </div>
            </div>
          </div>

          <div className="roadmap-item" style={styles.roadmapItem}>
            <div style={styles.roadmapNumber}>5</div>
            <div style={styles.roadmapContent}>
              <h3 style={styles.roadmapTitle}>SEO</h3>
              <div style={styles.roadmapMeta}>Минимум 3–6 месяцев (первые сдвиги 2–3 месяц)</div>
              <div style={styles.roadmapPrice}>85 000 ₽/мес</div>
              <div style={styles.roadmapDescription}>
                Техаудит, семантика, контент, E-E-A-T факторы, перелинковка, внешние факторы. Регулярные отчёты по позициям и трафику.
              </div>
            </div>
          </div>

          <div className="roadmap-item" style={styles.roadmapItem}>
            <div style={styles.roadmapNumber}>6</div>
            <div style={styles.roadmapContent}>
              <h3 style={styles.roadmapTitle}>Telegram + VK</h3>
              <div style={styles.roadmapMeta}>Ежемесячное ведение</div>
              <div style={styles.roadmapPrice}>Telegram: 35 000 ₽/мес | VK: 45 000 ₽/мес (+ таргет 35 000 ₽/мес)</div>
              <div style={styles.roadmapDescription}>
                Контент, оформление, лид-магниты, постинг, ретаргет, VK Ads по желанию. Догрев и доверие, повторные продажи.
              </div>
            </div>
          </div>
        </div>

        <div className="scheme-90" style={styles.scheme90}>
          <h3 style={styles.schemeTitle}>Схема 90 дней</h3>
          <div className="scheme-grid" style={styles.schemeGrid}>
            <div style={styles.schemeItem}>
              <div style={styles.schemePeriod}>Недели 1–2</div>
              <div>Аудит + аналитика + план правок</div>
            </div>
            <div style={styles.schemeItem}>
              <div style={styles.schemePeriod}>Недели 2–4</div>
              <div>Запуск Директ + Авито + Карты/2ГИС</div>
            </div>
            <div style={styles.schemeItem}>
              <div style={styles.schemePeriod}>Месяц 2–3</div>
              <div>Масштабирование + SEO + репутация + SMM-воронка</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={styles.section}>
        <h2 style={styles.sectionTitle}>Цены и порядок оплаты</h2>
        <div className="pricing-grid" style={styles.pricingGrid}>
          <div style={styles.pricingCard}>
            <h3 style={styles.pricingTitle}>Вариант A</h3>
            <div style={styles.pricingTitle}>Быстрый старт</div>
            <div style={styles.pricingTitle}>Директ + Авито + Карты</div>
            <div style={styles.pricingPrice}>290 000 ₽</div>
            <div style={styles.pricingPeriod}>разово</div>
            <div style={styles.pricingPrice}>105 000 ₽</div>
            <div style={styles.pricingPeriod}>ежемесячно</div>
            <ul style={styles.pricingFeatures}>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Аналитика и стратегия
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Подготовка сайта (Стандарт)
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Запуск Яндекс Директ
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Карты + 2ГИС
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Запуск Авито
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Ведение всех каналов
              </li>
            </ul>
            <div style={{...styles.cardText, marginTop: '1rem', fontSize: '0.9rem', color: '#6b7280'}}>
              Бюджеты Директ/Авито оплачиваются отдельно
            </div>
          </div>

          <div className="pricing-card-featured" style={{...styles.pricingCard, ...styles.pricingCardFeatured}}>
            <div style={styles.pricingBadge}>Рекомендуем</div>
            <h3 style={styles.pricingTitle}>Вариант B</h3>
            <div style={styles.pricingTitle}>Системный рост 90 дней</div>
            <div style={styles.pricingTitle}>Перформанс + SEO</div>
            <div style={styles.pricingPrice}>190 000 ₽</div>
            <div style={styles.pricingPeriod}>ежемесячно</div>
            <ul style={styles.pricingFeatures}>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Всё из Варианта A
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                SEO-продвижение
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Техаудит и оптимизация
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Контент-стратегия
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Рост органики
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Комплексная отчётность
              </li>
            </ul>
            <div style={{...styles.cardText, marginTop: '1rem', fontSize: '0.9rem', color: '#6b7280'}}>
              Рекламные бюджеты оплачиваются отдельно
            </div>
          </div>

          <div style={styles.pricingCard}>
            <h3 style={styles.pricingTitle}>Вариант C</h3>
            <div style={styles.pricingTitle}>Максимум</div>
            <div style={styles.pricingTitle}>Перформанс + SEO + SMM</div>
            <div style={styles.pricingPrice}>от 270 000 ₽</div>
            <div style={styles.pricingPeriod}>ежемесячно (без VK Ads)</div>
            <div style={styles.pricingPrice}>от 305 000 ₽</div>
            <div style={styles.pricingPeriod}>ежемесячно (с VK Ads)</div>
            <ul style={styles.pricingFeatures}>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Всё из Варианта B
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Telegram-канал
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                VK сообщество
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Контент-план
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                Лид-магниты
              </li>
              <li style={styles.pricingFeature}>
                <span style={styles.pricingCheck}>✓</span>
                VK Ads (опционально)
              </li>
            </ul>
            <div style={{...styles.cardText, marginTop: '1rem', fontSize: '0.9rem', color: '#6b7280'}}>
              Рекламные бюджеты оплачиваются отдельно
            </div>
          </div>
        </div>

        <div style={styles.paymentInfo}>
          <h3 style={styles.paymentTitle}>Порядок оплаты</h3>
          <ul style={styles.bulletList}>
            <li style={styles.bulletItem}>
              <span style={styles.bulletMarker} />
              Разовые работы оплачиваются перед стартом этапа
            </li>
            <li style={styles.bulletItem}>
              <span style={styles.bulletMarker} />
              Ежемесячные работы — в начале месяца
            </li>
            <li style={styles.bulletItem}>
              <span style={styles.bulletMarker} />
              Рекламные бюджеты оплачиваются отдельно напрямую площадкам
            </li>
            <li style={styles.bulletItem}>
              <span style={styles.bulletMarker} />
              Для SEO рекомендуемый горизонт 3–6 месяцев
            </li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.section}>
        <div className="contact-section" style={styles.contactSection}>
          <h2 className="contact-title" style={styles.contactTitle}>Готовы начать?</h2>
          <p style={styles.contactText}>
            Назначим короткий созвон на 15 минут — поможем выбрать оптимальный пакет, объясним этапы и покажем прогноз по лидам. Обсудим ваши цели, текущую ситуацию и построим стратегию роста, которая принесёт результат уже в первые месяцы.
          </p>
          <div className="button-group" style={styles.buttonGroup}>
            <a
              href="mailto:info@cdiagency.ru"
              className="button-primary"
              style={{...styles.button, ...styles.buttonPrimary, backgroundColor: '#ffffff', color: '#667eea'}}
            >
              Написать на почту
            </a>
            <a
              href="https://t.me/CDI_Agency"
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
              style={{...styles.button, ...styles.buttonPrimary, backgroundColor: '#ffffff', color: '#667eea'}}
            >
              Написать в Telegram
            </a>
            <a
              href="tel:+79853656294"
              className="button-primary"
              style={{...styles.button, ...styles.buttonPrimary, backgroundColor: '#ffffff', color: '#667eea'}}
            >
              Позвонить
            </a>
          </div>
        </div>
      </section>

      {/* Requisites */}
      <section id="requisites" style={styles.section}>
        <h2 style={styles.sectionTitle}>Реквизиты компании</h2>
        <div style={styles.requisites}>
          <div style={styles.requisitesGrid}>
            <div style={styles.requisitesBlock}>
              <div style={styles.requisitesLabel}>CDI Agency</div>
              <div style={styles.requisitesValue}>
                <strong>Телефон / WhatsApp:</strong><br />
                +7 (985) 365-62-94<br /><br />
                <strong>Telegram:</strong><br />
                @CDI_Agency<br /><br />
                <strong>Сайт:</strong><br />
                https://cdiagency.ru/
              </div>
            </div>

            <div style={styles.requisitesBlock}>
              <div style={styles.requisitesLabel}>Реквизиты ИП</div>
              <div style={styles.requisitesValue}>
                <strong>ИП Демьянова Елена Николаевна</strong><br /><br />
                <strong>Адрес:</strong><br />
                308598, РФ, Белгородская обл.,<br />
                с. Черемошное, ул. Нагорная, д. 56, помещ. 1
              </div>
            </div>

            <div style={styles.requisitesBlock}>
              <div style={styles.requisitesLabel}>Банковские реквизиты</div>
              <div style={styles.requisitesValue}>
                <strong>Банк:</strong> АО «ТБанк»<br />
                <strong>БИК:</strong> 044525974<br />
                <strong>Р/С:</strong> 40802810800007744407<br />
                <strong>К/С:</strong> 30101810452500000974<br />
                <strong>ИНН:</strong> 310263445438<br />
                <strong>ОГРНИП:</strong> 32531000001892
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div>© CDI Agency</div>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
        }

        html, body {
          width: 100%;
          overflow-x: hidden;
          margin: 0;
          padding: 0;
        }

        #root {
          width: 100%;
          overflow-x: hidden;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1024px) {
          .cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 768px) {
          html, body {
            overflow-x: hidden !important;
            width: 100% !important;
            max-width: 100vw !important;
          }

          * {
            max-width: 100vw !important;
          }

          .desktop-nav {
            display: none !important;
          }
          
          .burger-button {
            display: flex !important;
            position: relative !important;
            z-index: 1002 !important;
            visibility: visible !important;
            opacity: 1 !important;
            background: transparent !important;
          }

          header {
            padding: 0.75rem 0 !important;
            width: 100% !important;
            max-width: 100vw !important;
            left: 0 !important;
            right: 0 !important;
          }

          .header-content {
            padding: 0 1rem !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .logo {
            font-size: 1.2rem !important;
            max-width: calc(100% - 60px) !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
          }

          #hero {
            padding-top: 5rem !important;
            padding-bottom: 2.5rem !important;
          }

          .hero-title {
            font-size: 1.8rem !important;
            margin-bottom: 1rem !important;
          }

          .hero-subtitle {
            font-size: 1rem !important;
            margin-bottom: 2rem !important;
          }

          .express-analysis {
            margin-top: 2rem !important;
            padding: 0 0.5rem !important;
          }

          .express-title {
            font-size: 1.2rem !important;
            margin-bottom: 1rem !important;
          }

          section {
            padding: 2.5rem 1rem !important;
            width: 100% !important;
            max-width: 100vw !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }

          .section-title {
            font-size: 1.8rem !important;
            margin-bottom: 2rem !important;
          }

          .cards-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .benefit-card {
            padding: 1.5rem !important;
            min-height: auto !important;
          }

          .card-title {
            font-size: 1.1rem !important;
          }

          .card-text {
            font-size: 0.95rem !important;
          }

          .requisites-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }

          .requisites {
            padding: 2rem 1.5rem !important;
          }

          .requisites-block {
            padding: 1.25rem !important;
          }

          .pricing-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }

          .pricing-card {
            padding: 2rem 1.5rem !important;
          }

          .roadmap-item {
            flex-direction: column !important;
            padding: 1.5rem !important;
            gap: 1rem !important;
          }

          .roadmap-number {
            font-size: 2rem !important;
            min-width: 50px !important;
          }

          .roadmap-title {
            font-size: 1.2rem !important;
          }

          .button-group {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.75rem !important;
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
          }

          .button-primary,
          .button-secondary {
            width: 100% !important;
            text-align: center !important;
            padding: 0.875rem 1.5rem !important;
            font-size: 1rem !important;
          }

          .pricing-card-featured {
            transform: none !important;
          }

          .scheme-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }

          .scheme-90 {
            padding: 1.5rem !important;
          }

          .contact-section {
            padding: 2.5rem 1.5rem !important;
          }

          .contact-title {
            font-size: 1.8rem !important;
            margin-bottom: 1rem !important;
          }

          .contact-text {
            font-size: 1.1rem !important;
            margin-bottom: 2rem !important;
          }

          .mobile-menu {
            top: 60px !important;
            width: 100vw !important;
            max-width: 100vw !important;
            left: 0 !important;
            right: 0 !important;
            padding: 1.5rem 1rem !important;
          }

          .mobile-menu a {
            font-size: 1.1rem !important;
            padding: 1rem 0 !important;
            border-bottom: 1px solid #e5e7eb;
            display: block;
            width: 100%;
            max-width: 100%;
            text-align: left;
            font-weight: 500;
          }

          .mobile-menu a:last-child {
            border-bottom: none;
          }

          .mobile-menu a:active {
            background-color: #f9fafb;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 1.4rem !important;
            line-height: 1.3 !important;
          }

          .hero-subtitle {
            font-size: 0.85rem !important;
            padding: 0 0.5rem !important;
          }

          .section-title {
            font-size: 1.4rem !important;
          }

          section {
            padding: 2rem 0.75rem !important;
            width: 100% !important;
            max-width: 100vw !important;
          }

          .header-content {
            padding: 0 0.75rem !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .express-analysis {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 0.5rem !important;
          }

          .hero-title,
          .hero-subtitle {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 0.5rem !important;
          }

          .logo {
            font-size: 1.1rem !important;
          }

          .express-analysis {
            padding: 0 0.5rem !important;
          }

          .express-title {
            font-size: 1.1rem !important;
          }

          .bullet-item {
            font-size: 0.9rem !important;
            padding-left: 1.25rem !important;
          }

          .card-title {
            font-size: 1rem !important;
          }

          .card-text {
            font-size: 0.9rem !important;
          }

          .roadmap-title {
            font-size: 1.1rem !important;
          }

          .roadmap-description {
            font-size: 0.9rem !important;
          }

          .contact-title {
            font-size: 1.5rem !important;
          }

          .contact-text {
            font-size: 1rem !important;
          }

          .pricing-price {
            font-size: 2rem !important;
          }

          .requisites-value {
            font-size: 0.9rem !important;
          }
        }

        .desktop-nav a {
          transition: color 0.2s;
        }

        .desktop-nav a:hover {
          color: #2563eb !important;
        }

        .benefit-card {
          transition: all 0.3s ease;
        }

        @media (hover: hover) {
          .benefit-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.12) !important;
          }

          a.button-primary:hover,
          a.button-secondary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.15) !important;
          }

          #contact .button-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255,255,255,0.3) !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CommercialLanding;
