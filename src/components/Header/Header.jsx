import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.headerWrapper}>
      <div className={styles.container}>

        <div className={styles.brand}>
          <div className={styles.logoIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandTitle}>NOVA</span>
            <span className={styles.brandBadge}>PRO</span>
          </div>
        </div>


        <nav className={styles.navMenu}>
          <a href="#features" className={`${styles.navLink} ${styles.active}`}>
            Features
          </a>
          <a href="#roadmap" className={styles.navLink}>
            Roadmap
          </a>
          <a href="#products" className={styles.navLink}>
            Products
          </a>
          <a href="#pricing" className={styles.navLink}>
            Pricing
          </a>
          <a href="#about" className={styles.navLink}>
            About Us
          </a>
        </nav>


        <div className={styles.actions}>
          <div className={styles.iconButton}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>

          <div className={styles.iconButton}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className={styles.notificationDot}></span>
          </div>

          <div className={styles.divider}></div>

          <a href="#cta" className={styles.ctaButton}>
            <span>Get Started</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>


          <div className={styles.mobileMenuToggle}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
