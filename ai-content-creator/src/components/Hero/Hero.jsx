import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.eyebrow}>
          <span className={styles.dot} />
          Powered by Groq + LLaMA 3.3
        </div>

        <h1 className={styles.title}>
          Turn ideas into
          <br />
          <span className={styles.titleAccent}>publish-ready content</span>
        </h1>

        <p className={styles.subtitle}>
          A professional AI content studio built on optimized prompt engineering.
          Generate blog posts, emails, social captions, and ad copy — in seconds.
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>5</span>
            <span className={styles.statLabel}>Content types</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>8</span>
            <span className={styles.statLabel}>Tone presets</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>6</span>
            <span className={styles.statLabel}>Prompt templates</span>
          </div>
        </div>
      </div>

      <div className={styles.bg}>
        <div className={styles.bgGrad1} />
        <div className={styles.bgGrad2} />
        <div className={styles.bgGrid} />
      </div>
    </section>
  );
}