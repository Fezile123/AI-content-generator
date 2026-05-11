import { useState, useRef } from 'react';
import './styles/global.css';

import Header       from './components/Header/Header';
import Hero         from './components/Hero/Hero';
import GeneratorForm from './components/Generator/GeneratorForm';
import OutputPanel   from './components/Generator/OutputPanel';
import PromptLibrary from './components/PromptLibrary/PromptLibrary';
import LearnSection  from './components/LearnSection/LearnSection';
import HowItWorks    from './components/HowItWorks/HowItWorks';
import Footer        from './components/Footer/Footer';

import { buildPrompt, generateContent } from './utils/promptUtils';
import styles from './App.module.css';

const DEFAULT_FORM = {
  topic:    '',
  tone:     'Professional',
  audience: 'General Public',
  type:     'blog',
};

export default function App() {
  const [form, setForm]       = useState(DEFAULT_FORM);
  const [output, setOutput]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const outputRef             = useRef(null);

  const handleGenerate = async () => {
    if (!form.topic.trim()) return;
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const prompt = buildPrompt(form);
      const result = await generateContent(prompt);
      setOutput(result);
      setTimeout(
        () => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        120,
      );
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLibrarySelect = (preset) => {
    setForm({
      topic:    preset.topic,
      tone:     preset.tone,
      audience: preset.audience,
      type:     preset.type,
    });
    setOutput('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.app}>
      <Header />

      <Hero />

      <main className={styles.main}>
        {/* Generator */}
        <section id="generator" className={styles.generatorSection}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelDot} />
            AI Generator
          </div>
          <div className={styles.generatorGrid}>
            <GeneratorForm
              form={form}
              setForm={setForm}
              onGenerate={handleGenerate}
              loading={loading}
            />
            <div ref={outputRef}>
              <OutputPanel
                content={output}
                loading={loading}
                error={error}
              />
            </div>
          </div>
        </section>

        <PromptLibrary onSelect={handleLibrarySelect} />
        <LearnSection />
        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}