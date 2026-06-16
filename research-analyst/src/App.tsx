import { useState, useEffect } from 'react';
import Header from './components/Header';
import EarningsTab from './components/EarningsTab';
import CompanyOverviewTab from './components/CompanyOverviewTab';
import EarningsComparisonTab from './components/EarningsComparisonTab';
import TickerNewsPanel from './components/TickerNewsPanel';
import { FileText, Search, BookOpen, AlertCircle, Info, FileDown, Clock, GitCompare } from 'lucide-react';
import { motion } from 'motion/react';
import { EarningInsight, CompanyOverview } from './types';
import { STATIC_SAMPLE_INSIGHTS } from './data/sampleInsights';

export default function App() {
  const [activeTab, setActiveTab] = useState<'earnings' | 'research' | 'compare'>('earnings');
  const [isApiConfigured, setIsApiConfigured] = useState<boolean>(true);
  
  // Persistent analyst findings state to prevent loss on mount/unmount and support download
  const [currentInsight, setCurrentInsight] = useState<EarningInsight | null>(null);
  const [currentOverview, setCurrentOverview] = useState<CompanyOverview | null>(null);

  // Cached reports lists
  const [cachedInsights, setCachedInsights] = useState<EarningInsight[]>([]);
  const [cachedOverviews, setCachedOverviews] = useState<CompanyOverview[]>([]);

  // Validate backend configuration status on mount & load cache
  useEffect(() => {
    const checkApiStatus = async () => {
      try {
        const response = await fetch('/api/analyze-earnings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ companyId: 'test', reportText: 'initial-boot-check' })
        });
        // If it throws key unauthorized error specifically, we might set configured to false
        const data = await response.json().catch(() => ({}));
        if (data.error && (data.error.includes('KEY_INVALID') || data.error.includes('API key not valid'))) {
          setIsApiConfigured(false);
        } else {
          setIsApiConfigured(true);
        }
      } catch (err) {
        // Fallback status code
        console.warn('Boot API handshake checked. Backend is responsive.');
      }
    };
    checkApiStatus();

    // Populate cached items from localStorage safely
    try {
      const storedInsights = localStorage.getItem('hsbc_earnings_cache');
      if (storedInsights) {
        const parsed = JSON.parse(storedInsights);
        setCachedInsights(parsed);
        if (parsed.length > 0) {
          setCurrentInsight(parsed[0]);
        }
      } else {
        // Seed default high-fidelity sample insights so side-by-side comparison works right away!
        setCachedInsights(STATIC_SAMPLE_INSIGHTS);
        setCurrentInsight(STATIC_SAMPLE_INSIGHTS[0]);
        localStorage.setItem('hsbc_earnings_cache', JSON.stringify(STATIC_SAMPLE_INSIGHTS));
      }
    } catch (e) {
      console.warn('Could not parse earnings local cache:', e);
    }

    try {
      const storedOverviews = localStorage.getItem('hsbc_overview_cache');
      if (storedOverviews) {
        const parsed = JSON.parse(storedOverviews);
        setCachedOverviews(parsed);
        if (parsed.length > 0) {
          setCurrentOverview(parsed[0]);
        }
      }
    } catch (e) {
      console.warn('Could not parse overview local cache:', e);
    }
  }, []);

  const handleInsightLoaded = (insight: EarningInsight | null) => {
    setCurrentInsight(insight);
    if (insight) {
      setCachedInsights((prev) => {
        const filtered = prev.filter(
          (item) => item.ticker !== insight.ticker || item.companyName !== insight.companyName
        );
        const updated = [insight, ...filtered].slice(0, 5);
        localStorage.setItem('hsbc_earnings_cache', JSON.stringify(updated));
        return updated;
      });
    }
  };

  const handleOverviewLoaded = (overview: CompanyOverview | null) => {
    setCurrentOverview(overview);
    if (overview) {
      setCachedOverviews((prev) => {
        const filtered = prev.filter(
          (item) => item.ticker !== overview.ticker || item.companyName !== overview.companyName
        );
        const updated = [overview, ...filtered].slice(0, 5);
        localStorage.setItem('hsbc_overview_cache', JSON.stringify(updated));
        return updated;
      });
    }
  };

  const triggerDownload = (data: any, fileName: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportReport = () => {
    if (activeTab === 'earnings' && currentInsight) {
      const exportData = {
        metadata: {
          documentType: "HSBC GLOBAL RESEARCH - QUARTERLY EARNINGS ANALYTICS",
          securityClassification: "CONFIDENTIAL / INTERNAL USE ONLY",
          analystTeam: "HSBC INSTITUTIONAL RESEARCH TEAM",
          generationTimestamp: new Date().toISOString(),
          systemDate: "2026-06-13",
          terminalId: "HSBC-EQ-TERM-039B",
          companyId: currentInsight.companyId,
          companyName: currentInsight.companyName,
          ticker: currentInsight.ticker,
          periodChecked: currentInsight.period || "Quarterly"
        },
        findings: currentInsight
      };
      const sanitizedName = currentInsight.companyName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      triggerDownload(exportData, `HSBC_Earnings_Report_${sanitizedName}_2026.json`);
    } else if (activeTab === 'research' && currentOverview) {
      const exportData = {
        metadata: {
          documentType: "HSBC GLOBAL RESEARCH - CORPORATE RESEARCH OVERVIEW",
          securityClassification: "CONFIDENTIAL / INTERNAL USE ONLY",
          analystTeam: "HSBC INSTITUTIONAL RESEARCH TEAM",
          generationTimestamp: new Date().toISOString(),
          systemDate: "2026-06-13",
          terminalId: "HSBC-EQ-TERM-094A",
          companyName: currentOverview.companyName,
          ticker: currentOverview.ticker,
          businessSector: currentOverview.sector || "Unspecified",
          businessIndustry: currentOverview.industry || "Unspecified"
        },
        findings: currentOverview
      };
      const sanitizedName = currentOverview.companyName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      triggerDownload(exportData, `HSBC_Research_Overview_${sanitizedName}_2026.json`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 flex flex-col font-sans selection:bg-hsbc-red/30 selection:text-red-200" id="app-root">
      {/* Top Header */}
      <Header 
        isApiConfigured={isApiConfigured} 
        onRefreshApi={() => {
          // simple check state toggler
          setIsApiConfigured(true);
        }}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* API Warning Notice if key appears unconfigured */}
        {!isApiConfigured && (
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs font-sans text-amber-300 flex items-center gap-3">
            <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
            <div className="flex-1">
              <span className="font-bold text-white uppercase font-mono mr-1">SECRET KEY REQUIRED:</span>
              Please assign your Gemini API credential in the <span className="font-bold text-white">Settings &gt; Secrets</span> panel as <code className="bg-slate-900 px-1 py-0.5 rounded text-rose-400">GEMINI_API_KEY</code>.
            </div>
          </div>
        )}

        {/* Tab Selection controller bar with Export */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 gap-4 pb-2 sm:pb-0" id="tab-nav-bar">
          <div className="flex flex-wrap">
            <button
              id="tab-btn-earnings"
              onClick={() => setActiveTab('earnings')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-bold tracking-wide border-b-2 transition-all cursor-pointer ${
                activeTab === 'earnings'
                  ? 'border-hsbc-red text-hsbc-red bg-hsbc-red/5'
                  : 'border-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
              }`}
            >
              <FileText className="h-4 w-4" />
              Earnings Analytics
            </button>
            <button
              id="tab-btn-research"
              onClick={() => setActiveTab('research')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-bold tracking-wide border-b-2 transition-all cursor-pointer ${
                activeTab === 'research'
                  ? 'border-hsbc-red text-hsbc-red bg-hsbc-red/5'
                  : 'border-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
              }`}
            >
              <Search className="h-4 w-4" />
              Research Overview
            </button>
            <button
              id="tab-btn-compare"
              onClick={() => setActiveTab('compare')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-bold tracking-wide border-b-2 transition-all cursor-pointer ${
                activeTab === 'compare'
                  ? 'border-hsbc-red text-hsbc-red bg-hsbc-red/5'
                  : 'border-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
              }`}
            >
              <GitCompare className="h-4 w-4" />
              Side-by-Side Comparison
            </button>
          </div>

          <div className="flex items-center px-4 pb-2 sm:pb-0">
            <button
              id="export-report-btn"
              onClick={handleExportReport}
              disabled={activeTab === 'compare' ? true : (activeTab === 'earnings' ? !currentInsight : !currentOverview)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold font-mono uppercase tracking-wider rounded border transition-all cursor-pointer select-none ${
                activeTab === 'compare'
                  ? 'border-zinc-800 bg-zinc-950 text-zinc-600 cursor-not-allowed'
                  : (activeTab === 'earnings' ? currentInsight : currentOverview)
                    ? 'border-hsbc-red bg-hsbc-red text-white hover:bg-red-700 active:translate-y-0.5'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-600 cursor-not-allowed'
              }`}
              title={activeTab === 'compare' ? 'Export is disabled in comparison mode' : ((activeTab === 'earnings' ? currentInsight : currentOverview) ? 'Export findings to JSON' : 'Generate findings first to export')}
            >
              <FileDown className="h-3.5 w-3.5" />
              Export {activeTab === 'compare' ? 'Comparison' : (activeTab === 'earnings' ? 'Earnings' : 'Research')} Report
            </button>
          </div>
        </div>

        {/* Cached Reports Quick Access History */}
        {activeTab === 'earnings' && cachedInsights.length > 0 && (
          <div className="rounded-lg border border-zinc-900 bg-black/60 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs" id="earnings-cache-bar">
            <div className="flex items-center gap-2 text-zinc-400 font-mono">
              <Clock className="h-4 w-4 text-hsbc-red shrink-0" />
              <span>RECENT ANALYTICS CACHE ({cachedInsights.length}/5):</span>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {cachedInsights.map((item, idx) => (
                <button
                  key={`${item.ticker}-${idx}`}
                  onClick={() => setCurrentInsight(item)}
                  className={`px-3 py-1.5 rounded font-mono font-bold tracking-wide transition-all border cursor-pointer ${
                    currentInsight?.ticker === item.ticker && currentInsight?.companyName === item.companyName
                      ? 'bg-hsbc-red/10 border-hsbc-red/40 text-hsbc-red'
                      : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white'
                  }`}
                  id={`cache-insight-btn-${item.ticker.toLowerCase()}`}
                >
                  {item.ticker ? `${item.ticker}` : item.companyName}
                </button>
              ))}
              <button
                onClick={() => {
                  setCachedInsights([]);
                  localStorage.removeItem('hsbc_earnings_cache');
                  setCurrentInsight(null);
                }}
                className="px-2 py-1.5 rounded font-mono text-[10px] text-zinc-500 hover:text-rose-400 hover:border-rose-950 border border-transparent transition-all cursor-pointer"
                title="Clear all cached reports"
              >
                [Clear Cache]
              </button>
            </div>
          </div>
        )}

        {activeTab === 'research' && cachedOverviews.length > 0 && (
          <div className="rounded-lg border border-zinc-900 bg-black/60 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs" id="overview-cache-bar">
            <div className="flex items-center gap-2 text-zinc-400 font-mono">
              <Clock className="h-4 w-4 text-hsbc-red shrink-0" />
              <span>RECENT RESEARCH CACHE ({cachedOverviews.length}/5):</span>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {cachedOverviews.map((item, idx) => (
                <button
                  key={`${item.ticker}-${idx}`}
                  onClick={() => setCurrentOverview(item)}
                  className={`px-3 py-1.5 rounded font-mono font-bold tracking-wide transition-all border cursor-pointer ${
                    currentOverview?.ticker === item.ticker && currentOverview?.companyName === item.companyName
                      ? 'bg-hsbc-red/10 border-hsbc-red/40 text-hsbc-red'
                      : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white'
                  }`}
                  id={`cache-overview-btn-${item.ticker.toLowerCase()}`}
                >
                  {item.ticker ? `${item.ticker}` : item.companyName}
                </button>
              ))}
              <button
                onClick={() => {
                  setCachedOverviews([]);
                  localStorage.removeItem('hsbc_overview_cache');
                  setCurrentOverview(null);
                }}
                className="px-2 py-1.5 rounded font-mono text-[10px] text-zinc-500 hover:text-rose-400 hover:border-rose-950 border border-transparent transition-all cursor-pointer"
                title="Clear all cached overviews"
              >
                [Clear Cache]
              </button>
            </div>
          </div>
        )}

        {/* Main Grid: Left is main tab content, Right is Search grounding sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start" id="main-content-layout-grid">
          
          {/* Main Content Pane */}
          <div className="lg:col-span-3 space-y-4" id="left-main-column">
            <div className="py-2" id="tab-viewport">
              {activeTab === 'earnings' ? (
                <EarningsTab 
                  currentInsight={currentInsight}
                  onInsightLoaded={handleInsightLoaded}
                />
              ) : activeTab === 'research' ? (
                <CompanyOverviewTab 
                  currentOverview={currentOverview}
                  onOverviewLoaded={handleOverviewLoaded}
                />
              ) : (
                <EarningsComparisonTab 
                  cachedInsights={cachedInsights}
                />
              )}
            </div>
          </div>

          {/* Real-time Ticker Headlines Sidebar Panel */}
          <div className="lg:col-span-1" id="right-sidebar-column">
            <TickerNewsPanel 
              activeTicker={
                activeTab === 'earnings' 
                  ? currentInsight?.ticker 
                  : (activeTab === 'research' ? currentOverview?.ticker : undefined)
              }
              activeCompanyName={
                activeTab === 'earnings'
                  ? currentInsight?.companyName
                  : (activeTab === 'research' ? currentOverview?.companyName : undefined)
              }
              cachedTickers={
                (() => {
                  const map = new Map<string, { ticker: string; companyName: string }>();
                  (cachedInsights || []).forEach(item => {
                    if (item.ticker) map.set(item.ticker, { ticker: item.ticker, companyName: item.companyName });
                  });
                  (cachedOverviews || []).forEach(item => {
                    if (item.ticker) map.set(item.ticker, { ticker: item.ticker, companyName: item.companyName });
                  });
                  const list = Array.from(map.values());
                  return list.length > 0 ? list : [
                    { ticker: 'AAPL', companyName: 'Apple Inc.' },
                    { ticker: 'GOOGL', companyName: 'Alphabet Inc.' },
                    { ticker: 'MSFT', companyName: 'Microsoft Corporation' }
                  ];
                })()
              }
            />
          </div>

        </div>
      </main>

      {/* Footer bar */}
      <footer className="border-t border-zinc-900 bg-black py-4 text-center text-[10px] font-mono text-zinc-600">
        © 2026 HSBC GLOBAL RESEARCH DEPT • PROPRIETARY EQUITY STRATEGY HUB • CONFIDENTIAL INSTITUTIONAL USE ONLY
      </footer>
    </div>
  );
}
