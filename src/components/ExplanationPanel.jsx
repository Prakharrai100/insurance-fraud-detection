import { AlertCircle, Download, ChevronRight } from 'lucide-react';

const SEV_STYLE = {
  medium:   { dot: 'bg-amber-400',  label: 'text-amber-400',  bg: 'border-amber-500/10' },
  high:     { dot: 'bg-orange-400', label: 'text-orange-400', bg: 'border-orange-500/10' },
  critical: { dot: 'bg-red-400',    label: 'text-red-400',    bg: 'border-red-500/10' },
};

export default function ExplanationPanel({ result }) {
  if (!result) {
    return (
      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 min-h-[340px] flex flex-col items-center justify-center">
        <AlertCircle className="h-8 w-8 text-slate-700 mb-3" />
        <p className="text-[13px] text-slate-500 text-center">
          Risk analysis details will<br />appear after claim submission
        </p>
      </div>
    );
  }

  const { factors, recommendation } = result;

  const sorted = [...factors].sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2 };
    return (order[a.severity] ?? 3) - (order[b.severity] ?? 3);
  });

  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[15px] font-semibold text-white">Analysis Details</h2>
        <span className="text-[11px] text-slate-500">{sorted.length} factor{sorted.length !== 1 ? 's' : ''} identified</span>
      </div>

      {/* Risk Factors */}
      <div className="space-y-2.5 mb-5">
        {sorted.map((f, i) => {
          const s = SEV_STYLE[f.severity] || SEV_STYLE.medium;
          return (
            <div
              key={i}
              className={`rounded-lg border ${s.bg} bg-white/[0.01] p-3 transition-all duration-300`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start gap-2.5">
                <span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${s.dot} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-white leading-snug">{f.title}</p>
                  <p className="mt-1 text-[12px] text-slate-400 leading-relaxed">{f.detail}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommendation */}
      <div className="rounded-lg border border-blue-500/10 bg-blue-500/[0.04] p-3.5 mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1.5">Recommended Action</p>
        <p className="text-[12px] text-slate-300 leading-relaxed">{recommendation}</p>
      </div>

      {/* Download Report */}
      <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] py-2.5 text-[12px] font-medium text-slate-300 transition-all hover:bg-white/[0.06] hover:text-white group">
        <Download className="h-3.5 w-3.5" />
        Download Risk Report
        <ChevronRight className="h-3 w-3 text-slate-600 group-hover:text-slate-400 transition-colors" />
      </button>
    </div>
  );
}
