import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Cpu,
  LineChart,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SectionHeader, SectionReveal } from '../animations/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';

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
  accuracy: {
    label: 'Validation Precision (Demo)',
    unit: '%',
    series: [
      { label: 'E1', value: 62 },
      { label: 'E2', value: 71 },
      { label: 'E3', value: 79 },
      { label: 'E4', value: 86 },
      { label: 'E5', value: 90 },
      { label: 'E6', value: 94 },
    ],
  },
};

const SENTIMENT_PRESETS = [
  {
    label: 'Positive',
    text: 'DataPilot AI turns complex spreadsheets into clear, fast, and reliable insights!',
  },
  {
    label: 'Critical',
    text: 'The legacy export script was slow, buggy, and failed with a frustrating error.',
  },
  {
    label: 'Neutral',
    text: 'The CSV dataset contains 1,240 records across 14 structured schema columns.',
  },
];

const WORKFLOW_STAGES = [
  {
    id: 'input',
    title: 'DATA INPUT',
    detail: 'Ingest CSV, Excel, or API records',
    log: '[01/06] Loaded dataset schema • 1,240 rows × 14 columns detected.',
  },
  {
    id: 'profiling',
    title: 'DATA PROFILING',
    detail: 'Schema, nulls & distribution scan',
    log: '[02/06] Profiled numeric & categorical distributions • 2.4% missing values flagged.',
  },
  {
    id: 'cleaning',
    title: 'CLEANING',
    detail: 'Imputation & human-approved rules',
    log: '[03/06] Applied human-approved median imputation & whitespace normalization.',
  },
  {
    id: 'analysis',
    title: 'ANALYSIS',
    detail: 'Statistical & ML pattern discovery',
    log: '[04/06] Computed correlation matrix, anomalies, and segment variance.',
  },
  {
    id: 'visualization',
    title: 'VISUALIZATION',
    detail: 'Interactive charts & KPIs',
    log: '[05/06] Rendered dynamic distribution plots & executive KPI cards.',
  },
  {
    id: 'insights',
    title: 'INSIGHTS',
    detail: 'Executive decision summaries',
    log: '[06/06] Synthesized concise business recommendations & workbook export.',
  },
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
  const [chartMode, setChartMode] = useState('bar'); // 'bar' | 'trend'
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const [sampleText, setSampleText] = useState(SENTIMENT_PRESETS[0].text);
  const [sentimentResult, setSentimentResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const [activeStage, setActiveStage] = useState(0);
  const [simulating, setSimulating] = useState(false);

  const currentDataset = SAMPLE_DATASETS[datasetKey];

  useEffect(() => {
    if (!simulating) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => {
        if (prev >= WORKFLOW_STAGES.length - 1) {
          setSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [simulating]);

  const handleRunSimulation = () => {
    setActiveStage(0);
    setSimulating(true);
  };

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

  // Build SVG polyline points for Trend view
  const svgPoints = currentDataset.series
    .map((pt, i) => {
      const x = 24 + (i / (currentDataset.series.length - 1)) * 272;
      const y = 128 - (pt.value / 100) * 106;
      return { x, y, ...pt };
    });
  const linePath = svgPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${svgPoints[svgPoints.length - 1].x} 134 L ${svgPoints[0].x} 134 Z`;

  return (
    <section id="lab" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-20 max-w-7xl opacity-60" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="INTERACTIVE LAB"
          title="INSIDE MY DIGITAL LAB."
          subtitle="Interactive engineering demonstrations—clearly distinguishing sample demo visualizations from connected Flask backend inference."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* A. Data Visualization Playground */}
          <SectionReveal>
            <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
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

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(SAMPLE_DATASETS).map(([key, ds]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setDatasetKey(key)}
                        className={`rounded-xl px-3 py-1.5 font-mono-code text-[11px] transition-colors ${
                          datasetKey === key
                            ? 'bg-[#655BFF] text-white'
                            : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {ds.label.replace(' (Demo)', '')}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] p-1">
                    <button
                      type="button"
                      onClick={() => setChartMode('bar')}
                      aria-label="Bar chart view"
                      className={`rounded-lg p-1.5 transition-colors ${
                        chartMode === 'bar'
                          ? 'bg-[#00D9FF]/20 text-[#00D9FF]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <BarChart3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMode('trend')}
                      aria-label="Trend line view"
                      className={`rounded-lg p-1.5 transition-colors ${
                        chartMode === 'trend'
                          ? 'bg-[#00D9FF]/20 text-[#00D9FF]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <LineChart className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[#080B14]/75 p-5">
                  <div className="mb-4 flex items-center justify-between font-mono-code text-[11px] text-[#94A3B8]">
                    <span>{currentDataset.label}</span>
                    <span>
                      {hoveredPoint
                        ? `${hoveredPoint.label}: ${hoveredPoint.value} ${currentDataset.unit}`
                        : `Unit: ${currentDataset.unit}`}
                    </span>
                  </div>

                  {chartMode === 'bar' ? (
                    <div className="flex h-44 items-end gap-3 sm:gap-4">
                      {currentDataset.series.map((bar) => (
                        <div
                          key={bar.label}
                          onMouseEnter={() => setHoveredPoint(bar)}
                          onMouseLeave={() => setHoveredPoint(null)}
                          className="group flex flex-1 flex-col items-center gap-2 h-full justify-end cursor-pointer"
                        >
                          <span className="font-mono-code text-[10px] text-[#00D9FF] opacity-80 group-hover:opacity-100">
                            {bar.value}
                          </span>
                          <div
                            className="w-full rounded-t-xl bg-gradient-to-t from-[#655BFF] via-[#A78BFA] to-[#00D9FF] transition-all duration-500 group-hover:brightness-110"
                            style={{ height: `${bar.value}%` }}
                          />
                          <span className="font-mono-code text-[10px] text-[#94A3B8]">
                            {bar.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-44 w-full">
                      <svg viewBox="0 0 320 156" className="h-full w-full overflow-visible">
                        <defs>
                          <linearGradient id="labAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#655BFF" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path d={areaPath} fill="url(#labAreaGrad)" />
                        <path
                          d={linePath}
                          fill="none"
                          stroke="#00D9FF"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        {svgPoints.map((pt) => (
                          <g
                            key={pt.label}
                            onMouseEnter={() => setHoveredPoint(pt)}
                            onMouseLeave={() => setHoveredPoint(null)}
                            className="cursor-pointer"
                          >
                            <circle cx={pt.x} cy={pt.y} r="5" fill="#080B14" stroke="#00D9FF" strokeWidth="2.5" />
                            <text
                              x={pt.x}
                              y="150"
                              textAnchor="middle"
                              fill="#94A3B8"
                              fontSize="10"
                              fontFamily="monospace"
                            >
                              {pt.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-4 font-mono-code text-[11px] text-[var(--text-secondary)]">
                Sample synthetic metrics rendered for interactive UI demonstration only.
              </p>
            </SpotlightCard>
          </SectionReveal>

          {/* B. Sentiment Analysis Demo */}
          <SectionReveal delay={0.08}>
            <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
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

                {/* Preset prompt chips */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-code text-[10px] text-[var(--text-secondary)]">
                    Presets:
                  </span>
                  {SENTIMENT_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSampleText(preset.text)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-white/[0.02] px-2.5 py-1 font-mono-code text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[#00D9FF]/60 hover:text-[var(--text-primary)]"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleAnalyze} className="mt-3.5 space-y-4">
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
                    {analyzing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                    <span>{analyzing ? 'ANALYZING...' : 'ANALYZE SENTIMENT'}</span>
                  </button>
                </form>

                {sentimentResult && (
                  <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-lg font-bold text-[#00D9FF]">
                        Sentiment: {sentimentResult.label}
                      </span>
                      <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                        Polarity Score: {sentimentResult.compound}
                      </span>
                    </div>

                    {/* Polarity gauge bar (-1 to +1) */}
                    <div className="space-y-1">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-rose-400 via-[#A78BFA] to-[#00D9FF] transition-all duration-500"
                          style={{
                            width: `${Math.max(8, Math.min(100, ((sentimentResult.compound + 1) / 2) * 100))}%`,
                          }}
                        />
                      </div>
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
            </SpotlightCard>
          </SectionReveal>
        </div>

        {/* C. AI Workflow Visualization + Interactive Pipeline Runner */}
        <SectionReveal delay={0.12} className="mt-6">
          <SpotlightCard className="rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2 font-mono-code text-xs tracking-[0.16em] text-[#00D9FF]">
                <Cpu className="h-4 w-4" />
                <span>C. AI WORKFLOW VISUALIZATION</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRunSimulation}
                  disabled={simulating}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/20 disabled:opacity-60"
                >
                  <Play className="h-3 w-3" />
                  <span>{simulating ? 'RUNNING PIPELINE...' : 'RUN PIPELINE DEMO'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSimulating(false);
                    setActiveStage(0);
                  }}
                  aria-label="Reset pipeline"
                  className="rounded-xl border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isSelected = activeStage === idx;
                const isCompleted = idx < activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setSimulating(false);
                      setActiveStage(idx);
                    }}
                    className={`relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#00D9FF] bg-[#655BFF]/18 shadow-[0_10px_30px_-14px_rgba(0,217,255,0.5)]'
                        : isCompleted
                        ? 'border-emerald-400/35 bg-emerald-400/5'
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

            {/* Live Stage Telemetry Terminal */}
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[#080B14]/80 px-4 py-3 font-mono-code text-xs text-[#F8FAFC]">
              <Terminal className="h-4 w-4 shrink-0 text-[#00D9FF]" />
              <span className="text-[#94A3B8]">stage-log &gt;</span>
              <span className="text-[#00D9FF]">{WORKFLOW_STAGES[activeStage].log}</span>
              <Activity className="ml-auto hidden sm:block h-3.5 w-3.5 text-[#A78BFA]" />
            </div>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
}
