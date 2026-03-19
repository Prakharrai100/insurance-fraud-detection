import { FileSearch, AlertTriangle, Target, Cpu } from 'lucide-react';

const STATS = [
  { label: 'Total Claims Processed', value: '12,847', change: '+342 this week', icon: FileSearch, accent: 'text-blue-400', accentBg: 'bg-blue-500/[0.08]', border: 'border-blue-500/10' },
  { label: 'Fraud Cases Detected',   value: '1,293',  change: '10.1% detection rate', icon: AlertTriangle, accent: 'text-rose-400', accentBg: 'bg-rose-500/[0.08]', border: 'border-rose-500/10' },
  { label: 'Model Accuracy',         value: '97.3%',  change: 'F1 score: 0.964', icon: Target, accent: 'text-emerald-400', accentBg: 'bg-emerald-500/[0.08]', border: 'border-emerald-500/10' },
  { label: 'Active Models',          value: '4',      change: 'Last retrained 2d ago', icon: Cpu, accent: 'text-violet-400', accentBg: 'bg-violet-500/[0.08]', border: 'border-violet-500/10' },
];

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {STATS.map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className={`group rounded-xl border ${s.border} bg-white/[0.02] p-4 transition-all duration-200 hover:bg-white/[0.04]`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">{s.label}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-white">{s.value}</p>
              </div>
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.accentBg}`}>
                <Icon className={`h-4 w-4 ${s.accent}`} />
              </div>
            </div>
            <p className="mt-2 text-[11px] text-slate-500">{s.change}</p>
          </div>
        );
      })}
    </div>
  );
}
