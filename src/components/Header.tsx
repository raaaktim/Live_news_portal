/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Search, Calendar, Globe, Bookmark, TrendingUp } from "lucide-react";

interface HeaderProps {
  language: 'en' | 'bn';
  setLanguage: (lang: 'en' | 'bn') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showBookmarks: boolean;
  setShowBookmarks: (show: boolean) => void;
  bookmarkCount: number;
}

export default function Header({
  language,
  setLanguage,
  searchQuery,
  setSearchQuery,
  showBookmarks,
  setShowBookmarks,
  bookmarkCount
}: HeaderProps) {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format as: Wednesday, July 1, 2026
      const timeStr = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
      setCurrentTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-brand-bg border-b border-black/5 shadow-xs select-none" id="main-header">
      {/* Top micro bar for global status and quick rate */}
      <div className="bg-brand-alt border-b border-black/5 py-2.5 px-4 md:px-8 text-[11px] font-sans text-brand-dark/70 font-semibold flex flex-wrap items-center justify-between gap-2" id="header-micro-bar">
        <div className="flex items-center gap-3.5" id="micro-left">
          <span className="flex items-center gap-1.5" id="micro-city">
            📍 <strong className="text-brand-dark uppercase tracking-widest">Dhaka, Bangladesh</strong>
          </span>
          <span className="hidden sm:inline text-black/10">|</span>
          <span className="hidden sm:inline flex items-center gap-1.5 font-bold tracking-wide">
            <Calendar className="w-3.5 h-3.5 text-brand-green" /> {currentTime}
          </span>
        </div>

        <div className="flex items-center gap-4" id="micro-right">
          <div className="flex items-center gap-1.5 font-bold tracking-wide" id="micro-ticker">
            <TrendingUp className="w-3.5 h-3.5 text-brand-green" />
            <span>USD/BDT: <strong className="text-brand-dark font-extrabold">~118.25 ৳</strong></span>
          </div>
          <span className="text-black/10">|</span>
          <button
            onClick={() => setShowBookmarks(!showBookmarks)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer border ${showBookmarks ? 'bg-brand-red text-white border-brand-red font-bold shadow-xs' : 'bg-white hover:bg-brand-alt text-brand-dark border-black/10 shadow-xs'}`}
            id="header-bookmark-toggle"
          >
            <Bookmark className={`w-3 h-3 ${showBookmarks ? 'fill-white text-white' : 'text-brand-green'}`} />
            <span>Saved ({bookmarkCount})</span>
          </button>
        </div>
      </div>

      {/* Main Masthead Branding */}
      <div className="py-8 px-4 md:px-8 flex flex-col items-center justify-center text-center border-b border-black/5" id="header-masthead">
        <div className="inline-flex items-center gap-3 mb-2" id="masthead-main">
          {/* Elegant Bangladesh inspired badge with crisp alignment */}
          <div className="relative w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full bg-brand-green shadow-sm overflow-hidden">
            <div className="w-3.5 h-3.5 bg-brand-red rounded-full"></div>
          </div>
          <h1 className="font-serif font-black text-4xl md:text-5xl tracking-tight uppercase text-brand-dark" id="masthead-title">
            NEWS<span className="text-brand-green">BD</span> <span className="font-sans font-light text-brand-dark/40">HUB</span>
          </h1>
        </div>
        <p className="font-serif italic text-brand-dark/60 text-xs md:text-sm max-w-lg tracking-wide leading-relaxed" id="masthead-tagline">
          {language === 'en' 
            ? "Your Premier Source for Authentic Bangladesh & Global Live News" 
            : "বাংলাদেশ এবং বৈশ্বিক লাইভ খবরের নির্ভরযোগ্য উৎস"
          }
        </p>
      </div>

      {/* Navigation & Controls Bar */}
      <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4" id="header-navigation-controls">
        {/* Dynamic Search Box */}
        <div className="relative w-full md:max-w-xs" id="header-search-box">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'en' ? "Search across cached news..." : "খবর খুঁজুন..."}
            className="w-full text-xs bg-brand-alt border border-black/10 focus:border-brand-green/50 focus:ring-1 focus:ring-brand-green/50 focus:bg-white focus:outline-hidden rounded-xl py-2 pl-9 pr-4 text-brand-dark font-bold transition-all shadow-xs"
            id="search-input-field"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-brand-dark/40" />
        </div>

        {/* Language Bilingual Selector Toggle */}
        <div className="flex items-center gap-1.5 bg-brand-alt border border-black/10 p-1.5 rounded-xl shadow-xs" id="language-toggle-wrapper">
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-300 flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${language === 'en' ? 'bg-brand-green text-white shadow-xs' : 'text-brand-dark/60 hover:text-brand-dark'}`}
            id="lang-en-btn"
          >
            <Globe className="w-3.5 h-3.5" /> English
          </button>
          <button
            onClick={() => setLanguage('bn')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-300 flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${language === 'bn' ? 'bg-brand-green text-white shadow-xs' : 'text-brand-dark/60 hover:text-brand-dark'}`}
            id="lang-bn-btn"
          >
            <Globe className="w-3.5 h-3.5" /> বাংলা
          </button>
        </div>
      </div>
    </header>
  );
}
