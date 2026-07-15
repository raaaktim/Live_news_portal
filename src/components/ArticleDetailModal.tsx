/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { X, Bookmark, Share2, ExternalLink, Clipboard, Check, Globe } from "lucide-react";
import { Article } from "../types";

interface ArticleDetailModalProps {
  article: Article | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (article: Article) => void;
}

export default function ArticleDetailModal({ article, onClose, isBookmarked, onToggleBookmark }: ArticleDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(article.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = () => {
    try {
      const pubDate = new Date(article.publishedAt);
      return pubDate.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return "Recent Coverage";
    }
  };

  const isBDSource = [
    "the daily star",
    "dhaka tribune",
    "prothom alo english",
    "প্রথম আলো",
    "the business standard"
  ].includes(article.source.toLowerCase());

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-brand-dark/60 backdrop-blur-md overflow-y-auto"
      id="article-modal-overlay"
      onClick={onClose}
    >
      <div 
        className="relative bg-white border-0 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col justify-between"
        id="article-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner image wrapper */}
        <div className="h-56 md:h-72 relative w-full bg-brand-alt flex-shrink-0 border-b border-black/5 overflow-hidden rounded-t-2xl" id="modal-banner-image">
          <img 
            src={article.imageUrl || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-300 hover:scale-[1.01]"
            id="modal-image"
          />
          {/* Top cover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent"></div>
          
          {/* Header Controls */}
          <div className="absolute top-4 right-4 flex gap-2" id="modal-top-controls">
            <button
              onClick={() => onToggleBookmark(article)}
              className="p-2 bg-white/90 hover:bg-white text-brand-dark rounded-full border border-black/5 shadow-md transition-colors cursor-pointer"
              title={isBookmarked ? "Remove bookmark" : "Bookmark article"}
              id="modal-bookmark-btn"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-brand-red text-brand-red' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-white/90 hover:bg-white text-brand-dark rounded-full border border-black/5 shadow-md transition-colors cursor-pointer"
              title="Close modal"
              id="modal-close-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Badge overlays */}
          <div className="absolute bottom-4 left-4 flex gap-2 items-center flex-wrap" id="modal-source-badges">
            <span className="bg-brand-green/90 text-white font-sans text-[10px] font-black uppercase py-1.5 px-3 rounded-full backdrop-blur-xs shadow-sm">
              {article.source}
            </span>
            {isBDSource && (
              <span className="bg-brand-red/90 text-white font-sans text-[9px] font-black uppercase py-1.5 px-3 rounded-full backdrop-blur-xs shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span> Bangladesh Feed
              </span>
            )}
          </div>
        </div>

        {/* Modal body contents */}
        <div className="p-6 md:p-8 space-y-5 flex-1" id="modal-body">
          {/* Meta dates info */}
          <div className="flex items-center gap-2 text-xs text-brand-dark/50 font-bold uppercase tracking-widest" id="modal-meta">
            <Globe className="w-4 h-4 text-brand-green" />
            <span>Published on {formattedDate()}</span>
          </div>

          {/* Title */}
          <h2 className="text-xl md:text-3xl font-serif font-black text-brand-dark leading-tight" id="modal-title">
            {article.title}
          </h2>

          <div className="border-t border-black/5 pt-5" id="modal-article-body">
            <p className="text-sm md:text-base text-brand-dark/80 leading-relaxed font-sans first-letter:text-5xl first-letter:font-serif first-letter:font-black first-letter:text-brand-red first-letter:mr-2.5 first-letter:float-left">
              {article.summary}
            </p>
            
            {/* Context Notice */}
            <p className="text-[11px] text-brand-dark/50 mt-6 bg-brand-alt border border-black/5 p-4 rounded-xl leading-relaxed italic">
              Respecting publisher intellectual properties and fair use guidelines, NewsBD Hub acts purely as a headline aggregator. Full coverage, interactive comments, and rich graphics reside directly on the publisher's platform.
            </p>
          </div>
        </div>

        {/* Footer controls */}
        <div className="px-6 py-4 md:px-8 bg-brand-alt border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-b-2xl flex-shrink-0" id="modal-footer">
          {/* Share links */}
          <div className="flex items-center gap-2.5" id="modal-share-wrapper">
            <span className="text-[10px] font-black text-brand-dark/40 uppercase tracking-widest flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-brand-green" /> Share
            </span>
            <button
              onClick={handleCopyLink}
              className={`p-2 rounded-lg border border-black/10 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs ${copied ? 'bg-brand-green text-white border-brand-green' : 'bg-white text-brand-dark hover:bg-brand-alt'}`}
              title="Copy URL"
              id="modal-copy-link-btn"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Clipboard className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <a
              href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(article.url)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white border border-black/10 hover:bg-brand-alt rounded-lg text-xs font-bold text-brand-dark transition-colors cursor-pointer shadow-xs"
              id="modal-share-facebook"
            >
              Facebook
            </a>
          </div>

          {/* Outbound Link */}
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center px-5 py-3 bg-brand-green hover:bg-[#005A4E]/95 text-white font-black text-xs rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 uppercase tracking-widest cursor-pointer"
            id="modal-outbound-link"
          >
            Read Full Coverage <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
