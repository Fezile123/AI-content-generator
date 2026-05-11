import { PROMPT_LIBRARY } from '../../data/constants';
import styles from './PromptLibrary.module.css';

const CATEGORY_COLORS = {
  Social:  { bg: '#eff6ff', color: '#1d4ed8', border: 'rgba(29,78,216,0.2)' },
  Email:   { bg: '#f0fdf4', color: '#065f46', border: 'rgba(6,95,70,0.2)' },
  Blog:    { bg: '#faf5ff', color: '#6d28d9', border: 'rgba(109,40,217,0.2)' },
  Summary: { bg: '#fff7ed', color: '#9a3412', border: 'rgba(154,52,18,0.2)' },
  Ad:      { bg: '#fef2f2', color: '#991b1b', border: 'rgba(153,27,27,0.2)' },
};

export default function PromptLibrary({ onSelect }) {
  return (
    <section id="library" className={styles.section}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>Prompt Library</h2>
          <p className={styles.subtitle}>
            Battle-tested templates — click any to pre-fill the generator.
          </p>
        </div>
        <span className={styles.count}>{PROMPT_LIBRARY.length} templates</span>
      </div>

      <div className={styles.grid}>
        {PROMPT_LIBRARY.map((p) => {
          const color = CATEGORY_COLORS[p.category] || CATEGORY_COLORS.Blog;
          return (
            <button
              key={p.id}
              className={styles.card}
              onClick={() => onSelect(p)}
              type="button"
            >
              <div className={styles.cardTop}>
                <span
                  className={styles.category}
                  style={{ background: color.bg, color: color.color, border: `1px solid ${color.border}` }}
                >
                  {p.category}
                </span>
                <span className={styles.tone}>{p.tone}</span>
              </div>
              <h3 className={styles.cardTitle}>{p.label}</h3>
              <p className={styles.cardTopic}>{p.topic}</p>
              <div className={styles.cardFooter}>
                <span className={styles.audience}>→ {p.audience}</span>
                <span className={styles.useBtn}>Use template</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}