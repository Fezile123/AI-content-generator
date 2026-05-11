import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <div className={styles.logoMark}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L18 6.5V13.5L10 18L2 13.5V6.5L10 2Z" fill="#2563eb" opacity="0.15"/>
              <path d="M10 2L18 6.5V13.5L10 18L2 13.5V6.5L10 2Z" stroke="#2563eb" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="10" cy="10" r="2.5" fill="#2563eb"/>
            </svg>
          </div>

          <span className={styles.logoText}>ContentForge</span>
          <span className={styles.logoBadge}>AI</span>
        </a>

        <nav className={styles.nav}>
          <a href="#generator" className={styles.navLink}>Generator</a>
          <a href="#library" className={styles.navLink}>Library</a>
          <a href="#learn" className={styles.navLink}>Learn</a>
        </nav>
      </div>
    </header>
  );
}