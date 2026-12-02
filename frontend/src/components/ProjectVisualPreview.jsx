import { Activity, BarChart2, Check, Database, FileSpreadsheet, Smile, Sparkles, TrendingUp } from 'lucide-react';

export function ProjectVisualPreview({ type }) {
  if (type === 'datapilot') {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#655BFF]/30 bg-[#0B1020] p-4 sm:p-5 text-left shadow-inner">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#655BFF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]" />
            <span className="font-mono-code text-[11px] text-[#F8FAFC]">
              DataPilot AI // Analytical Workspace
            </span>
          </div>
          <span className="rounded-md bg-[#00D9FF]/15 px-2 py-0.5 font-mono-code text-[10px] text-[#00D9FF]">
            AGENTIC PIPELINE
          </span>
        </div>

        {/* Dataset overview & quality metrics */}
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
            <p className="mt-1 font-display text-sm font-semibold text-[#00D9FF]">98.4% Clean</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-[#94A3B8]">
              <FileSpreadsheet className="h-3 w-3 text-[#655BFF]" />
              <span>APPROVAL</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-emerald-400">Human Verified</p>
          </div>
        </div>

        {/* Workflow steps */}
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

        {/* Chart & Insight Cards */}
        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between text-[10px] font-mono-code text-[#94A3B8]">
              <span className="flex items-center gap-1">
                <BarChart2 className="h-3 w-3 text-[#00D9FF]" /> STATISTICAL DISTRIBUTION
              </span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[38, 62, 50, 84, 72, 95, 68].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#655BFF] to-[#00D9FF]/80" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#655BFF]/30 bg-[#655BFF]/10 p-3">
            <div className="flex items-center gap-1 text-[10px] font-mono-code text-[#A78BFA]">
              <Sparkles className="h-3 w-3" />
              <span>EXEC INSIGHT</span>
            </div>
            <p className="text-[11px] leading-snug text-[#F8FAFC]">
              Automated outlier detection &amp; workbook export ready.
            </p>
            <div className="flex items-center gap-1 text-[10px] font-mono-code text-[#00D9FF]">
              <TrendingUp className="h-3 w-3" />
              <span>Summary Generated</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#00D9FF]/30 bg-[#0B1020] p-4 sm:p-5 text-left shadow-inner">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A78BFA]" />
          <span className="font-mono-code text-[11px] text-[#F8FAFC]">
            Senti-AI // NLP &amp; Emotion Engine
          </span>
        </div>
        <span className="rounded-md bg-[#A78BFA]/15 px-2 py-0.5 font-mono-code text-[10px] text-[#A78BFA]">
          FLASK + VADER + NRCLEX
        </span>
      </div>

      {/* Input text sample */}
      <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-[#94A3B8]">
          <span>TEXT &amp; CSV INPUT STREAM</span>
          <span className="text-[#00D9FF]">NLP READY</span>
        </div>
        <p className="mt-1.5 font-mono-code text-[11px] text-[#F8FAFC] truncate">
          &quot;The analytical dashboard delivers clear, fast, and reliable insights.&quot;
        </p>
      </div>

      {/* Sentiment Classification + Emotions */}
      <div className="mt-3 grid grid-cols-12 gap-2.5">
        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-emerald-300">
            <Smile className="h-3.5 w-3.5" />
            <span>SENTIMENT</span>
          </div>
          <p className="mt-2 font-display text-lg font-bold text-emerald-300">Positive</p>
          <span className="font-mono-code text-[10px] text-[#94A3B8]">VADER + TextBlob</span>
        </div>

        <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-2">
          <span className="block font-mono-code text-[10px] text-[#94A3B8]">
            EMOTION SIGNALS (NRCLex)
          </span>
          {[
            { name: 'Trust', pct: 82, color: '#00D9FF' },
            { name: 'Joy', pct: 74, color: '#655BFF' },
            { name: 'Anticipation', pct: 58, color: '#A78BFA' },
          ].map((emo) => (
            <div key={emo.name} className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono-code text-[#F8FAFC]">
                <span>{emo.name}</span>
                <span className="text-[#94A3B8]">{emo.pct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${emo.pct}%`, backgroundColor: emo.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSV batch strip */}
      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 font-mono-code text-[10px] text-[#94A3B8]">
        <span>CSV Batch Processor</span>
        <span className="text-[#00D9FF]">Sentiment Insights Export</span>
      </div>
    </div>
  );
}
