import { useState } from 'react';
import { CONTENT_TYPES, TONES, AUDIENCES } from '../../data/constants';
import { buildPrompt } from '../../utils/promptUtils';
import styles from './GeneratorForm.module.css';

export default function GeneratorForm({ form, setForm, onGenerate, loading }) {
  const [promptOpen, setPromptOpen] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target ? e.target.value : e }));
  };

  const setType = (val) => setForm((f) => ({ ...f, type: val }));

  const builtPrompt = form.topic.trim() ? buildPrompt(form) : null;
  const selectedType = CONTENT_TYPES.find((t) => t.value === form.type);
  const charCount = form.topic.length;
  const canGenerate = !loading && form.topic.trim().length > 0;

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Configure</h2>
        <p className={styles.cardSub}>Set your parameters, then generate.</p>
      </div>

      {/* Content Type */}
      <div className={styles.field}>
        <label className={styles.label}>Content Type</label>
        <div className={styles.typeGrid}>
          {CONTENT_TYPES.map((t) => (
            <button
              key={t.value}
              className={`${styles.typeCard} ${form.type === t.value ? styles.typeCardActive : ''}`}
              onClick={() => setType(t.value)}
              type="button"
            >
              <span className={styles.typeIcon}>{t.icon}</span>
              <span className={styles.typeLabel}>{t.label}</span>
              <span className={styles.typeDesc}>{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Topic */}
      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label className={styles.label}>Topic</label>
          <span className={`${styles.charCount} ${charCount > 180 ? styles.charCountWarn : ''}`}>
            {charCount}/200
          </span>
        </div>
        <textarea
          className={styles.textarea}
          placeholder={`What is your ${selectedType?.label.toLowerCase()} about? Be specific for best results.`}
          value={form.topic}
          onChange={set('topic')}
          maxLength={200}
          rows={3}
        />
      </div>

      {/* Tone + Audience */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Tone</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select} value={form.tone} onChange={set('tone')}>
              {TONES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <span className={styles.selectArrow}>▾</span>
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Audience</label>
          <div className={styles.selectWrapper}>
            <select className={styles.select} value={form.audience} onChange={set('audience')}>
              {AUDIENCES.map((a) => <option key={a}>{a}</option>)}
            </select>
            <span className={styles.selectArrow}>▾</span>
          </div>
        </div>
      </div>

      {/* Prompt Preview */}
      {builtPrompt && (
        <div className={styles.promptPreview}>
          <button
            className={styles.promptToggle}
            onClick={() => setPromptOpen((o) => !o)}
            type="button"
          >
            <span className={styles.promptToggleIcon}>{promptOpen ? '▾' : '▸'}</span>
            View engineered prompt
          </button>
          {promptOpen && (
            <pre className={styles.promptCode}>{builtPrompt}</pre>
          )}
        </div>
      )}

      {/* Generate */}
      <button
        className={`${styles.generateBtn} ${!canGenerate ? styles.generateBtnDisabled : ''}`}
        onClick={onGenerate}
        disabled={!canGenerate}
        type="button"
      >
        {loading ? (
          <>
            <span className={styles.btnSpinner} />
            Generating…
          </>
        ) : (
          <>
            Generate {selectedType?.label}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={styles.btnIcon}>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </>
        )}
      </button>
    </div>
  );
}