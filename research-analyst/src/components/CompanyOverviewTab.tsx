import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Search, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign, 
  ShieldCheck, 
  Activity, 
  HelpCircle,
  Award,
  BookOpen,
  ArrowRight,
  MapPin,
  FileCheck
} from 'lucide-react';
import { CompanyOverview } from '../types';
import { POPULAR_COMPANIES } from '../data/earningsData';

interface CompanyOverviewTabProps {
  currentOverview: CompanyOverview | null;
  onOverviewLoaded: (overview: CompanyOverview | null) => void;
}

export default function CompanyOverviewTab({ currentOverview, onOverviewLoaded }: CompanyOverviewTabProps) {
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(POPULAR_COMPANIES[0].id);
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  // Custom targets
  const [customCompanyName, setCustomCompanyName] = useState<string>('');
  const [customTicker, setCustomTicker] = useState<string>('');
  const [customIndustry, setCustomIndustry] = useState<string>('');
  const [customDescription, setCustomDescription] = useState<string>('');

  // Loaded overview reports
  const [overview, setOverview] = useState<CompanyOverview | null>(currentOverview);

  useEffect(() => {
    setOverview(currentOverview);
  }, [currentOverview]);

  const updateOverview = (newOverview: CompanyOverview | null) => {
    setOverview(newOverview);
    onOverviewLoaded(newOverview);
  };
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [errorString, setErrorString] = useState<string | null>(null);

  // Simulation loading steps
  const stepMessages = [
    "Spinning up deep research node...",
    "Querying global equity listings and market cap aggregates...",
    "Grounding company metrics with fresh consensus estimates...",
    "Building core SWOT quadrant blocks...",
    "Structuring long-term investment thesis..."
  ];

  const handleSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === 'custom') {
      setIsCustomMode(true);
    } else {
      setIsCustomMode(false);
      setSelectedCompanyId(val);
    }
  };

  const executeOverviewGeneration = async () => {
    setLoading(true);
    setErrorString(null);
    updateOverview(null);
    setLoadingStep(0);

    const timer = setInterval(() => {
      setLoadingStep((prev) => (prev < stepMessages.length - 1 ? prev + 1 : prev));
    }, 1100);

    try {
      let payload = {
        companyName: '',
        ticker: '',
        industry: '',
        description: ''
      };

      if (isCustomMode) {
        if (!customCompanyName) {
          throw new Error('Please enter at least a Company Name.');
        }
        payload = {
          companyName: customCompanyName,
          ticker: customTicker || 'CUST',
          industry: customIndustry || 'General Corporate',
          description: customDescription || 'Standard requested equity target overview.'
        };
      } else {
        const found = POPULAR_COMPANIES.find(c => c.id === selectedCompanyId);
        if (!found) throw new Error('Company not recognized.');
        payload = {
          companyName: found.name,
          ticker: found.ticker,
          industry: found.industry,
          description: found.description
        };
      }

      const response = await fetch('/api/company-overview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `HTTP error ${response.status}: Failed to generate overview.`);
      }

      const result = await response.json();
      updateOverview(result);
    } catch (err: any) {
      console.error(err);
      setErrorString(err.message || 'Connecting to model servers failed.');
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  };

  // Set the colors of dynamic rating badges
  const getRatingBadgeClass = (rating: string = 'Hold') => {
    const norm = rating.toLowerCase();
    if (norm.includes('buy') || norm.includes('overweight')) {
      return 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400';
    } else if (norm.includes('sell') || norm.includes('underweight')) {
      return 'bg-rose-500/15 border-rose-500/30 text-rose-400';
    } else {
      return 'bg-amber-500/15 border-amber-500/30 text-amber-400';
    }
  };

  return (
    <div className="space-y-8" id="research-overview-tab">
      {/* Target config board */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-md">
        <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-hsbc-red" />
          Select Business Entity For Deep Research Overview
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          Query our Wall-Street grounded model core to construct a multi-dimensional corporate overview profile in seconds. Evaluate core moats, SWOT structures, and financial ratings.
        </p>

        <div className="grid gap-6 md:grid-cols-12 items-end">
          {/* Target List */}
          <div className="md:col-span-5 space-y-2">
            <label htmlFor="overview-dropdown" className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Select Corporate Entity
            </label>
            <select
              id="overview-dropdown"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-slate-200 transition-all outline-none focus:border-hsbc-red focus:ring-1 focus:ring-hsbc-red/20"
              value={isCustomMode ? 'custom' : selectedCompanyId}
              onChange={handleSelectionChange}
            >
              <optgroup label="PRELOADED SYSTEM PORTFOLIO">
                {POPULAR_COMPANIES.map((co) => (
                  <option key={co.id} value={co.id}>
                    {co.name} ({co.ticker}) — {co.ticker} Profile
                  </option>
                ))}
              </optgroup>
              <optgroup label="CUSTOM ENTITY DISCOVERY">
                <option value="custom">🔍 Profile New Custom Company...</option>
              </optgroup>
            </select>
          </div>

          {/* Trigger button */}
          <div className="md:col-span-7 flex flex-wrap gap-4 items-center">
            <button
              id="generate-overview-btn"
              onClick={executeOverviewGeneration}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-hsbc-red hover:bg-red-700 disabled:bg-slate-800 disabled:text-slate-500 px-6 py-3 font-bold text-white tracking-wide transition-all cursor-pointer shadow-lg shadow-hsbc-red/10"
            >
              {loading ? (
                <>
                  <Clock className="h-5 w-5 animate-spin" />
                  Generating Research...
                </>
              ) : (
                <>
                  <Search className="h-5 w-5" />
                  Retrieve Corporate Overview
                </>
              )}
            </button>
            <div className="text-xs text-slate-400 font-mono">
              {!isCustomMode ? 'Sourced: Continuous equity tracking active' : 'Dynamic: Real-time query compilation'}
            </div>
          </div>
        </div>

        {/* Custom Target Form block */}
        <AnimatePresence>
          {isCustomMode && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-6 pt-6 border-t border-slate-800 space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-1.5">
                  <label htmlFor="custom-overview-name" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Company Name</label>
                  <input
                    id="custom-overview-name"
                    type="text"
                    required
                    placeholder="e.g. Netflix, Inc."
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-slate-200 outline-none focus:border-hsbc-red"
                    value={customCompanyName}
                    onChange={(e) => setCustomCompanyName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="custom-overview-ticker" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Ticker Symbol</label>
                  <input
                    id="custom-overview-ticker"
                    type="text"
                    placeholder="e.g. NFLX"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-slate-200 outline-none focus:border-hsbc-red"
                    value={customTicker}
                    onChange={(e) => setCustomTicker(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="custom-overview-industry" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Sector / Industry</label>
                  <input
                    id="custom-overview-industry"
                    type="text"
                    placeholder="e.g. Entertainment / Streaming"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-slate-200 outline-none focus:border-hsbc-red"
                    value={customIndustry}
                    onChange={(e) => setCustomIndustry(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="custom-overview-desc" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Operational Description / Context</label>
                <textarea
                  id="custom-overview-desc"
                  rows={3}
                  placeholder="Insert any known descriptors, core products, or market behaviors to guide the system..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-slate-300 outline-none focus:border-hsbc-red"
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Loading Block */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900/30 p-12 text-center"
          >
            <div className="relative mb-6">
              <div className="h-16 w-16 rounded-full border-4 border-slate-805"></div>
              <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 border-t-hsbc-red border-r-hsbc-red/30 animate-spin"></div>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-1 font-sans">Synthesizing Corporate Profile</h3>
            <p className="text-xs font-mono text-slate-400 h-6 max-w-sm mx-auto">{stepMessages[loadingStep]}</p>

            <div className="w-64 bg-slate-850 h-1.5 rounded-full mt-4 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-hsbc-red to-red-500 h-full transition-all duration-500" 
                style={{ width: `${((loadingStep + 1) / stepMessages.length) * 100}%` }}
              ></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Output block */}
      {errorString && (
        <div id="overview-error" className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5 text-amber-300 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-white">System Haltered</h4>
            <p className="text-sm mt-1">{errorString}</p>
            <p className="text-xs text-slate-400 mt-2">Verify that your GEMINI_API_KEY environment variable is configured securely inside platform settings.</p>
          </div>
        </div>
      )}

      {/* Corporate Overview Render Dashboard */}
      {overview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid gap-8 lg:grid-cols-12 items-start"
          id="overview-report-dashboard"
        >
          {/* LEFT 8 COLUMNS: Profile Header, SWOT Quad, Moat & Thesis */}
          <div className="lg:col-span-8 space-y-6">
            {/* Business Card Info */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 space-y-6">
              {/* Profile meta */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800/60">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-500/15 border border-blue-500/30 text-blue-400 uppercase tracking-widest font-bold">
                      Institutional Research Card
                    </span>
                    <span className="text-slate-500 text-xs font-mono">• {overview.sector}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">
                    {overview.companyName} <span className="font-mono font-medium text-slate-400">({overview.ticker})</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Industry Classification: {overview.industry}</p>
                </div>

                {/* Recommendations Callouts */}
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl border px-4 py-2 text-center shrink-0 ${getRatingBadgeClass(overview.rating)}`}>
                    <p className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Analysts consensus</p>
                    <p className="text-base font-black font-mono tracking-tight">{overview.rating}</p>
                  </div>
                  <div className="rounded-xl border border-slate-850 bg-slate-950 px-4 py-2 text-center shrink-0">
                    <p className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Target Price</p>
                    <p className="text-base font-black font-mono text-emerald-400 tracking-tight">{overview.targetPrice}</p>
                  </div>
                </div>
              </div>

              {/* Core Business Synopsis */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" /> Core Operational Profile Summary
                </h4>
                <p className="text-sm leading-relaxed text-slate-200">
                  {overview.businessSummary}
                </p>
              </div>

              {/* SWAT Quadrant Bento Grid layout (Important) */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <Activity className="h-4 w-4" /> SWOT Analysis Matrix
                </h4>
                
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Strengths */}
                  <div className="rounded-xl border border-hsbc-red/15 bg-hsbc-red/5 p-4 space-y-2 hover:border-hsbc-red/25 transition-all">
                    <div className="flex items-center gap-2 text-hsbc-red">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-hsbc-red/10 text-xs font-bold font-mono">S</span>
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider">Strengths</h5>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300 pl-1 list-none">
                      {overview.swot.strengths.map((str, idx) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <span className="text-hsbc-red shrink-0 select-none">•</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="rounded-xl border border-amber-500/10 bg-amber-500/5 p-4 space-y-2 hover:border-amber-500/20 transition-all">
                    <div className="flex items-center gap-2 text-amber-400">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/10 text-xs font-bold font-mono">W</span>
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider">Weaknesses</h5>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300 pl-1 list-none">
                      {overview.swot.weaknesses.map((wk, idx) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <span className="text-amber-500 shrink-0 select-none">•</span>
                          <span>{wk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Opportunities */}
                  <div className="rounded-xl border border-blue-500/10 bg-blue-500/5 p-4 space-y-2 hover:border-blue-500/20 transition-all">
                    <div className="flex items-center gap-2 text-blue-400">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/10 text-xs font-bold font-mono">O</span>
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider">Opportunities</h5>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300 pl-1 list-none">
                      {overview.swot.opportunities.map((op, idx) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <span className="text-blue-500 shrink-0 select-none">•</span>
                          <span>{op}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Threats */}
                  <div className="rounded-xl border border-rose-500/10 bg-rose-500/5 p-4 space-y-2 hover:border-rose-500/20 transition-all">
                    <div className="flex items-center gap-2 text-rose-400">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/10 text-xs font-bold font-mono">T</span>
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider">Threats</h5>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300 pl-1 list-none">
                      {overview.swot.threats.map((thr, idx) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <span className="text-rose-500 shrink-0 select-none">•</span>
                          <span>{thr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Competitive Moat Explanation */}
              <div className="space-y-2 p-5 rounded-xl border border-slate-850 bg-slate-950">
                <h4 className="text-xs font-mono uppercase text-hsbc-red tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" /> Strategic Core Advantage & Moats
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {overview.competitiveAdvantage}
                </p>
              </div>

              {/* Structured analyst thesis */}
              <div className="space-y-3 rounded-xl border border-slate-850 bg-slate-950 p-5">
                <h4 className="text-xs font-mono uppercase text-purple-400 tracking-wider flex items-center gap-1.5">
                  <Award className="h-4 w-4" /> Multi-Year Investment Thesis
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {overview.investmentThesis}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: Side stats Panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Side stats card */}
            <div className="rounded-xl border border-slate-850 bg-slate-900/50 p-5 space-y-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-3">
                Research Audit Summary
              </h4>

              {/* Market Cap Block */}
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase text-slate-500">Estimative Enterprise worth</p>
                <p className="text-2xl font-mono font-black text-white flex items-center gap-1">
                  <DollarSign className="h-5 w-5 text-hsbc-red shrink-0" />
                  {overview.marketCap}
                </p>
              </div>

              {/* Key products list */}
              <div className="space-y-2.5">
                <p className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Major Products & Revenue Engines</p>
                <div className="space-y-1.5">
                  {overview.keyProductsServices.map((prod, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded bg-slate-950 border border-slate-850 text-xs text-slate-300">
                      <span className="h-4 w-4 rounded bg-hsbc-red/10 border border-hsbc-red/20 text-hsbc-red text-[10px] font-mono font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="font-sans font-medium">{prod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Growth Drivers bullets */}
              <div className="space-y-3 pt-2">
                <p className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Catalysts & Long-Term Growth Drivers</p>
                <div className="space-y-2 text-xs text-slate-300">
                  {overview.growthDrivers.map((driver, idx) => (
                    <div key={idx} className="flex gap-2 items-start p-2.5 rounded-lg bg-blue-500/5 border border-blue-500/10">
                      <span className="text-blue-400 font-mono text-[10px] bg-blue-500/10 px-1 rounded h-4 flex items-center justify-center shrink-0 mt-0.5">🚀</span>
                      <span>{driver}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimers footer */}
              <div className="pt-4 border-t border-slate-800 text-[9px] font-mono text-slate-500 leading-normal">
                DISCLAIMER: Consensus targets and overview parameters derived via Wall-Street grounded model weights. This intelligence hub does not represent custom tax, legal, or investment advice. External market shifts apply.
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
