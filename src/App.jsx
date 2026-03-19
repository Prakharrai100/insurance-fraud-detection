import { useState, useMemo, useCallback } from 'react';
import Navbar from './components/Navbar';
import StatsBar from './components/StatsBar';
import ClaimInputPanel from './components/ClaimInputPanel';
import FraudAnalysisPanel from './components/FraudAnalysisPanel';
import ExplanationPanel from './components/ExplanationPanel';
import RecentClaimsTable from './components/RecentClaimsTable';
import RiskChart from './components/RiskChart';
import { calculateFraudScore, generateMockClaims } from './fraudEngine';

export default function App() {
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const mockClaims = useMemo(() => generateMockClaims(), []);

  const handleAnalyze = useCallback(async (claim) => {
    setIsAnalyzing(true);
    setResult(null);
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 1200));
    const res = calculateFraudScore(claim);
    setResult(res);
    setIsAnalyzing(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#080c16] text-white antialiased">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-60 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/[0.03] blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-indigo-600/[0.03] blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1400px] px-6 pt-24 pb-12">
        {/* Header */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-[22px] font-semibold tracking-tight text-white">
              Claims Dashboard
            </h2>
            <p className="mt-0.5 text-[13px] text-slate-500">
              Real-time fraud detection and risk assessment overview
            </p>
          </div>
          <p className="text-[11px] text-slate-600 hidden sm:block">
            Last updated: {new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>

        {/* KPI Stats */}
        <StatsBar />

        {/* Main 3-column grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Input */}
          <div className="lg:col-span-3">
            <ClaimInputPanel onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          </div>

          {/* Center: Results */}
          <div className="lg:col-span-4">
            <div className="space-y-4">
              <FraudAnalysisPanel result={result} />
              <RiskChart result={result} />
            </div>
          </div>

          {/* Right: Explanation */}
          <div className="lg:col-span-5">
            <ExplanationPanel result={result} />
          </div>
        </div>

        {/* Recent Claims */}
        <div className="mt-6">
          <RecentClaimsTable claims={mockClaims} />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.04] py-4 text-center text-[11px] text-slate-600">
        © 2026 ClaimShield ML · Insurance Fraud Detection Platform · All rights reserved
      </footer>
    </div>
  );
}
