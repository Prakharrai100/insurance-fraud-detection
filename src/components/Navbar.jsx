import { Shield, Menu, X, Bell } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#0b1120]/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3.5">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-white tracking-[-0.01em]">
              ClaimShield
            </span>
            <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-slate-400 tracking-wide uppercase">
              ML
            </span>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {['Overview', 'Claims', 'Analytics', 'Models', 'Settings'].map((item, i) => (
            <a
              key={item}
              href="#"
              className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                i === 0
                  ? 'bg-white/[0.06] text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11px] font-medium text-emerald-400">Engine Online</span>
          </div>
          <button className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white">
            <Bell className="h-4 w-4" />
          </button>
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 ring-1 ring-white/10 flex items-center justify-center text-[11px] font-semibold text-white">
            PK
          </div>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden text-slate-400 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#0b1120]/95 px-6 py-3 md:hidden flex flex-col gap-1">
          {['Overview', 'Claims', 'Analytics', 'Models', 'Settings'].map((item) => (
            <a key={item} href="#" className="rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.04]">{item}</a>
          ))}
          <div className="flex items-center gap-1.5 mt-2 px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-medium text-emerald-400">Engine Online</span>
          </div>
        </div>
      )}
    </nav>
  );
}
