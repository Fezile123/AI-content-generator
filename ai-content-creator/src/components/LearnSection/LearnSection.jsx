import { useState } from 'react';
import { PROMPT_IMPROVEMENTS } from '../../data/constants';
import styles from './LearnSection.module.css';

export default function LearnSection() {
  const [active, setActive] = useState(0);
  const imp = PROMPT_IMPROVEMENTS[active];

  return (
    <section id="learn" className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>Prompt Engineering 101</h2>
        <p className={styles.subtitle}>
          See exactly how crafting better inputs produces dramatically better AI output.
        </p>
      </div>

      <div className={styles.layout}>
        {/* Tabs */}
        <div className={styles.tabs}>
          {PROMPT_IMPROVEMENTS.map((p, i) => (
            <button
              key={i}
              className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
              onClick={() => setActive(i)}
              type="button"
            >
              <span className={styles.tabTag}>{p.tag}</span>
              <span className={styles.tabLabel}>{p.label}</span>
            </button>
          ))}

          <div className={styles.tabNote}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="var(--accent)" strokeWidth="1.2"/>
              <path d="M7 5v4M7 4.5v-.5" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            Click each tab to explore a different improvement technique.
          </div>
        </div>

        {/* Comparison */}
        <div className={styles.comparison}>
          <div className={styles.compCard + ' ' + styles.before}>
            <div className={styles.compLabel}>
              <span className={styles.badgeBad}>Before</span>
              <span className={styles.compMeta}>Vague prompt</span>
            </div>
            <p className={styles.compText}>{imp.before}</p>
            <div className={styles.compFlaw}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="var(--red)" strokeWidth="1.2"/>
                <path d="M4 4l4 4M8 4L4 8" stroke="var(--red)" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              No {imp.tag.toLowerCase()} context given
            </div>
          </div>

          <div className={styles.arrow}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="15" fill="var(--accent-light)" stroke="rgba(37,99,235,0.2)"/>
              <path d="M10 16h12M18 12l4 4-4 4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className={styles.compCard + ' ' + styles.after}>
            <div className={styles.compLabel}>
              <span className={styles.badgeGood}>After</span>
              <span className={styles.compMeta}>Optimized prompt</span>
            </div>
            <p className={styles.compText}>{imp.after}</p>
            <div className={styles.compWin}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="var(--green)" strokeWidth="1.2"/>
                <path d="M3 6l2 2 4-4" stroke="var(--green)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Clear {imp.tag.toLowerCase()} defined
            </div>
          </div>
        </div>

        {/* Why it works */}
        <div className={styles.why}>
          <span className={styles.whyIcon}>💡</span>
          <div>
            <p className={styles.whyLabel}>Why this works</p>
            <p className={styles.whyText}>{imp.why}</p>
          </div>
        </div>
      </div>
    </section>
  );
}