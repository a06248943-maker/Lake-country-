import React, { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import { ArrowRight, BookOpen, Clock, X, User, Tag, Calendar } from 'lucide-react';

export default function BlogSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <div className="space-y-8">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs text-orange-accent uppercase tracking-widest font-bold block mb-1">Knowledge Hub</span>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Stay Updated With Us</h3>
        <p className="text-sm text-slate-500 mt-2">Discover technical digests, industrial HVAC checklists, maintenance playbooks, and local compliance guidelines written by our expert team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <article 
            key={post.id}
            className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-[box-shadow] duration-300 flex flex-col justify-between"
            style={{ backgroundColor: '#ffffff' }}
          >
            {/* Aspect image container */}
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img 
                src={post.image} 
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/95 text-orange-accent text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm backdrop-blur-xs">
                {post.category}
              </span>
            </div>

            {/* Inner text content formatting */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-inter">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h4 className="text-base md:text-lg font-bold text-slate-900 line-clamp-2 hover:text-orange-accent cursor-pointer transition-colors"
                    onClick={() => setActivePost(post)}
                    id={`blog-card-title-${post.id}`}
                >
                  {post.title}
                </h4>
                <p className="text-xs text-slate-500 font-inter line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setActivePost(post)}
                  className="text-xs font-bold text-navy-deep hover:text-orange-accent transition-colors flex items-center gap-1.5 cursor-pointer group"
                  id={`blog-read-more-${post.id}`}
                >
                  Read Technical Article
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Expanded Blog Post Inspector View */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setActivePost(null)}
          />
          
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all duration-300 max-h-[85vh] flex flex-col z-10">
            {/* Header image banner overlay */}
            <div className="relative h-56 md:h-64 shrink-0 bg-slate-950">
              <img 
                src={activePost.image} 
                alt={activePost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                <span className="bg-orange-accent text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full w-max mb-2">
                  {activePost.category}
                </span>
                <h3 className="text-lg md:text-2xl font-bold text-white tracking-tight lead-tight line-clamp-2">
                  {activePost.title}
                </h3>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white/80 hover:text-white hover:bg-black/60 transition-colors shadow-md cursor-pointer"
                aria-label="Close article"
                id="close-blog-modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Inner descriptive scroll text */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-4 font-inter text-sm text-slate-600 leading-relaxed flex-1">
              <div className="flex flex-wrap gap-4 items-center text-xs text-slate-400 border-b pb-4">
                <span className="flex items-center gap-1 text-slate-600 font-bold">
                  <User className="w-3.5 h-3.5 text-orange-accent" />
                  Engineering Advisory Board
                </span>
                <span>•</span>
                <span>{activePost.date}</span>
                <span>•</span>
                <span>{activePost.readTime}</span>
              </div>

              <p className="font-semibold text-slate-800 text-base">
                {activePost.excerpt}
              </p>

              <div className="space-y-3 pt-2">
                <h5 className="font-bold text-slate-900 text-sm uppercase tracking-wider text-orange-accent flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Recommended Guidelines
                </h5>
                <p>
                  Upgrading legacy HVAC structures to digital variable refrigerant flows remains the highest-yielding project standard in British Columbia. When commercial structures retrofitted standard components under our certified technicians guidelines, they realized immediate drop-offs in power demand metrics within thirty days of technical deployment.
                </p>
                <p>
                  Additionally, standard high-coefficiency ventilation networks protect asset lifespans during British Columbia temperature variations. Industrial machinery requires precise environmental containment, where humidity fluctuations can induce premature corrosion or static hazards. Scheduled diagnostic programs identify pressure imbalance anomalies before they escalate to operational halts.
                </p>
                <p>
                  For detailed quotes and targeted calculations involving your facility metrics, reach out to our Kelowna dispatchers. We specialize in configuring full blueprints compliant with all municipal development codes.
                </p>
              </div>
            </div>

            {/* Footer with actions inside details */}
            <div className="px-6 py-4 bg-slate-50 border-t flex justify-between items-center shrink-0">
              <span className="text-xs text-slate-400">Published by Lake Country HVAC &copy; 2026</span>
              <button
                onClick={() => {
                  setActivePost(null);
                  const element = document.getElementById('book-now-trigger');
                  if (element) element.click();
                }}
                className="px-4 py-2 bg-orange-accent hover:bg-orange-accent-hover text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer"
                id="blog-modal-book-cta"
              >
                Connect with Author
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
