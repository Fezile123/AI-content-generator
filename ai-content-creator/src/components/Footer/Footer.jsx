import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L18 6.5V13.5L10 18L2 13.5V6.5L10 2Z" fill="#2563eb" opacity="0.15"/>
              <path d="M10 2L18 6.5V13.5L10 18L2 13.5V6.5L10 2Z" stroke="#2563eb" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="10" cy="10" r="2.5" fill="#2563eb"/>
            </svg>
            ContentForge
          </div>
          <p className={styles.tagline}>
            Built with React, Groq, and LLaMA 3.3 · Prompt-engineered for quality.
          </p>
        </div>
        <div className={styles.right}>
          <a href="#generator" className={styles.link}>Generator</a>
          <a href="#library" className={styles.link}>Library</a>
          <a href="#learn" className={styles.link}>Learn</a>
          <a
            href="https://console.groq.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Groq Console ↗
          </a>
        </div>
      </div>
    </footer>
  );
}