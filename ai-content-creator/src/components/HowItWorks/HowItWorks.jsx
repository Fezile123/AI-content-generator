import styles from './HowItWorks.module.css';

const STEPS = [
  {
    n: '01',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="2" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 7h8M7 11h5M7 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'You Define',
    desc: 'Enter your topic, select a tone, audience, and content type. The more specific you are, the better the output.',
  },
  {
    n: '02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 11h14M11 4l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Prompt Builds',
    desc: 'The prompt engine constructs a structured, context-rich instruction — not a bare question — tailored to your content type.',
  },
  {
    n: '03',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 11l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'AI Generates',
    desc: 'LLaMA 3.3 70B on Groq processes the optimized prompt and returns publication-ready content in seconds.',
  },
  {
    n: '04',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 17l4-4 3 3 7-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'You Publish',
    desc: 'Copy the output, paste into your CMS, email tool, or scheduler. Minimal editing required.',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>How the AI Workflow Works</h2>
        <p className={styles.subtitle}>From blank page to publish-ready content in under 10 seconds.</p>
      </div>

      <div className={styles.steps}>
        {STEPS.map((s, i) => (
          <div key={s.n} className={styles.step}>
            <div className={styles.stepLeft}>
              <div className={styles.iconWrap}>{s.icon}</div>
              {i < STEPS.length - 1 && <div className={styles.connector} />}
            </div>
            <div className={styles.stepContent}>
              <div className={styles.stepNum}>{s.n}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}