import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  GitCompare, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  AlertTriangle, 
  Globe, 
  Layers, 
  ChevronRight, 
  BookOpen,
  ArrowRightLeft
} from 'lucide-react';
import { EarningInsight } from '../types';

interface EarningsComparisonTabProps {
  cachedInsights: EarningInsight[];
}

export default function EarningsComparisonTab({ cachedInsights }: EarningsComparisonTabProps) {
  const [leftId, setLeftId] = useState<string>('');
  const [rightId, setRightId] = useState<string>('');

  // Sync choice from cache
  useEffect(() => {
    if (cachedInsights.length > 0) {
      if (!leftId || !cachedInsights.find(c => `${c.ticker}-${c.period}` === leftId)) {
        const first = cachedInsights[0];
        setLeftId(`${first.ticker}-${first.period}`);
      }
      if (!rightId || !cachedInsights.find(c => `${c.ticker}-${c.period}` === rightId)) {
        const second = cachedInsights[1] || cachedInsights[0];
        setRightId(`${second.ticker}-${second.period}`);
      }
    }
  }, [cachedInsights, leftId, rightId]);

  if (cachedInsights.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-12 text-center max-w-2xl mx-auto space-y-4">
        <GitCompare className="h-10 w-10 text-hsbc-red mx-auto animate-pulse" />
        <h3 className="text-lg font-bold text-white">No Cached Reports Available</h3>
        <p className="text-xs text-slate-400 font-sans leading-relaxed">
          The Side-by-Side Comparison tool correlates reports cached in your terminal session history. Please navigate back to the <strong className="text-white">Earnings Analytics</strong> tab to parse stock metrics or submit custom reports to automatically populate active memory indices.
        </p>
      </div>
    );
  }

  // Get active selected insights
  const leftInsight = cachedInsights.find(c => `${c.ticker}-${c.period}` === leftId) || cachedInsights[0];
  const rightInsight = cachedInsights.find(c => `${c.ticker}-${c.period}` === rightId) || cachedInsights[1] || cachedInsights[0];

  return (
    <div className="space-y-6" id="earnings-comparison-dashboard">
      
      {/* Configuration Header controls */}
      <div className="rounded-xl border border-zinc-900 bg-black/60 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-hsbc-red" />
              Side-by-Side Earnings Correlator
            </h2>
            <p className="text-xs text-zinc-400 font-sans">
              Select two parsed reports from active terminal storage cache memory to review financial metrics and downside risks side-by-side.
            </p>
          </div>

          <div className="font-mono text-[10px] text-zinc-500 bg-zinc-950 border border-zinc-850 px-2.5 py-1.5 rounded self-start md:self-auto">
            CACHE STATUS: {cachedInsights.length} SECURED REPORTS ACTIVE
          </div>
        </div>

        {/* Picker Dropdowns Container */}
        <div className="grid gap-6 md:grid-cols-2 mt-6 pt-6 border-t border-zinc-900">
          
          {/* Left Picker */}
          <div className="space-y-1.5">
            <label htmlFor="compare-left-select" className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
              Primary entity (Left panel)
            </label>
            <select
              id="compare-left-select"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-zinc-200 outline-none focus:border-hsbc-red focus:ring-1 focus:ring-hsbc-red/20 font-mono"
              value={leftId}
              onChange={(e) => setLeftId(e.target.value)}
            >
              {cachedInsights.map((item, idx) => (
                <option key={`left-${item.ticker}-${item.period}-${idx}`} value={`${item.ticker}-${item.period}`}>
                  {item.companyName} ({item.ticker}) — {item.period}
                </option>
              ))}
            </select>
          </div>

          {/* Right Picker */}
          <div className="space-y-1.5">
            <label htmlFor="compare-right-select" className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
              Comparison entity (Right panel)
            </label>
            <select
              id="compare-right-select"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-zinc-200 outline-none focus:border-hsbc-red focus:ring-1 focus:ring-hsbc-red/20 font-mono"
              value={rightId}
              onChange={(e) => setRightId(e.target.value)}
            >
              {cachedInsights.map((item, idx) => (
                <option key={`right-${item.ticker}-${item.period}-${idx}`} value={`${item.ticker}-${item.period}`}>
                  {item.companyName} ({item.ticker}) — {item.period}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Comparison Grid Viewport */}
      {leftInsight && rightInsight && (
        <div className="grid gap-6 md:grid-cols-2">
          
          {/* ==================== LEFT ENTITY PANEL ==================== */}
          <div className="space-y-6" id="compare-entity-left border">
            <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 space-y-6">
              
              {/* Header block info */}
              <div className="pb-4 border-b border-zinc-800 flex justify-between items-start gap-2">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold uppercase text-hsbc-red tracking-wider bg-hsbc-red/10 border border-hsbc-red/20 px-1.5 py-0.5 rounded">
                    Primary
                  </span>
                  <h3 className="text-lg font-black text-white mt-1">
                    {leftInsight.companyName} <span className="text-zinc-500">({leftInsight.ticker})</span>
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-400">AUDIT PERIOD: {leftInsight.period}</p>
                </div>
              </div>

              {/* Executive Summary side-by-side */}
              <div className="space-y-1.5 text-xs">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Executive Narrative</h4>
                <p className="bg-zinc-950 border border-zinc-900 rounded p-3 text-zinc-300 italic leading-relaxed text-xs">
                  "{leftInsight.executiveSummary}"
                </p>
              </div>

              {/* GAAP Metrics Comparison */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">GAAP Highlights</h4>
                <div className="grid gap-3 sm:grid-cols-3">
                  {leftInsight.financialMetrics.slice(0, 3).map((met, idx) => (
                    <div key={`left-met-${idx}`} className="rounded bg-black border border-zinc-900 p-3 flex flex-col justify-between">
                      <p className="text-[10px] text-zinc-400 truncate" title={met.label}>{met.label}</p>
                      <p className="text-base font-mono font-black text-white py-1">{met.value}</p>
                      <div className="flex items-center">
                        {met.trend === 'up' && (
                          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1 rounded flex items-center font-bold">
                            <TrendingUp className="h-2.5 w-2.5 mr-0.5" /> {met.change || 'UP'}
                          </span>
                        )}
                        {met.trend === 'down' && (
                          <span className="text-[9px] font-mono text-rose-400 bg-rose-500/10 px-1 rounded flex items-center font-bold">
                            <TrendingDown className="h-2.5 w-2.5 mr-0.5" /> {met.change || 'DOWN'}
                          </span>
                        )}
                        {met.trend === 'neutral' && (
                          <span className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1 rounded flex items-center font-bold">
                            {met.change || 'FLAT'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Segment Table Comparison */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Segment Attribution</h4>
                <div className="overflow-hidden rounded border border-zinc-900 bg-black/60">
                  <table className="w-full border-collapse text-[11px] text-zinc-300">
                    <thead className="bg-zinc-950 text-zinc-400 uppercase font-mono text-[9px] tracking-wider border-b border-zinc-900">
                      <tr>
                        <th className="p-2 text-left">Segment</th>
                        <th className="p-2">Sales</th>
                        <th className="p-2 text-right">YoY</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 font-mono">
                      {leftInsight.segments && leftInsight.segments.length > 0 ? (
                        leftInsight.segments.map((seg, idx) => (
                          <tr key={`left-seg-${idx}`} className="hover:bg-zinc-900/30">
                            <td className="p-2 font-semibold text-white font-sans">{seg.name}</td>
                            <td className="p-2">{seg.revenue}</td>
                            <td className="p-2 text-right font-bold">
                              <span className={seg.growth.startsWith('-') ? 'text-rose-400' : 'text-emerald-400'}>
                                {seg.growth}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="p-3 text-center text-zinc-500 text-xs">No segment data recorded.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Highlights List */}
              <div className="space-y-2.5 rounded-lg border border-zinc-900 bg-black/60 p-4">
                <h4 className="text-[10px] font-mono uppercase text-hsbc-red tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Key Highlights & Strengths
                </h4>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {leftInsight.keyHighlights.slice(0, 3).map((hl, idx) => (
                    <li key={`left-hl-${idx}`} className="flex gap-1.5 items-start">
                      <ChevronRight className="h-3 w-3 text-hsbc-red mt-0.5 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks List */}
              <div className="space-y-2.5 rounded-lg border border-zinc-900 bg-black/60 p-4">
                <h4 className="text-[10px] font-mono uppercase text-amber-500 tracking-wider flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Financial & Market Risks
                </h4>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {leftInsight.keyRisks.slice(0, 3).map((rk, idx) => (
                    <li key={`left-rk-${idx}`} className="flex gap-1.5 items-start">
                      <span className="text-rose-500 mt-0.5 font-bold text-[10px] select-none shrink-0">■</span>
                      <span>{rk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outlook */}
              <div className="space-y-1 text-xs">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Future Guidance</h4>
                <p className="bg-zinc-950 border border-zinc-900 rounded p-3 text-zinc-300 leading-relaxed">
                  {leftInsight.outlook}
                </p>
              </div>

              {/* Analyst takeaway summary */}
              <div className="p-4 rounded-lg bg-hsbc-red/5 border border-hsbc-red/10 space-y-1">
                <h4 className="text-[10px] font-mono uppercase text-hsbc-red tracking-wider font-bold">HSBC Strategic Recommendation</h4>
                <p className="text-xs text-white leading-relaxed font-medium">
                  {leftInsight.analystTakeaway}
                </p>
              </div>

            </div>
          </div>


          {/* ==================== RIGHT ENTITY PANEL ==================== */}
          <div className="space-y-6" id="compare-entity-right">
            <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 space-y-6">
              
              {/* Header block info */}
              <div className="pb-4 border-b border-zinc-800 flex justify-between items-start gap-2">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold uppercase text-zinc-400 tracking-wider bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 rounded">
                    Comparison
                  </span>
                  <h3 className="text-lg font-black text-white mt-1">
                    {rightInsight.companyName} <span className="text-zinc-500">({rightInsight.ticker})</span>
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-400">AUDIT PERIOD: {rightInsight.period}</p>
                </div>
              </div>

              {/* Executive Summary side-by-side */}
              <div className="space-y-1.5 text-xs">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Executive Narrative</h4>
                <p className="bg-zinc-950 border border-zinc-900 rounded p-3 text-zinc-300 italic leading-relaxed text-xs">
                  "{rightInsight.executiveSummary}"
                </p>
              </div>

              {/* GAAP Metrics Comparison */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">GAAP Highlights</h4>
                <div className="grid gap-3 sm:grid-cols-3">
                  {rightInsight.financialMetrics.slice(0, 3).map((met, idx) => (
                    <div key={`right-met-${idx}`} className="rounded bg-black border border-zinc-900 p-3 flex flex-col justify-between">
                      <p className="text-[10px] text-zinc-400 truncate" title={met.label}>{met.label}</p>
                      <p className="text-base font-mono font-black text-white py-1">{met.value}</p>
                      <div className="flex items-center">
                        {met.trend === 'up' && (
                          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1 rounded flex items-center font-bold">
                            <TrendingUp className="h-2.5 w-2.5 mr-0.5" /> {met.change || 'UP'}
                          </span>
                        )}
                        {met.trend === 'down' && (
                          <span className="text-[9px] font-mono text-rose-400 bg-rose-500/10 px-1 rounded flex items-center font-bold">
                            <TrendingDown className="h-2.5 w-2.5 mr-0.5" /> {met.change || 'DOWN'}
                          </span>
                        )}
                        {met.trend === 'neutral' && (
                          <span className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1 rounded flex items-center font-bold">
                            {met.change || 'FLAT'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Segment Table Comparison */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Segment Attribution</h4>
                <div className="overflow-hidden rounded border border-zinc-900 bg-black/60">
                  <table className="w-full border-collapse text-[11px] text-zinc-300">
                    <thead className="bg-zinc-950 text-zinc-400 uppercase font-mono text-[9px] tracking-wider border-b border-zinc-900">
                      <tr>
                        <th className="p-2 text-left">Segment</th>
                        <th className="p-2">Sales</th>
                        <th className="p-2 text-right">YoY</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 font-mono">
                      {rightInsight.segments && rightInsight.segments.length > 0 ? (
                        rightInsight.segments.map((seg, idx) => (
                          <tr key={`right-seg-${idx}`} className="hover:bg-zinc-900/30">
                            <td className="p-2 font-semibold text-white font-sans">{seg.name}</td>
                            <td className="p-2">{seg.revenue}</td>
                            <td className="p-2 text-right font-bold">
                              <span className={seg.growth.startsWith('-') ? 'text-rose-400' : 'text-emerald-400'}>
                                {seg.growth}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="p-3 text-center text-zinc-500 text-xs">No segment data recorded.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Highlights List */}
              <div className="space-y-2.5 rounded-lg border border-zinc-900 bg-black/60 p-4">
                <h4 className="text-[10px] font-mono uppercase text-hsbc-red tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Key Highlights & Strengths
                </h4>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {rightInsight.keyHighlights.slice(0, 3).map((hl, idx) => (
                    <li key={`right-hl-${idx}`} className="flex gap-1.5 items-start">
                      <ChevronRight className="h-3 w-3 text-hsbc-red mt-0.5 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks List */}
              <div className="space-y-2.5 rounded-lg border border-zinc-900 bg-black/60 p-4">
                <h4 className="text-[10px] font-mono uppercase text-amber-500 tracking-wider flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Financial & Market Risks
                </h4>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {rightInsight.keyRisks.slice(0, 3).map((rk, idx) => (
                    <li key={`right-rk-${idx}`} className="flex gap-1.5 items-start">
                      <span className="text-rose-500 mt-0.5 font-bold text-[10px] select-none shrink-0">■</span>
                      <span>{rk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outlook */}
              <div className="space-y-1 text-xs">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Future Guidance</h4>
                <p className="bg-zinc-950 border border-zinc-900 rounded p-3 text-zinc-300 leading-relaxed font-sans">
                  {rightInsight.outlook}
                </p>
              </div>

              {/* Analyst takeaway summary */}
              <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-1">
                <h4 className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-bold">HSBC Strategic Recommendation</h4>
                <p className="text-xs text-white leading-relaxed font-medium">
                  {rightInsight.analystTakeaway}
                </p>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* General summary comparison matrix disclaimer */}
      <div className="rounded-lg border border-zinc-900 bg-black/40 p-4 text-[11px] text-zinc-500 font-sans leading-relaxed text-center">
        Disclaimer: This companion summary represents dynamic comparative data derived from institutional intelligence feeds parsed through structural models. All comparative evaluations are strictly proprietary to HSBC Global Research Dept. and structured for institutional review.
      </div>

    </div>
  );
}
