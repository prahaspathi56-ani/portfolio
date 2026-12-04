import { useState } from 'react';
import { Activity, BarChart2, Check, Database, FileSpreadsheet, Smile, Sparkles, TrendingUp } from 'lucide-react';

const DATAPILOT_VIEWS = {
  overview: {
    bars: [38, 62, 50, 84, 72, 95, 68],
    insight: 'Automated outlier detection & workbook export ready.',
    badge: '98.4% Clean',
  },
  cleaning: {
    bars: [22, 48, 76, 88, 92, 97, 99],
    insight: 'Human-approved imputation resolved missing schema cells.',
    badge: 'Human Verified',
  },
  insights: {
    bars: [54, 70, 66, 91, 87, 98, 94],
    insight: 'Executive KPI drivers & variance trends synthesized.',
    badge: 'Summary Ready',
  },
};

const SENTI_SAMPLES = [
  {
    id: 'pos',
    label: 'Positive',
    text: '"The analytical dashboard delivers clear, fast, and reliable insights."',
    sentiment: 'Positive',
    badgeClass: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    emotions: [
      { name: 'Trust', pct: 84, color: '#00D9FF' },
      { name: 'Joy', pct: 76, color: '#655BFF' },
      { name: 'Anticipation', pct: 60, color: '#A78BFA' },
    ],
  },
  {
    id: 'batch',
    label: 'CSV Batch',
    text: '"480 customer reviews processed across VADER, TextBlob & NRCLex."',
    sentiment: '72% Positive',
    badgeClass: 'border-[#00D9FF]/35 bg-[#00D9FF]/10 text-[#00D9FF]',
    emotions: [
      { name: 'Trust', pct: 78, color: '#00D9FF' },
      { name: 'Anticipation', pct: 68, color: '#A78BFA' },
      { name: 'Joy', pct: 64, color: '#655BFF' },
    ],
  },
  {
    id: 'crit',
    label: 'Critical',
    text: '"Data export timed out on uncleaned rows before preprocessing."',
    sentiment: 'Negative',
    badgeClass: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
    emotions: [
      { name: 'Sadness', pct: 62, color: '#A78BFA' },
      { name: 'Fear', pct: 48, color: '#655BFF' },
      { name: 'Trust', pct: 24, color: '#00D9FF' },
    ],
  },
];

export function ProjectVisualPreview({ type }) {
  const [dpTab, setDpTab] = useState('overview');
  const [sentiIdx, setSentiIdx] = useState(0);

  if (type === 'datapilot') {
    const view = DATAPILOT_VIEWS[dpTab];
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#655BFF]/30 bg-[#0B1020] p-4 sm:p-5 text-left shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#655BFF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]" />
            <span className="font-mono-code text-[11px] text-[#F8FAFC]">
              DataPilot AI // Analytical Workspace
            </span>
          </div>
          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            {['overview', 'cleaning', 'insights'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDpTab(tab)}
                className={`rounded-md px-2 py-0.5 font-mono-code text-[10px] uppercase transition-colors ${
                  dpTab === tab
                    ? 'bg-[#00D9FF]/20 text-[#00D9FF] border border-[#00D9FF]/40'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-[#94A3B8]">
              <Database className="h-3 w-3 text-[#00D9FF]" />
              <span>DATASET</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">Sales_Q4.xlsx</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-[#94A3B8]">
              <Activity className="h-3 w-3 text-[#A78BFA]" />
              <span>QUALITY</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-[#00D9FF]">{view.badge}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-[#94A3B8]">
              <FileSpreadsheet className="h-3 w-3 text-[#655BFF]" />
              <span>APPROVAL</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-emerald-400">Human Gate</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-1 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-[9px] sm:text-[10px] font-mono-code text-[#94A3B8]">
          {['Ingest', 'Profile', 'Clean', 'Stats', 'Insights'].map((step, i) => (
            <div key={step} className="flex items-center gap-1">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#655BFF]/25 text-[#00D9FF]">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span className="text-[#F8FAFC]">{step}</span>
              {i < 4 && <span className="text-white/25">→</span>}
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between text-[10px] font-mono-code text-[#94A3B8]">
              <span className="flex items-center gap-1">
                <BarChart2 className="h-3 w-3 text-[#00D9FF]" /> STATISTICAL DISTRIBUTION
              </span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {view.bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-[#655BFF] to-[#00D9FF]/80 transition-all duration-500"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#655BFF]/30 bg-[#655BFF]/10 p-3">
            <div className="flex items-center gap-1 text-[10px] font-mono-code text-[#A78BFA]">
              <Sparkles className="h-3 w-3" />
              <span>EXEC INSIGHT</span>
            </div>
            <p className="text-[11px] leading-snug text-[#F8FAFC]">{view.insight}</p>
            <div className="flex items-center gap-1 text-[10px] font-mono-code text-[#00D9FF]">
              <TrendingUp className="h-3 w-3" />
              <span>Interactive Preview</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const sample = SENTI_SAMPLES[sentiIdx];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#00D9FF]/30 bg-[#0B1020] p-4 sm:p-5 text-left shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A78BFA]" />
          <span className="font-mono-code text-[11px] text-[#F8FAFC]">
            Senti-AI // NLP &amp; Emotion Engine
          </span>
        </div>
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          {SENTI_SAMPLES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSentiIdx(idx)}
              className={`rounded-md px-2 py-0.5 font-mono-code text-[10px] transition-colors ${
                sentiIdx === idx
                  ? 'bg-[#A78BFA]/20 text-[#A78BFA] border border-[#A78BFA]/40'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-[#94A3B8]">
          <span>TEXT &amp; CSV INPUT STREAM</span>
          <span className="text-[#00D9FF]">NLP READY</span>
        </div>
        <p className="mt-1.5 font-mono-code text-[11px] text-[#F8FAFC] truncate">{sample.text}</p>
      </div>

      <div className="mt-3 grid grid-cols-12 gap-2.5">
        <div
          className={`col-span-5 flex flex-col justify-between rounded-xl border p-3 transition-colors ${sample.badgeClass}`}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono-code">
            <Smile className="h-3.5 w-3.5" />
            <span>SENTIMENT</span>
          </div>
          <p className="mt-2 font-display text-lg font-bold">{sample.sentiment}</p>
          <span className="font-mono-code text-[10px] text-[#94A3B8]">VADER + TextBlob</span>
        </div>

        <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-2">
          <span className="block font-mono-code text-[10px] text-[#94A3B8]">
            EMOTION SIGNALS (NRCLex)
          </span>
          {sample.emotions.map((emo) => (
            <div key={emo.name} className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono-code text-[#F8FAFC]">
                <span>{emo.name}</span>
                <span className="text-[#94A3B8]">{emo.pct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${emo.pct}%`, backgroundColor: emo.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 font-mono-code text-[10px] text-[#94A3B8]">
        <span>CSV Batch Processor</span>
        <span className="text-[#00D9FF]">Sentiment Insights Export</span>
      </div>
    </div>
  );
}
