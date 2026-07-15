/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, MouseEvent } from "react";
import { 
  Home, 
  Globe, 
  Map, 
  Coins, 
  Trophy, 
  Cpu, 
  Tv, 
  Award, 
  Activity, 
  ChevronRight, 
  Loader2, 
  RefreshCw, 
  Bookmark, 
  Trash2,
  ExternalLink
} from "lucide-react";

import { Article, CategoryType } from "./types";
import Header from "./components/Header";
import BreakingTicker from "./components/BreakingTicker";
import ArticleCard from "./components/ArticleCard";
import ArticleDetailModal from "./components/ArticleDetailModal";
import WeatherWidget from "./components/WeatherWidget";
import CurrencyWidget from "./components/CurrencyWidget";
import CricketWidget from "./components/CricketWidget";

export default function App() {
  // States
  const [language, setLanguage] = useState<'en' | 'bn'>('en');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('home');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  
  // Bookmarks loaded safely from localStorage
  const [bookmarks, setBookmarks] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem("newsbd-bookmarks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save bookmarks back to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("newsbd-bookmarks", JSON.stringify(bookmarks));
    } catch (e) {
      console.warn("Could not save bookmarks to storage:", e);
    }
  }, [bookmarks]);

  // Fetch news data based on selected category
  const fetchNews = async (cat: CategoryType, isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);
    
    try {
      const res = await fetch(`/api/news/${cat}`);
      if (!res.ok) throw new Error("Could not fetch category news");
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      console.error("News load error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNews(activeCategory);
  }, [activeCategory]);

  // Auto-refresh data every 10 minutes
  useEffect(() => {
    const timer = setInterval(() => {
      fetchNews(activeCategory, true);
    }, 10 * 60 * 1000);
    return () => clearInterval(timer);
  }, [activeCategory]);

  // Toggle bookmark function
  const handleToggleBookmark = (article: Article, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarks(prev => {
      const isExist = prev.some(b => b.title === article.title);
      if (isExist) {
        return prev.filter(b => b.title !== article.title);
      } else {
        return [...prev, article];
      }
    });
  };

  // Clear all bookmarks
  const handleClearAllBookmarks = () => {
    setBookmarks([]);
  };

  // Language based filtering: Bangla vs English sources prioritization
  const processedArticles = useMemo(() => {
    let filtered = [...articles];
    
    // Sort so chosen language is absolutely first
    filtered.sort((a, b) => {
      if (a.language === language && b.language !== language) return -1;
      if (a.language !== language && b.language === language) return 1;
      return 0;
    });

    // If search query is present, filter further
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.summary.toLowerCase().includes(q) || 
        a.source.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [articles, language, searchQuery]);

  // Derived trending topics from processed articles (keywords)
  const trendingTopics = useMemo(() => {
    const list = processedArticles.slice(0, 15).map(a => a.title);
    const keywords = ["Dhaka", "Metro", "Cricket", "Climate", "Startup", "Inflation", "Economy", "Digital", "Tigers", "IT Sector", "Cinema", "Summit"];
    const matched = keywords.filter(kw => 
      list.some(title => title.toLowerCase().includes(kw.toLowerCase()))
    );
    return matched.length > 0 ? matched : ["Dhaka", "Digital Bangladesh", "IT Sector", "Cricket Live"];
  }, [processedArticles]);

  const categories: { id: CategoryType; label: string; icon: any }[] = [
    { id: 'home', label: 'Home Feed', icon: Home },
    { id: 'bangladesh', label: 'Bangladesh', icon: Map },
    { id: 'global', label: 'Global / World', icon: Globe },
    { id: 'business', label: 'Business & Economy', icon: Coins },
    { id: 'sports', label: 'Sports Arena', icon: Trophy },
    { id: 'technology', label: 'Tech & Startup', icon: Cpu },
    { id: 'entertainment', label: 'Entertainment', icon: Tv },
    { id: 'opinion', label: 'Opinion / Op-ed', icon: Award },
    { id: 'science-health', label: 'Science & Health', icon: Activity },
  ];

  // Divide into featured vs. normal articles
  const featuredArticle = processedArticles[0];
  const remainingArticles = processedArticles.slice(1);

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-brand-dark flex flex-col justify-between font-sans" id="app-root-container">
      {/* 1. Header component */}
      <Header 
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showBookmarks={showBookmarks}
        setShowBookmarks={setShowBookmarks}
        bookmarkCount={bookmarks.length}
      />

      {/* 2. Breaking Ticker component (takes top articles) */}
      <BreakingTicker 
        articles={articles} 
        onArticleClick={(art) => setActiveArticle(art)} 
      />

      {/* 3. Main Body Structure */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex-1 w-full" id="main-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10" id="layout-grid">
          
          {/* CATEGORIES NAVIGATION SIDEBAR / ROW */}
          <div className="lg:col-span-3 space-y-6" id="left-sidebar-navigation">
            <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-4 border-0" id="nav-tabs-card">
              <h3 className="text-[10px] font-sans font-extrabold text-brand-dark/40 uppercase tracking-widest px-3.5 mb-3.5">
                Curated Sections
              </h3>
              <nav className="space-y-1.5" id="nav-tabs-wrapper">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setShowBookmarks(false);
                      }}
                      className={`w-full text-left px-3.5 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-between cursor-pointer border-l-4 ${isActive ? 'bg-brand-green/8 text-brand-green border-brand-green' : 'text-brand-dark/70 hover:bg-brand-alt hover:text-brand-green hover:pl-5 border-transparent'}`}
                      id={`tab-btn-${cat.id}`}
                    >
                      <span className="flex items-center gap-3.5">
                        <Icon className="w-4 h-4 text-brand-green/80" strokeWidth={1.75} /> {cat.label}
                      </span>
                      <ChevronRight className={`w-3.5 h-3.5 transform transition-transform ${isActive ? 'translate-x-0.5' : 'opacity-0'}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* QUICK BOOKMARKS CARD (Inline sidebar access) */}
            {bookmarks.length > 0 && (
              <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-5 hidden lg:block border-0" id="inline-bookmarks-panel">
                <div className="flex items-center justify-between mb-3.5 border-b border-black/5 pb-2.5">
                  <h4 className="text-xs font-sans font-black text-brand-dark uppercase tracking-widest flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-brand-green fill-brand-green/10" /> Bookmarks ({bookmarks.length})
                  </h4>
                  <button 
                    onClick={handleClearAllBookmarks}
                    className="text-[10px] font-bold uppercase tracking-wider text-brand-red hover:text-red-700 transition-colors flex items-center gap-0.5"
                    id="clear-bookmarks-sidebar-btn"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1" id="bookmarks-scroller">
                  {bookmarks.slice(0, 4).map((bookmark) => (
                    <div 
                      key={`bkm-${bookmark.id}`}
                      onClick={() => setActiveArticle(bookmark)}
                      className="group cursor-pointer p-2.5 rounded-xl hover:bg-brand-alt transition-all duration-200"
                    >
                      <h5 className="text-[11px] font-serif font-bold text-brand-dark group-hover:text-brand-green leading-tight line-clamp-2">
                        {bookmark.title}
                      </h5>
                      <span className="text-[9px] font-bold text-brand-dark/40 mt-1.5 block uppercase tracking-wider">
                        {bookmark.source}
                      </span>
                    </div>
                  ))}
                  {bookmarks.length > 4 && (
                    <button 
                    onClick={() => setShowBookmarks(true)}
                    className="text-[10px] font-black uppercase tracking-widest text-brand-green hover:underline w-full text-center block pt-2 border-t border-black/5 mt-2"
                    >
                      View all ({bookmarks.length})
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* MAIN ARTICLES GRID */}
          <div className="lg:col-span-6 space-y-6" id="middle-articles-column">
            
            {/* Header Title with Refresh indicator */}
            <div className="flex items-center justify-between border-b border-black/10 pb-3.5" id="middle-feed-header">
              <h2 className="text-xl md:text-2xl font-serif font-black uppercase tracking-tight text-brand-dark flex items-center gap-2.5">
                {showBookmarks 
                  ? "Saved for Later" 
                  : categories.find(c => c.id === activeCategory)?.label || "Headlines"
                }
                {refreshing && <Loader2 className="w-4 h-4 animate-spin text-brand-green" />}
              </h2>
              
              {!showBookmarks && (
                <button
                  onClick={() => fetchNews(activeCategory, true)}
                  className="p-2 bg-white hover:bg-brand-green/8 text-brand-dark/60 hover:text-brand-green rounded-full transition-all cursor-pointer border border-black/5 shadow-xs"
                  title="Manual refresh"
                  id="feed-manual-refresh-btn"
                >
                  <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>

            {/* Loader State */}
            {loading ? (
              <div className="space-y-6" id="skeleton-loaders-viewport">
                {/* Featured skeleton */}
                <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] h-80 animate-pulse p-6 flex flex-col justify-between">
                  <div className="bg-brand-alt h-40 w-full rounded-xl"></div>
                  <div className="space-y-3 pt-4">
                    <div className="h-4 bg-brand-alt rounded-full w-3/4"></div>
                    <div className="h-3 bg-brand-alt rounded-full w-full"></div>
                    <div className="h-3 bg-brand-alt rounded-full w-1/2"></div>
                  </div>
                </div>
                {/* Cards skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map(idx => (
                    <div key={idx} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-5 space-y-4 animate-pulse">
                      <div className="h-36 bg-brand-alt rounded-xl"></div>
                      <div className="h-4 bg-brand-alt rounded-full w-4/5"></div>
                      <div className="h-3 bg-brand-alt rounded-full w-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : showBookmarks ? (
              /* Bookmarks View */
              bookmarks.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-8" id="empty-bookmarks-slate">
                  <Bookmark className="w-12 h-12 text-brand-green/30 mx-auto mb-4" />
                  <h3 className="font-serif font-black text-brand-dark text-lg uppercase tracking-tight">Your bookshelf is empty</h3>
                  <p className="text-xs text-brand-dark/60 mt-2 max-w-xs mx-auto leading-relaxed">
                    Click the bookmark ribbon icon on any news card to save articles and read them here anytime.
                  </p>
                </div>
              ) : (
                <div className="space-y-6" id="bookmarks-articles-grid">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bookmarks.map((bookmark) => (
                      <ArticleCard
                        key={`bkm-card-${bookmark.id}`}
                        article={bookmark}
                        onSelect={(art) => setActiveArticle(art)}
                        isBookmarked={true}
                        onToggleBookmark={handleToggleBookmark}
                      />
                    ))}
                  </div>
                </div>
              )
            ) : processedArticles.length === 0 ? (
              /* Empty feed state */
              <div className="text-center py-16 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-8" id="empty-feed-slate">
                <Globe className="w-12 h-12 text-brand-green/30 mx-auto mb-4" />
                <h3 className="font-serif font-black text-brand-dark text-lg uppercase tracking-tight">No articles found</h3>
                <p className="text-xs text-brand-dark/60 mt-2 max-w-xs mx-auto leading-relaxed">
                  Try adjusting your search criteria, switching active sections, or check back shortly for fresh coverage.
                </p>
              </div>
            ) : (
              /* Core Feed Content View */
              <div className="space-y-8" id="news-grid-viewport">
                
                {/* Featured Headline - Desktop and row highlight */}
                {featuredArticle && !searchQuery.trim() && (
                  <ArticleCard 
                    article={featuredArticle}
                    onSelect={(art) => setActiveArticle(art)}
                    isBookmarked={bookmarks.some(b => b.title === featuredArticle.title)}
                    onToggleBookmark={handleToggleBookmark}
                    featured={true}
                  />
                )}

                {/* Sub-grid of remaining coverage */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="articles-subgrid">
                  {(searchQuery.trim() ? processedArticles : remainingArticles).map((art) => (
                    <ArticleCard
                      key={art.id}
                      article={art}
                      onSelect={(article) => setActiveArticle(article)}
                      isBookmarked={bookmarks.some(b => b.title === art.title)}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR WIDGET HUB */}
          <div className="lg:col-span-3 space-y-6" id="right-sidebar-widgets">
            {/* Live widgets */}
            <CricketWidget />
            <WeatherWidget />
            <CurrencyWidget />

            {/* Trending topics tag board */}
            <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-5 border-0" id="trending-topics-panel">
              <h3 className="font-sans font-extrabold text-brand-dark/50 text-[10px] uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                🔥 Hot Topics
              </h3>
              <div className="flex flex-wrap gap-1.5" id="trending-tags-grid">
                {trendingTopics.map((topic, idx) => (
                  <button
                    key={`topic-${idx}`}
                    onClick={() => setSearchQuery(topic)}
                    className="text-[10px] font-bold uppercase tracking-wider text-brand-dark bg-brand-alt hover:bg-brand-green/10 hover:text-brand-green border border-black/5 py-1.5 px-3 rounded-full transition-all duration-200 cursor-pointer shadow-xs"
                    id={`trending-tag-${idx}`}
                  >
                    #{topic}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* 4. Article detail overlay modal */}
      <ArticleDetailModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        isBookmarked={activeArticle ? bookmarks.some(b => b.title === activeArticle.title) : false}
        onToggleBookmark={(art) => handleToggleBookmark(art)}
      />

      {/* 5. Editorial Footer */}
      <footer className="bg-brand-dark text-brand-alt/80 py-16 px-4 md:px-8 border-t-4 border-brand-green text-xs" id="main-footer">
        <div className="max-w-7xl mx-auto space-y-10" id="footer-content">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-brand-alt/15 pb-10 text-white" id="footer-top-row">
            {/* Branding column */}
            <div className="md:col-span-4 space-y-4" id="footer-branding">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green flex items-center justify-center border border-brand-dark">
                  <div className="w-2 h-2 bg-brand-red rounded-full"></div>
                </div>
                <span className="font-serif font-black text-lg tracking-wider uppercase">
                  NEWS<span className="text-brand-green">BD</span> HUB
                </span>
              </div>
              <p className="text-xs text-brand-alt/60 leading-relaxed font-sans font-medium">
                Acting as a modern, fair-use news aggregation platform prioritizing authentic Bangladeshi journalism alongside top-tier global coverage. We aim to bring premium editorial experiences to readers worldwide.
              </p>
            </div>

            {/* Sources list with attribution to NewsAPI/GNews/RSS providers */}
            <div className="md:col-span-4 space-y-3.5" id="footer-trusted-sources">
              <h4 className="text-[10px] font-sans font-extrabold text-brand-green uppercase tracking-widest">
                Trusted Syndicates
              </h4>
              <p className="text-brand-alt/60 font-sans leading-relaxed">
                All headlines are directly aggregated using secure RSS feeds and public syndications under fair-use guidelines from respected media publishers:
              </p>
              <ul className="grid grid-cols-2 gap-2 text-[11px] font-sans font-bold text-brand-alt/75">
                <li>• The Daily Star</li>
                <li>• Prothom Alo</li>
                <li>• Dhaka Tribune</li>
                <li>• BBC News World</li>
                <li>• NewsAPI / GNews</li>
                <li>• Al Jazeera English</li>
              </ul>
            </div>

            {/* Contact, licensing and publisher link rules */}
            <div className="md:col-span-4 space-y-3.5" id="footer-contact">
              <h4 className="text-[10px] font-sans font-extrabold text-brand-green uppercase tracking-widest">
                Attribution & Contact
              </h4>
              <p className="text-brand-alt/60 font-sans leading-relaxed">
                All articles belong strictly to their original authors. Clicking any coverage card or "Read more" link safely redirects you to full-text publications on original publisher platforms.
              </p>
              <div className="text-brand-alt/75 font-sans font-semibold text-[11px] space-y-1">
                <div>Editorial desk: <strong className="text-white">editor@newsbdhub.press</strong></div>
                <div>Technical contact: <strong className="text-white">devops@newsbdhub.press</strong></div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-brand-alt/50" id="footer-bottom-row">
            <p id="footer-credits" className="font-medium text-center sm:text-left">
              &copy; {new Date().getFullYear()} NewsBD Hub Inc. All rights reserved. Built with precision React and Tailwind technologies.
            </p>
            <div className="flex gap-6" id="footer-links">
              <a href="https://www.thedailystar.net" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors flex items-center gap-1 font-bold">
                The Daily Star <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://www.prothomalo.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors flex items-center gap-1 font-bold">
                Prothom Alo <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://www.bbc.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors flex items-center gap-1 font-bold">
                BBC News <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
