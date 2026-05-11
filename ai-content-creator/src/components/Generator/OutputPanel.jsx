import { useState } from 'react';
import styles from './OutputPanel.module.css';

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className={`${styles.actionBtn} ${copied ? styles.actionBtnSuccess : ''}`} onClick={copy}>
      {copied ? (
        <>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2 6.5l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M2 9V3a1 1 0 011-1h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

function renderContent(raw) {
  return raw
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^\*\*(.+)\*\*$/gm, '<h4>$1</h4>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/^(?!<[hul])/, '<p>')
    .replace(/(?<![>])$/, '</p>');
}

export default function OutputPanel({ content, loading, error }) {
  const wordCount = content
    ? content.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.panelHeader}>
        <div className={styles.headerLeft}>
          <span className={styles.headerTitle}>Output</span>
          {content && (
            <span className={styles.wordCount}>{wordCount} words</span>
          )}
        </div>
        {content && (
          <div className={styles.actions}>
            <CopyButton text={content} />
          </div>
        )}
      </div>

      {/* Body */}
      <div className={styles.panelBody}>
        {loading && (
          <div className={styles.loading}>
            <div className={styles.loadingDots}>
              <span /><span /><span />
            </div>
            <p className={styles.loadingText}>Generating content…</p>
            <p className={styles.loadingSubtext}>This usually takes 3–8 seconds</p>
          </div>
        )}

        {error && !loading && (
          <div className={styles.error}>
            <div className={styles.errorIcon}>⚠</div>
            <div>
              <p className={styles.errorTitle}>Generation failed</p>
              <p className={styles.errorMsg}>{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && !content && (
          <div className={styles.empty}>
            <div className={styles.emptyIllustration}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect x="8" y="8" width="32" height="32" rx="6" stroke="var(--border-strong)" strokeWidth="1.5"/>
                <path d="M14 18h20M14 24h14M14 30h10" stroke="var(--border-strong)" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="36" cy="36" r="8" fill="var(--accent-light)" stroke="var(--accent)" strokeWidth="1.5"/>
                <path d="M33 36h6M36 33v6" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p className={styles.emptyTitle}>Ready to generate</p>
            <p className={styles.emptySubtext}>
              Fill in the form on the left and click Generate to create your content.
            </p>
          </div>
        )}

        {!loading && !error && content && (
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: renderContent(content) }}
          />
        )}
      </div>
    </div>
  );
}