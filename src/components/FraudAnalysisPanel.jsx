import { useEffect, useState } from 'react';
import { ShieldCheck, ShieldAlert, ShieldX, ShieldOff, Gauge } from 'lucide-react';

const RISK_CONFIG = {
  Low:      { icon: ShieldCheck, barColor: 'bg-emerald-500', textColor: 'text-emerald-400', badgeBg: 'bg-emerald-500/[0.08]', badgeBorder: 'border-emerald-500/20', badgeText: 'text-emerald-400' },
  Medium:   { icon: ShieldAlert, barColor: 'bg-amber-500',   textColor: 'text-amber-400',   badgeBg: 'bg-amber-500/[0.08]',   badgeBorder: 'border-amber-500/20',   badgeText: 'text-amber-400' },
  High:     { icon: ShieldX,     barColor: 'bg-orange-500',  textColor: 'text-orange-400',  badgeBg: 'bg-orange-500/[0.08]',  badgeBorder: 'border-orange-500/20',  badgeText: 'text-orange-400' },
  Critical: { icon: ShieldOff,   barColor: 'bg-red-500',     textColor: 'text-red-400',     badgeBg: 'bg-red-500/[0.08]',     badgeBorder: 'border-red-500/20',     badgeText: 'text-red-400' },
};

export default function FraudAnalysisPanel({ result }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!result) { setAnimatedScore(0); setVisible(false); return; }
    setVisible(true);
    let start = 0;
    const target = result.score;
    const step = Math.max(1, Math.ceil(target / 50));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setAnimatedScore(target);
        clearInterval(timer);
      } else {
        setAnimatedScore(start);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [result]);

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] p-8 min-h-[340px]">
        <Gauge className="h-8 w-8 text-slate-700 mb-3" />
        <p className="text-[13px] text-slate-500 text-center">
          Submit a claim to generate<br />risk assessment results
        </p>
      </div>
    );
  }

  const cfg = RISK_CONFIG[result.riskLevel];
  const Icon = cfg.icon;

  return (
    <div className={`rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[15px] font-semibold text-white">Risk Assessment</h2>
        <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${cfg.badgeBg} ${cfg.badgeBorder} ${cfg.badgeText}`}>
          <Icon className="h-3 w-3" />
          {result.riskLevel} Risk
        </span>
      </div>

      {/* Verdict */}
      <div className="mb-5 rounded-lg border border-white/[0.04] bg-white/[0.02] p-4">
        <p className={`text-[14px] font-semibold ${cfg.textColor}`}>{result.verdict}</p>
      </div>

      {/* Score bar */}
      <div className="mb-5">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-[12px] font-medium text-slate-400">Risk Score</span>
          <span className="text-[22px] font-bold tabular-nums text-white">{animatedScore}<span className="text-[13px] text-slate-500 font-normal"> / 100</span></span>
        </div>
        <div className="h-2 w-full rounded-full bg-white/[0.04] overflow-hidden">
          <div
            className={`h-full rounded-full ${cfg.barColor} transition-all duration-1000 ease-out`}
            style={{ width: `${animatedScore}%` }}
          />
        </div>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Confidence', value: `${result.confidence}%` },
          { label: 'Risk Factors', value: result.factors.length },
          { label: 'Model Version', value: 'v2.4.1' },
        ].map((m) => (
          <div key={m.label} className="rounded-lg border border-white/[0.04] bg-white/[0.02] p-3 text-center">
            <p className="text-[16px] font-semibold text-white">{m.value}</p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
