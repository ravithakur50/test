import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Sparkles, 
  ExternalLink, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  RefreshCw, 
  Newspaper,
  Flame,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { TickerNews, NewsHeadline } from '../types';

interface TickerNewsPanelProps {
  activeTicker: string | undefined;
  activeCompanyName: string | undefined;
  cachedTickers: { ticker: string; companyName: string }[];
}

export default function TickerNewsPanel({ 
  activeTicker, 
  activeCompanyName,
  cachedTickers 
}: TickerNewsPanelProps) {
  const [selectedTicker, setSelectedTicker] = useState<string>('');
  const [selectedCompanyName, setSelectedCompanyName] = useState<string>('');
  const [customSearchTicker, setCustomSearchTicker] = useState<string>('');
  const [showCustomSearch, setShowCustomSearch] = useState<boolean>(false);
  
  const [newsData, setNewsData] = useState<TickerNews | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [expandedHeadlineIdx, setExpandedHeadlineIdx] = useState<number | null>(0);

  // Auto-sync select state with parent's active selection
  useEffect(() => {
    if (activeTicker) {
      setSelectedTicker(activeTicker);
      setSelectedCompanyName(activeCompanyName || activeTicker);
      setShowCustomSearch(false);
    } else if (cachedTickers.length > 0) {
      setSelectedTicker(cachedTickers[0].ticker);
      setSelectedCompanyName(cachedTickers[0].companyName);
    } else {
      setSelectedTicker('AAPL');
      setSelectedCompanyName('Apple Inc.');
    }
  }, [activeTicker, activeCompanyName, cachedTickers]);

  // Fetch News Headline Data via API route
  const fetchTickerNews = async (tickerSymbol: string, name: string) => {
    if (!tickerSymbol) return;
    
    setLoading(true);
    setErrorMsg(null);
    setExpandedHeadlineIdx(0); // auto-expand first headline

    try {
      const response = await fetch('/api/ticker-news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticker: tickerSymbol,
          companyName: name
        })
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `HTTP ${response.status}: Failed to retrieve search intelligence.`);
      }

      const data = await response.json();
      setNewsData(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred while calling the search grounding services.');
    } finally {
      setLoading(false);
    }
  };

  // Trigger fetch when selection swaps
  useEffect(() => {
    if (selectedTicker) {
      fetchTickerNews(selectedTicker, selectedCompanyName);
    }
  }, [selectedTicker, selectedCompanyName]);

  const handleCustomSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSearchTicker.trim()) return;
    const cleanTicker = customSearchTicker.trim().toUpperCase();
    setSelectedTicker(cleanTicker);
    setSelectedCompanyName(cleanTicker);
    setCustomSearchTicker('');
  };

  return (
    <div className="rounded-xl border border-zinc-900 bg-black/50 p-4 space-y-4" id="ticker-news-sidebar-panel">
      
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <h3 className="text-xs font-mono font-bold tracking-wider text-zinc-300 uppercase flex items-center gap-1.5">
            <Newspaper className="h-4 w-4 text-hsbc-red" />
            Live Search Grounding
          </h3>
        </div>
        
        <button 
          onClick={() => fetchTickerNews(selectedTicker, selectedCompanyName)}
          disabled={loading}
          className="text-zinc-500 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
          title="Refresh intelligence index"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin text-hsbc-red' : ''}`} />
        </button>
      </div>

      {/* Target Selector Controls */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span>TARGET SYMBOL</span>
          <button 
            onClick={() => setShowCustomSearch(!showCustomSearch)} 
            className="text-hsbc-red hover:underline font-bold"
          >
            {showCustomSearch ? 'Select Cache' : 'Search Custom'}
          </button>
        </div>

        {showCustomSearch ? (
          <form onSubmit={handleCustomSearchSubmit} className="flex gap-1">
            <input 
              type="text" 
              placeholder="e.g. NVDA, MSFT, TSLA"
              value={customSearchTicker}
              onChange={(e) => setCustomSearchTicker(e.target.value)}
              className="flex-1 rounded border border-zinc-800 bg-zinc-950 px-2 py-1.5 font-mono text-xs text-white uppercase placeholder:text-zinc-650 outline-none focus:border-hsbc-red"
            />
            <button 
              type="submit"
              className="px-2.5 py-1.5 bg-hsbc-red text-white font-mono text-xs font-semibold rounded hover:bg-red-700 active:translate-y-0.5 cursor-pointer"
            >
              Go
            </button>
          </form>
        ) : (
          <select 
            className="w-full rounded border border-zinc-800 bg-zinc-950 p-1.5 text-xs text-zinc-300 font-mono focus:border-hsbc-red outline-none"
            value={`${selectedTicker}`}
            onChange={(e) => {
              const val = e.target.value;
              const matches = cachedTickers.find(c => c.ticker === val);
              setSelectedTicker(val);
              setSelectedCompanyName(matches ? matches.companyName : val);
            }}
          >
            {cachedTickers.map((c, idx) => (
              <option key={`news-sec-${c.ticker}-${idx}`} value={c.ticker}>
                {c.ticker} — {c.companyName}
              </option>
            ))}
            {!cachedTickers.some(c => c.ticker === selectedTicker) && (
              <option value={selectedTicker}>{selectedTicker} (Custom)</option>
            )}
          </select>
        )}
      </div>

      {/* Main Panel Content Area */}
      {loading ? (
        <div className="py-12 text-center space-y-3">
          <div className="h-6 w-6 border-2 border-hsbc-red border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest animate-pulse">
            Grounding search indexes...
          </p>
        </div>
      ) : errorMsg ? (
        <div className="rounded border border-red-500/15 bg-red-500/5 p-3 text-xs space-y-2">
          <div className="flex gap-2 items-start text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span className="font-mono font-bold uppercase text-[10px]">API GROUNDING FAULT</span>
          </div>
          <p className="text-[10px] text-zinc-400 font-sans leading-relaxed">{errorMsg}</p>
        </div>
      ) : newsData ? (
        <div className="space-y-4">
          
          {/* General summary narrative */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Sentiment Synthesis</span>
            <div className="bg-zinc-950/80 border border-zinc-900 rounded p-3 text-xs text-zinc-300 leading-relaxed font-sans">
              {newsData.summary}
            </div>
          </div>

          {/* Headline stories list */}
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider font-semibold block">
              Recent News Headlines & Analysis
            </span>
            
            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {newsData.headlines && newsData.headlines.length > 0 ? (
                newsData.headlines.map((item, idx) => {
                  const isExpanded = expandedHeadlineIdx === idx;
                  const isPositive = item.sentiment === 'positive';
                  const isNegative = item.sentiment === 'negative';

                  return (
                    <div 
                      key={`headline-${idx}`}
                      className="rounded border border-zinc-900 bg-zinc-950/40 overflow-hidden text-xs"
                    >
                      {/* Top collapsed header bar */}
                      <button 
                        onClick={() => setExpandedHeadlineIdx(isExpanded ? null : idx)}
                        className="w-full text-left p-2.5 flex items-start justify-between gap-2 hover:bg-zinc-900/40 transition-colors cursor-pointer"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-mono text-[9px] text-zinc-500">{item.source || 'Media'}</span>
                            <span className="text-[8px] text-zinc-500">•</span>
                            <span className="text-[9px] text-zinc-500 font-mono">{item.date}</span>
                            
                            {/* Sentiment Badging */}
                            {isPositive && (
                              <span className="text-[8px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1 rounded flex items-center">
                                <TrendingUp className="h-2 w-2 mr-0.5" /> POSITIVE
                              </span>
                            )}
                            {isNegative && (
                              <span className="text-[8px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 px-1 rounded flex items-center">
                                <TrendingDown className="h-2 w-2 mr-0.5" /> BEARISH
                              </span>
                            )}
                          </div>
                          
                          <h4 className="font-bold text-white leading-snug hover:text-hsbc-red transition-colors text-xs truncate" title={item.title}>
                            {item.title}
                          </h4>
                        </div>

                        <div className="text-zinc-500 mt-1 shrink-0">
                          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                        </div>
                      </button>

                      {/* Expanded detail bullet points */}
                      {isExpanded && (
                        <div className="border-t border-zinc-900 bg-black/60 p-3 space-y-2 text-[11px] font-sans text-zinc-300">
                          {item.relevanceScore && (
                            <div className="text-[9px] font-mono text-zinc-400 flex items-center gap-1">
                              <Flame className="h-3 w-3 text-orange-500" />
                              <span>RELEVANCE INTENSITY: <strong className="text-white">{item.relevanceScore}/10</strong></span>
                            </div>
                          )}
                          <ul className="space-y-1.5 list-disc pl-3">
                            {item.bulletPoints && item.bulletPoints.map((bp, bIdx) => (
                              <li key={`bp-${idx}-${bIdx}`} className="leading-relaxed">
                                {bp}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-zinc-500 py-4 font-mono text-[10px]">No headlines parsed.</p>
              )}
            </div>
          </div>

          {/* Genuine Grounding Sources References */}
          {newsData.sources && newsData.sources.length > 0 && (
            <div className="pt-3 border-t border-zinc-900 space-y-1.5">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <Globe className="h-3 w-3 text-hsbc-red" />
                Verified Grounding Sources
              </span>
              
              <div className="flex flex-col gap-1.5">
                {newsData.sources.map((src, sIdx) => (
                  <a 
                    key={`src-ref-${sIdx}`}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-all font-mono text-[10px] text-zinc-400 group cursor-pointer"
                  >
                    <span className="truncate max-w-[200px] text-zinc-300 group-hover:text-hsbc-red transition-colors" title={src.title}>
                      {src.title}
                    </span>
                    <ExternalLink className="h-2.5 w-2.5 shrink-0 text-zinc-500 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>
      ) : (
        <div className="py-12 text-center text-zinc-500 space-y-2">
          <Sparkles className="h-5 w-5 text-zinc-700 mx-auto animate-pulse" />
          <p className="font-mono text-[10px] uppercase">Awaiting source connection</p>
          <button 
            className="text-[10px] font-mono text-hsbc-red hover:underline font-bold"
            onClick={() => fetchTickerNews(selectedTicker, selectedCompanyName)}
          >
            [Query News Index]
          </button>
        </div>
      )}

    </div>
  );
}
