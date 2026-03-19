import { History } from 'lucide-react';

const RISK_BADGE = {
  Low:      'bg-emerald-500/[0.08] text-emerald-400 border-emerald-500/20',
  Medium:   'bg-amber-500/[0.08] text-amber-400 border-amber-500/20',
  High:     'bg-orange-500/[0.08] text-orange-400 border-orange-500/20',
  Critical: 'bg-red-500/[0.08] text-red-400 border-red-500/20',
};

export default function RecentClaimsTable({ claims }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-white">Recent Claims</h2>
          <p className="text-[12px] text-slate-500 mt-0.5">Latest assessments processed by the scoring engine</p>
        </div>
        <a href="#" className="text-[12px] font-medium text-blue-400 hover:text-blue-300 transition-colors">View all →</a>
      </div>

      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {['Claim ID', 'Policyholder', 'Amount', 'Type', 'Score', 'Risk', 'Date'].map((h) => (
                <th key={h} className="whitespace-nowrap pb-2.5 pr-4 text-[11px] font-medium uppercase tracking-wider text-slate-500 last:pr-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {claims.map((c) => (
              <tr
                key={c.id}
                className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02] group"
              >
                <td className="whitespace-nowrap py-2.5 pr-4 font-mono text-[12px] text-slate-400 group-hover:text-slate-300">{c.id}</td>
                <td className="whitespace-nowrap py-2.5 pr-4 text-white font-medium text-[13px]">{c.name}</td>
                <td className="whitespace-nowrap py-2.5 pr-4 text-slate-300 tabular-nums">${c.amt.toLocaleString()}</td>
                <td className="whitespace-nowrap py-2.5 pr-4 text-slate-500">{c.type}</td>
                <td className="whitespace-nowrap py-2.5 pr-4">
                  <span className="font-mono tabular-nums text-white">{c.score}</span>
                  <span className="text-slate-600 text-[11px]">/100</span>
                </td>
                <td className="whitespace-nowrap py-2.5 pr-4">
                  <span className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold ${RISK_BADGE[c.riskLevel]}`}>
                    {c.riskLevel}
                  </span>
                </td>
                <td className="whitespace-nowrap py-2.5 text-[12px] text-slate-500 last:pr-0">{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
