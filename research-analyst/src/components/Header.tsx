import { Database, Server, RefreshCw } from 'lucide-react';

export function HSBCLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="HSBC Logo">
      {/* Red Hexagon Base */}
      <polygon points="50,10 90,33 90,67 50,90 10,67 10,33" fill="#db0011" />
      {/* Left White Triangle cutting in */}
      <polygon points="50,50 10,33 10,67" fill="#ffffff" />
      {/* Right White Triangle cutting in */}
      <polygon points="50,50 90,33 90,67" fill="#ffffff" />
    </svg>
  );
}

interface HeaderProps {
  isApiConfigured: boolean;
  onRefreshApi?: () => void;
}

export default function Header({ isApiConfigured, onRefreshApi }: HeaderProps) {
  return (
    <header className="border-b border-zinc-800 bg-black px-6 py-4" id="app-header">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
        {/* Branding & Logo */}
        <div className="flex items-center gap-4">
          <HSBCLogo className="h-10 w-10 shrink-0" />
          <div className="border-l border-zinc-800 pl-4">
            <h1 className="font-sans text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
              HSBC <span className="text-hsbc-red font-mono text-xs font-bold tracking-widest bg-hsbc-red/10 border border-hsbc-red/20 px-2 py-0.5 rounded">GLOBAL RESEARCH</span>
            </h1>
            <p className="text-xs text-zinc-400 font-sans tracking-wide">Institutional Equity Research & Corporate Earnings Intelligence</p>
          </div>
        </div>

        {/* System Credentials & Feed Info */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          {/* Feed Date/Timestamp */}
          <div className="rounded border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-zinc-400 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-hsbc-red animate-pulse"></span>
            <span>SYSTEM DATE: 2026-06-13</span>
          </div>

          <div className="rounded border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-zinc-400 flex items-center gap-2">
            <Database className="h-3.5 w-3.5 text-hsbc-red" />
            <span>MODEL: gemini-3.5-flash</span>
          </div>

          {/* Secure Environment State indicator */}
          <div className={`rounded border px-3 py-1.5 flex items-center gap-2 ${
            isApiConfigured 
              ? 'border-hsbc-red/20 bg-hsbc-red/10 text-white font-medium' 
              : 'border-amber-500/20 bg-amber-505/5 text-amber-400'
          }`}>
            <Server className={`h-3.5 w-3.5 ${isApiConfigured ? 'text-hsbc-red' : ''}`} />
            <span>{isApiConfigured ? 'HSBC SECURE SERVER' : 'ENVIRONMENT OFFLINE'}</span>
            {onRefreshApi && (
              <button 
                onClick={onRefreshApi} 
                className="hover:text-hsbc-red transition-colors ml-1 p-0.5" 
                title="Refresh system state"
              >
                <RefreshCw className="h-3 w-3 animate-spin-slow" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
