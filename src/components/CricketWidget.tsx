/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Trophy, RefreshCw, Loader2 } from "lucide-react";
import { CricketMatch } from "../types";

export default function CricketWidget() {
  const [match, setMatch] = useState<CricketMatch | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchScore = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/widgets/cricket");
      if (!res.ok) throw new Error("Cricket fetch failed");
      const data = await res.json();
      setMatch(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScore();
    // Auto-refresh cricket score every 10 seconds for real-time live feeling
    const interval = setInterval(fetchScore, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300" id="cricket-widget-container">
      {/* Translucent header strip */}
      <div className="bg-brand-green/8 px-5 py-4 border-b border-black/5 flex items-center justify-between" id="cricket-widget-header">
        <h3 className="font-sans font-extrabold text-brand-dark text-xs uppercase tracking-widest flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-brand-green flex-shrink-0" /> Live Cricket Score
        </h3>
        <button
          onClick={fetchScore}
          disabled={loading}
          className="text-brand-dark/40 hover:text-brand-green hover:rotate-180 transition-all duration-500 p-1 cursor-pointer"
          id="cricket-refresh-btn"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="p-5 md:p-6 space-y-4">
        {loading && !match ? (
          <div className="flex flex-col items-center justify-center py-8 text-brand-dark/50 text-xs" id="cricket-loading-state">
            <Loader2 className="w-6 h-6 animate-spin text-brand-green mb-2" />
            <span className="font-bold uppercase tracking-wider text-[10px]">Syncing scoreboard...</span>
          </div>
        ) : error ? (
          <div className="text-center py-6 text-xs text-brand-red font-bold uppercase tracking-wider" id="cricket-error-state">
            Live scoreboard unavailable.
          </div>
        ) : match ? (
          <div className="space-y-4" id="cricket-widget-body">
            {/* Header series & Live indicator */}
            <div className="flex items-center justify-between" id="cricket-match-meta">
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-dark/60 bg-brand-alt py-0.5 px-2.5 rounded-md">
                {match.series}
              </span>
              {match.status.includes("Live") ? (
                <span className="flex items-center gap-2 text-[10px] font-bold text-brand-red uppercase tracking-widest relative">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
                  </span>
                  LIVE
                </span>
              ) : (
                <span className="text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest">
                  COMPLETED
                </span>
              )}
            </div>

            {/* Teams scores comparison */}
            <div className="space-y-3.5 border-y border-black/5 py-3.5" id="cricket-scoreboard">
              {/* Team A */}
              <div className="flex items-center justify-between" id="cricket-team-a">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 bg-brand-green rounded-full shadow-xs"></div>
                  <span className="text-xs font-bold text-brand-dark uppercase tracking-wider">{match.teamA}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-serif font-black text-brand-dark">{match.scoreA || "Yet to bat"}</span>
                  {match.oversA && (
                    <span className="text-[10px] text-brand-dark/40 font-bold ml-1.5">({match.oversA} ov)</span>
                  )}
                </div>
              </div>

              {/* Team B */}
              <div className="flex items-center justify-between" id="cricket-team-b">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 bg-brand-red rounded-full shadow-xs"></div>
                  <span className="text-xs font-bold text-brand-dark uppercase tracking-wider">{match.teamB}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-serif font-black text-brand-dark">{match.scoreB || "Yet to bat"}</span>
                  {match.oversB && (
                    <span className="text-[10px] text-brand-dark/40 font-bold ml-1.5">({match.oversB} ov)</span>
                  )}
                </div>
              </div>
            </div>

            {/* Status & Toss commentary */}
            <div className="space-y-2.5" id="cricket-commentary">
              <p className="text-[11px] font-bold text-[#004D38] bg-brand-green/8 py-2 px-3 rounded-lg leading-relaxed text-center">
                {match.status}
              </p>
              {match.toss && (
                <p className="text-[10px] text-brand-dark/50 text-center italic font-semibold">
                  {match.toss}
                </p>
              )}
              <p className="text-[10px] text-brand-dark/50 text-center font-bold tracking-wide uppercase">
                🏟️ {match.venue}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
