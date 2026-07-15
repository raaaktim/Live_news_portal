/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MouseEvent } from "react";
import { Bookmark, Clock, ExternalLink, Globe } from "lucide-react";
import { Article } from "../types";

interface ArticleCardProps {
  key?: string;
  article: Article;
  onSelect: (article: Article) => void;
  isBookmarked: boolean;
  onToggleBookmark: (article: Article, e?: MouseEvent) => void;
  featured?: boolean;
}

export default function ArticleCard({ article, onSelect, isBookmarked, onToggleBookmark, featured = false }: ArticleCardProps) {
  // Simple time-ago formatter
  const formatTimeAgo = (dateStr: string) => {
    try {
      const pubDate = new Date(dateStr);
      const diffMs = Date.now() - pubDate.getTime();
      const diffMins = Math.floor(diffMs / (60 * 1000));
      
      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    } catch (e) {
      return "Recently";
    }
  };

  const isBDSource = [
    "the daily star",
    "dhaka tribune",
    "prothom alo english",
    "প্রথম আলো",
    "the business standard"
  ].includes(article.source.toLowerCase());

  // Clean fallback if summary is missing or is "No description available"
  const cleanSummary = article.summary && article.summary.trim() !== "" && article.summary !== "No description available"
    ? article.summary
    : `Fresh updates from ${article.source} reporting on: ${article.title}`;

  if (featured) {
    return (
      <div 
        onClick={() => onSelect(article)}
        className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-0 cursor-pointer relative"
        id={`article-featured-${article.id}`}
      >
        {/* Cover image (Cinematic, h-80 min) */}
        <div className="md:col-span-7 h-72 md:h-96 relative overflow-hidden bg-brand-alt" id="featured-image-wrapper">
          <img 
            src={article.imageUrl || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            id="featured-image"
          />
          {/* Bottom vignette gradient to make images look cinematic */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          
          {/* Flag indicator overlay */}
          {isBDSource && (
            <div className="absolute top-4 left-4 bg-brand-green/90 backdrop-blur-xs text-white text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full shadow-md flex items-center gap-1.5">
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></span> BD Flagship
            </div>
          )}
        </div>

        {/* Content details */}
        <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-white" id="featured-content-wrapper">
          <div className="space-y-4">
            {/* Source & meta */}
            <div className="flex items-center justify-between" id="featured-meta">
              <span className="text-[10px] font-sans font-bold text-brand-green bg-brand-green/8 py-1 px-3 rounded-full uppercase tracking-widest">
                {article.source}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-brand-dark/50 font-bold tracking-wider flex items-center gap-1.5 uppercase">
                  <Clock className="w-3.5 h-3.5 text-brand-green" />
                  {formatTimeAgo(article.publishedAt)}
                </span>
                <button
                  onClick={(e) => onToggleBookmark(article, e)}
                  className="text-brand-dark/40 hover:text-brand-red transition-colors p-1"
                  title={isBookmarked ? "Remove bookmark" : "Bookmark article"}
                  id={`bookmark-featured-${article.id}`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-brand-red text-brand-red' : ''}`} />
                </button>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-serif font-black text-brand-dark group-hover:text-brand-green leading-tight tracking-tight transition-colors">
              {article.title}
            </h2>

            {/* Summary */}
            <p className="text-sm text-brand-dark/70 leading-relaxed font-sans line-clamp-4">
              {cleanSummary}
            </p>
          </div>

          {/* Footer action - Premium Pill Button */}
          <div className="pt-6 border-t border-black/5 flex items-center justify-between mt-4" id="featured-action">
            <span className="text-xs font-bold text-white bg-brand-green hover:bg-[#005A4E] py-2 px-4 rounded-full shadow-sm hover:shadow transition-all duration-200 flex items-center gap-1.5 uppercase tracking-wider">
              Full coverage <ExternalLink className="w-3.5 h-3.5" />
            </span>
            <span className="text-[10px] font-mono font-bold text-brand-dark/40 uppercase tracking-widest bg-brand-alt py-1 px-2.5 rounded-md">
              {article.category}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => onSelect(article)}
      className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
      id={`article-${article.id}`}
    >
      <div id="card-top">
        {/* Cover image */}
        <div className="h-48 w-full relative overflow-hidden bg-brand-alt" id="card-image-wrapper">
          <img 
            src={article.imageUrl || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            id="card-image"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
          {/* Flag indicator tag */}
          {isBDSource && (
            <div className="absolute top-3 left-3 bg-brand-green/90 backdrop-blur-xs text-white text-[9px] font-bold tracking-wider uppercase py-0.5 px-2 rounded-full shadow-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-brand-red rounded-full animate-pulse"></span> BD
            </div>
          )}
        </div>

        {/* Content detail */}
        <div className="p-4 md:p-5 space-y-3" id="card-body">
          {/* Metadata line */}
          <div className="flex items-center justify-between" id="card-meta">
            <span className="text-[10px] font-sans font-bold text-brand-green bg-brand-green/8 py-0.5 px-2.5 rounded-full uppercase tracking-wider max-w-[130px] truncate">
              {article.source}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-brand-dark/50 font-bold flex items-center gap-1 uppercase">
                <Clock className="w-3 h-3 text-brand-green" />
                {formatTimeAgo(article.publishedAt)}
              </span>
              <button
                onClick={(e) => onToggleBookmark(article, e)}
                className="text-brand-dark/40 hover:text-brand-red transition-colors p-1"
                title={isBookmarked ? "Remove bookmark" : "Bookmark article"}
                id={`bookmark-card-${article.id}`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-brand-red text-brand-red' : ''}`} />
              </button>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-base font-serif font-black text-brand-dark group-hover:text-brand-green leading-snug tracking-tight transition-colors line-clamp-3">
            {article.title}
          </h3>

          {/* Excerpt */}
          <p className="text-xs text-brand-dark/60 line-clamp-2 leading-relaxed">
            {cleanSummary}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-4 pb-4 md:px-5 md:pb-5 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-brand-dark/50 font-medium" id="card-action">
        <span className="font-bold uppercase tracking-widest text-[9px] text-brand-dark/50 bg-brand-alt py-0.5 px-2 rounded-md">
          {article.category}
        </span>
        <span className="text-brand-green font-bold group-hover:underline flex items-center gap-1 text-[10px] uppercase tracking-widest">
          Read more <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
