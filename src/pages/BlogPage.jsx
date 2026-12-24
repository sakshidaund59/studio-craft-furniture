import React, { useState } from 'react';
import { BookOpen, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function BlogPage() {
  const { blogs, navigate } = useSite();
  const [activeBlogId, setActiveBlogId] = useState(null);

  const activeBlog = blogs.find((b) => b.id === activeBlogId);

  if (activeBlog) {
    return (
      <div className="bg-surface min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => setActiveBlogId(null)}
            className="inline-flex items-center gap-2 text-xs font-bold text-navy hover:text-tealbrand mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Articles
          </button>

          <article className="bg-white rounded-3xl overflow-hidden shadow-elevated border border-slate-200">
            <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-72 sm:h-96 object-cover" />
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-tealbrand mb-3">
                <span className="px-3 py-1 rounded-full bg-tealbrand/10">{activeBlog.category}</span>
                <span className="text-slate-400">{activeBlog.date}</span>
                <span className="text-slate-400 inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeBlog.readTime}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                {activeBlog.title}
              </h1>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {activeBlog.content}
              </div>
              <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500">Have a furniture project in mind?</span>
                <button
                  onClick={() => navigate('contact')}
                  className="px-5 py-2.5 rounded-full bg-navy hover:bg-tealbrand text-white text-xs font-bold transition-colors"
                >
                  Talk to Our Team
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen">
      <section className="bg-navy text-white py-14 arch-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold mb-2">
            <BookOpen className="w-3.5 h-3.5" /> Design & Manufacturing Insights
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">Guides & Blog</h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Publish new articles in seconds using the built-in AI Content Writing Assistant inside the Admin Panel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-card hover:shadow-elevated transition-all flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[11px] font-bold text-tealbrand mb-2">
                  <span>{blog.category}</span>
                  <span className="text-slate-400">{blog.date}</span>
                </div>
                <h2 className="text-lg font-extrabold text-navy leading-snug mb-2">
                  {blog.title}
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed mb-5 flex-1">{blog.excerpt}</p>
                <button
                  onClick={() => setActiveBlogId(blog.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-tealbrand transition-colors self-start"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
