import { useState } from 'react';
import { Activity, ArrowRight, BarChart3, Cpu, Loader2, Play, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

const SAMPLE_DATASETS = {
  engagement: {
    label: 'User Engagement (Demo)',
    unit: 'Index',
    series: [
      { label: 'Mon', value: 48 },
      { label: 'Tue', value: 64 },
      { label: 'Wed', value: 58 },
      { label: 'Thu', value: 82 },
      { label: 'Fri', value: 91 },
      { label: 'Sat', value: 76 },
    ],
  },
  pipeline: {
    label: 'Pipeline Throughput (Demo)',
    unit: 'Rows/s',
    series: [
      { label: 'Ingest', value: 94 },
      { label: 'Profile', value: 86 },
      { label: 'Clean', value: 78 },
      { label: 'Stats', value: 88 },
      { label: 'Charts', value: 92 },
      { label: 'Report', value: 96 },
    ],
  },
};

const WORKFLOW_STAGES = [
  { id: 'input', title: 'DATA INPUT', detail: 'Ingest CSV, Excel, or API records' },
  { id: 'profiling', title: 'DATA PROFILING', detail: 'Schema, nulls & distribution scan' },
  { id: 'cleaning', title: 'CLEANING', detail: 'Imputation & human-approved rules' },
  { id: 'analysis', title: 'ANALYSIS', detail: 'Statistical & ML pattern discovery' },
  { id: 'visualization', title: 'VISUALIZATION', detail: 'Interactive charts & KPIs' },
  { id: 'insights', title: 'INSIGHTS', detail: 'Executive decision summaries' },
];

const LOCAL_POS = new Set([
  'amazing', 'awesome', 'brilliant', 'build', 'clean', 'clear', 'confident',
  'creative', 'efficient', 'excellent', 'excited', 'fast', 'good', 'great',
  'helpful', 'impressive', 'innovative', 'intelligent', 'love', 'nice',
  'powerful', 'reliable', 'scalable', 'smart', 'smooth', 'strong', 'success',
  'wonderful', 'happy', 'insightful',
]);
const LOCAL_NEG = new Set([
  'angry', 'awful', 'bad', 'broken', 'buggy', 'crash', 'disappointed',
  'error', 'fail', 'failed', 'frustrating', 'hate', 'horrible', 'issue',
  'lag', 'poor', 'problem', 'sad', 'slow', 'terrible', 'weak', 'worst', 'wrong',
]);

function localFallbackSentiment(text) {
  const tokens = text
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z]/g, ''))
    .filter(Boolean);
  let pos = 0;
  let neg = 0;
  for (const t of tokens) {
    if (LOCAL_POS.has(t)) pos++;
    if (LOCAL_NEG.has(t)) neg++;
  }
  const compound = pos || neg ? Number(((pos - neg) / Math.max(pos + neg, 1)).toFixed(3)) : 0;
  const label = compound >= 0.05 ? 'Positive' : compound <= -0.05 ? 'Negative' : 'Neutral';
  return {
    label,
    compound,
    engine: 'Client-Side Demo Fallback (Flask backend offline)',
    source: 'client-demo-fallback',
    emotions:
      label === 'Positive'
        ? { joy: 2, trust: 2 }
        : label === 'Negative'
        ? { sadness: 1, anger: 1 }
        : { neutral: 1 },
  };
}

export function DigitalLabSection() {
  const [datasetKey, setDatasetKey] = useState('engagement');
  const [sampleText, setSampleText] = useState(
    'DataPilot AI turns complex spreadsheets into clear and reliable insights!'
  );
  const [sentimentResult, setSentimentResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  const currentDataset = SAMPLE_DATASETS[datasetKey];

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!sampleText.trim()) return;
    setAnalyzing(true);
    try {
      const res = await fetch(`${siteConfig.api.baseUrl}/api/sentiment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: sampleText }),
      });
      if (!res.ok) throw new Error('Backend unavailable');
      const data = await res.json();
      setSentimentResult(data);
    } catch {
      setSentimentResult(localFallbackSentiment(sampleText));
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <section id="lab" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="INTERACTIVE LAB"
          title="INSIDE MY DIGITAL LAB."
          subtitle="Interactive engineering demonstrations—clearly distinguishing sample demo visualizations from connected Flask backend inference."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* A. Data Visualization Playground */}
          <SectionReveal className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-code text-xs tracking-[0.16em] text-[#00D9FF]">
                  <BarChart3 className="h-4 w-4" />
                  <span>A. DATA VISUALIZATION PLAYGROUND</span>
                </div>
                <span className="rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono-code text-[10px] text-amber-700 dark:text-amber-300">
                  DEMONSTRATION DATA
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {Object.entries(SAMPLE_DATASETS).map(([key, ds]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDatasetKey(key)}
                    className={`rounded-xl px-3.5 py-1.5 font-mono-code text-xs transition-colors ${
                      datasetKey === key
                        ? 'bg-[#655BFF] text-white'
                        : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {ds.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[#080B14]/60 p-5">
                <div className="mb-4 flex items-center justify-between font-mono-code text-[11px] text-[#94A3B8]">
                  <span>{currentDataset.label}</span>
                  <span>Unit: {currentDataset.unit}</span>
                </div>

                <div className="flex h-44 items-end gap-3 sm:gap-4">
                  {currentDataset.series.map((bar) => (
                    <div key={bar.label} className="group flex flex-1 flex-col items-center gap-2 h-full justify-end">
                      <span className="font-mono-code text-[10px] text-[#00D9FF] opacity-80 group-hover:opacity-100">
                        {bar.value}
                      </span>
                      <div
                        className="w-full rounded-t-xl bg-gradient-to-t from-[#655BFF] via-[#A78BFA] to-[#00D9FF] transition-all duration-500"
                        style={{ height: `${bar.value}%` }}
                      />
                      <span className="font-mono-code text-[10px] text-[#94A3B8]">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 font-mono-code text-[11px] text-[var(--text-secondary)]">
              Sample synthetic metrics rendered for interactive UI demonstration only.
            </p>
          </SectionReveal>

          {/* B. Sentiment Analysis Demo */}
          <SectionReveal delay={0.08} className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-code text-xs tracking-[0.16em] text-[#A78BFA]">
                  <Sparkles className="h-4 w-4" />
                  <span>B. SENTIMENT ANALYSIS DEMO</span>
                </div>
                <span className="rounded-md border border-[#655BFF]/35 bg-[#655BFF]/10 px-2.5 py-0.5 font-mono-code text-[10px] text-[#A78BFA]">
                  POST /api/sentiment
                </span>
              </div>

              <form onSubmit={handleAnalyze} className="mt-5 space-y-4">
                <label htmlFor="lab-sentiment-input" className="sr-only">
                  Enter text for sentiment analysis
                </label>
                <textarea
                  id="lab-sentiment-input"
                  rows={3}
                  value={sampleText}
                  onChange={(e) => setSampleText(e.target.value)}
                  placeholder="Enter a sentence to test sentiment analysis..."
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#00D9FF] focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={analyzing}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#655BFF] to-[#00D9FF] px-5 py-2.5 font-mono-code text-xs font-semibold text-white transition-opacity disabled:opacity-60"
                >
                  {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{analyzing ? 'ANALYZING...' : 'ANALYZE SENTIMENT'}</span>
                </button>
              </form>

              {sentimentResult && (
                <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-[#00D9FF]">
                      Sentiment: {sentimentResult.label}
                    </span>
                    <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                      Score: {sentimentResult.compound}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(sentimentResult.emotions || {}).map(([emo, val]) => (
                      <span
                        key={emo}
                        className="rounded-md border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono-code text-[11px] text-[var(--text-primary)]"
                      >
                        {emo}: {val}
                      </span>
                    ))}
                  </div>
                  <p className="font-mono-code text-[10px] text-[var(--text-secondary)]">
                    Engine: {sentimentResult.engine}
                  </p>
                </div>
              )}
            </div>
            <p className="mt-4 font-mono-code text-[11px] text-[var(--text-secondary)]">
              Uses the Flask NLP endpoint when running; falls back transparently to a client demo analyzer if offline.
            </p>
          </SectionReveal>
        </div>

        {/* C. AI Workflow Visualization */}
        <SectionReveal delay={0.12} className="mt-6 glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2 font-mono-code text-xs tracking-[0.16em] text-[#00D9FF]">
              <Cpu className="h-4 w-4" />
              <span>C. AI WORKFLOW VISUALIZATION</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--text-secondary)]">
              <Activity className="h-3.5 w-3.5 text-[#A78BFA]" />
              Click any stage to inspect pipeline step
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#00D9FF] bg-[#655BFF]/15 shadow-[0_10px_30px_-14px_rgba(0,217,255,0.5)]'
                      : 'border-[var(--border-subtle)] bg-white/[0.02] hover:border-[#655BFF]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] text-[#00D9FF]">0{idx + 1}</span>
                    {idx < WORKFLOW_STAGES.length - 1 && (
                      <ArrowRight className="hidden lg:block h-3.5 w-3.5 text-[var(--text-secondary)]" />
                    )}
                  </div>
                  <h4 className="mt-3 font-mono-code text-xs font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </h4>
                  <p className="mt-1.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                    {stage.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
