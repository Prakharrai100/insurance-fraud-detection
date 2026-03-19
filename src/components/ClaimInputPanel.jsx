import { useState } from 'react';
import { DollarSign, Clock, Hash, ChevronDown, Send, Loader2 } from 'lucide-react';

const SEVERITY_OPTIONS = ['Low', 'Medium', 'High'];
const CLAIM_TYPES = ['Accident', 'Theft', 'Fire'];

export default function ClaimInputPanel({ onAnalyze, isAnalyzing }) {
  const [form, setForm] = useState({
    claimAmount: '',
    policyDuration: '',
    pastClaims: '',
    incidentSeverity: 'Low',
    claimType: 'Accident',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze({
      claimAmount: Number(form.claimAmount) || 0,
      policyDuration: Number(form.policyDuration) || 0,
      pastClaims: Number(form.pastClaims) || 0,
      incidentSeverity: form.incidentSeverity,
      claimType: form.claimType,
    });
  };

  const inputBase =
    'w-full rounded-lg border border-white/[0.06] bg-white/[0.03] py-2.5 text-[13px] text-white placeholder-slate-600 outline-none transition-all focus:border-blue-500/40 focus:bg-white/[0.05] focus:ring-1 focus:ring-blue-500/20';

  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="mb-5">
        <h2 className="text-[15px] font-semibold text-white">Submit Claim for Analysis</h2>
        <p className="mt-0.5 text-[12px] text-slate-500">All fields required for risk assessment</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Claim Amount */}
        <div>
          <label className="mb-1 block text-[12px] font-medium text-slate-400">Claim Amount</label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600" />
            <input
              type="number"
              name="claimAmount"
              value={form.claimAmount}
              onChange={handleChange}
              placeholder="0.00"
              required
              min="0"
              className={`${inputBase} pl-9 pr-3`}
            />
          </div>
        </div>

        {/* Policy Duration */}
        <div>
          <label className="mb-1 block text-[12px] font-medium text-slate-400">Policy Duration (months)</label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600" />
            <input
              type="number"
              name="policyDuration"
              value={form.policyDuration}
              onChange={handleChange}
              placeholder="0"
              required
              min="1"
              className={`${inputBase} pl-9 pr-3`}
            />
          </div>
        </div>

        {/* Past Claims */}
        <div>
          <label className="mb-1 block text-[12px] font-medium text-slate-400">Number of Past Claims</label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600" />
            <input
              type="number"
              name="pastClaims"
              value={form.pastClaims}
              onChange={handleChange}
              placeholder="0"
              required
              min="0"
              className={`${inputBase} pl-9 pr-3`}
            />
          </div>
        </div>

        {/* Severity & Type */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[12px] font-medium text-slate-400">Incident Severity</label>
            <div className="relative">
              <select
                name="incidentSeverity"
                value={form.incidentSeverity}
                onChange={handleChange}
                className={`${inputBase} appearance-none px-3 pr-8`}
              >
                {SEVERITY_OPTIONS.map((s) => (
                  <option key={s} value={s} className="bg-[#111827]">{s}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-medium text-slate-400">Claim Type</label>
            <div className="relative">
              <select
                name="claimType"
                value={form.claimType}
                onChange={handleChange}
                className={`${inputBase} appearance-none px-3 pr-8`}
              >
                {CLAIM_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#111827]">{t}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isAnalyzing}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-[13px] font-medium text-white transition-all hover:bg-blue-500 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Analyzing claim…
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              Analyze Claim
            </>
          )}
        </button>
      </form>
    </div>
  );
}
