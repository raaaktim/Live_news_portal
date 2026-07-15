/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Zap, ChevronRight } from "lucide-react";
import { Article } from "../types";

interface BreakingTickerProps {
  articles: Article[];
  onArticleClick: (article: Article) => void;
}

export default function BreakingTicker({ articles, onArticleClick }: BreakingTickerProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (!articles || articles.length === 0) return null;

  // Take top 5 news as breaking headlines
  const tickerArticles = articles.slice(0, 6);

  return (
    <div 
      className="bg-gradient-to-r from-brand-red to-[#800D1A] text-white py-3.5 px-4 md:px-8 shadow-[0_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-between text-xs relative overflow-hidden select-none z-20"
      id="breaking-ticker-container"
    >
      {/* Newspaper-style contrast badge - pulsing gently */}
      <div 
        className="flex items-center gap-1.5 font-sans font-black uppercase tracking-widest bg-white text-brand-red py-1 px-3.5 rounded-full z-10 shadow-md flex-shrink-0 text-[9px] animate-pulse"
        id="breaking-badge"
      >
        <Zap className="w-3 h-3 fill-brand-red text-brand-red" /> Breaking
      </div>

      {/* Scrolling Text Wrapper */}
      <div className="flex-1 overflow-hidden mx-4 md:mx-6 relative" id="ticker-scroll-viewport">
        <div 
          className="flex items-center gap-12 whitespace-nowrap animate-marquee hover:pause-marquee"
          id="ticker-scroller"
          style={{
            animationDuration: '35s',
            display: 'inline-flex'
          }}
        >
          {tickerArticles.map((art, idx) => (
            <button
              key={`ticker-${art.id}-${idx}`}
              onClick={() => onArticleClick(art)}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="text-[11px] md:text-xs font-serif font-black hover:text-brand-alt/90 transition-colors flex items-center gap-2 cursor-pointer outline-hidden whitespace-nowrap"
              id={`ticker-item-${idx}`}
            >
              <span className="text-white/60 text-xs">●</span>
              <span>{art.title}</span>
              <span className="text-[10px] text-white/70 font-sans font-bold uppercase tracking-wider ml-1">
                — {art.source}
              </span>
            </button>
          ))}
          
          {/* Duplicate loop for seamless infinite marquee scroll */}
          {tickerArticles.map((art, idx) => (
            <button
              key={`ticker-dup-${art.id}-${idx}`}
              onClick={() => onArticleClick(art)}
              onMouseEnter={() => setHoveredIndex(idx + 10)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="text-[11px] md:text-xs font-serif font-black hover:text-brand-alt/90 transition-colors flex items-center gap-2 cursor-pointer outline-hidden whitespace-nowrap"
              id={`ticker-item-dup-${idx}`}
            >
              <span className="text-white/60 text-xs">●</span>
              <span>{art.title}</span>
              <span className="text-[10px] text-white/70 font-sans font-bold uppercase tracking-wider ml-1">
                — {art.source}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Timestamp indicator */}
      <div className="hidden lg:flex items-center gap-1.5 text-[9px] font-sans font-black uppercase tracking-widest text-white/80 z-10 border-l border-white/20 pl-4" id="ticker-time">
        LIVE FEED
      </div>
    </div>
  );
}
