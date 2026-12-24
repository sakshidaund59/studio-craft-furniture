import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageCircle, ShieldCheck, CheckCircle2, ArrowRight, Bot } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { buildAssistantReply, formatINR } from '../utils/aiHelpers';

export function AIAssistant() {
  const {
    company,
    products,
    projects,
    activePage,
    assistantOpen,
    setAssistantOpen,
    openProduct,
    addEnquiry,
    trackAIChat,
    trackWhatsAppClick,
    navigate,
  } = useSite();

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Namaskar! I am the ${company.name} AI Website Assistant.\n\nI answer using verified company & catalogue data in English, Hindi, or Marathi — and forward custom/bulk enquiries straight to our Sales Team.`,
      suggestions: [
        'Do you manufacture customized office tables?',
        'Mala office sathi 20 chairs pahijet, Nashik delivery',
        'Show living room sofas',
        'Where is your showroom?',
      ],
      matchedProducts: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [leadDraft, setLeadDraft] = useState(null);
  const [leadForm, setLeadForm] = useState({ name: '', phone: '' });
  const [leadSaved, setLeadSaved] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, leadDraft, assistantOpen]);

  const sendMessage = (textOverride) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;

    setInput('');
    setLeadSaved(false);
    trackAIChat();

    const userMsg = { role: 'user', text };
    const reply = buildAssistantReply(text, { company, products, projects });

    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        role: 'bot',
        text: reply.text,
        suggestions: reply.suggestions || [],
        matchedProducts: reply.matchedProducts || [],
      },
    ]);

    if (reply.shouldCaptureLead && reply.leadDraft) {
      setLeadDraft(reply.leadDraft);
    }
    if (reply.navigateTo) {
      setTimeout(() => navigate(reply.navigateTo), 900);
    }
  };

  const submitLead = (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) return;
    addEnquiry({
      name: leadForm.name,
      phone: leadForm.phone,
      city: leadDraft?.city || '',
      product: leadDraft?.product || 'AI Assistant Enquiry',
      quantity: leadDraft?.quantity || '1',
      message: leadDraft?.message || 'Captured via AI Website Assistant',
      source: 'AI Website Assistant',
    });
    setLeadSaved(true);
    setLeadDraft(null);
    setLeadForm({ name: '', phone: '' });
    setMessages((prev) => [
      ...prev,
      {
        role: 'bot',
        text: 'Enquiry Logged Automatically → Sales Notified! Open the Admin Panel anytime to see how AI auto-tagged and summarized your lead.',
        suggestions: ['Show Office Furniture', 'Where is your showroom?'],
        matchedProducts: [],
      },
    ]);
  };

  return (
    <>
      {/* Floating Launcher Buttons (hidden on Admin panel so buttons never overlap controls) */}
      {activePage !== 'admin' && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5">
          {!assistantOpen && (
            <>
              <button
                onClick={() => trackWhatsAppClick()}
                className="group flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-tealbrand hover:bg-tealbrand-dark text-white text-xs font-bold shadow-lg transition-all"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>
              <button
                onClick={() => setAssistantOpen(true)}
                className="animate-pulse-ring flex items-center gap-2 sm:gap-2.5 pl-3 pr-4 sm:pl-4 sm:pr-5 py-3 sm:py-3.5 rounded-full bg-navy hover:bg-navy-light text-white shadow-2xl border border-gold/40 transition-all group"
              >
                <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-gold" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs font-extrabold">AI Assistant</div>
                  <div className="hidden sm:block text-[10px] text-tealbrand-light font-medium">Ask in EN / HI / MR</div>
                </div>
              </button>
            </>
          )}
        </div>
      )}

      {/* Chat Drawer */}
      {assistantOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[600px] max-h-[84vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-navy px-5 py-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-tealbrand/20 border border-tealbrand/40 flex items-center justify-center">
                <Bot className="w-5 h-5 text-tealbrand-light" />
              </div>
              <div>
                <div className="font-bold text-sm flex items-center gap-2">
                  AI Website Assistant
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-gold/20 text-gold font-bold uppercase tracking-wide">Demo</span>
                </div>
                <div className="text-[11px] text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Verified Catalogue · Sales Handover
                </div>
              </div>
            </div>
            <button
              onClick={() => setAssistantOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Workflow micro-strip */}
          <div className="bg-surface px-4 py-2 border-b border-slate-200/80 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-tealbrand" />
            Question → AI Reads Intent → Verified Info → CRM Lead
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/60">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                    m.role === 'user'
                      ? 'bg-tealbrand text-white rounded-br-sm font-medium'
                      : 'bg-white text-navy border border-slate-200/80 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>

                {/* Matched verified products */}
                {m.matchedProducts?.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-1.5">
                    {m.matchedProducts.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setAssistantOpen(false);
                          openProduct(p.id);
                        }}
                        className="w-full flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200 hover:border-tealbrand transition-colors text-left shadow-sm"
                      >
                        <img src={p.image} alt={p.name} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-navy truncate">{p.name}</div>
                          <div className="text-[10px] text-tealbrand font-semibold">{p.showPrice ? formatINR(p.price) : 'Price on Enquiry'}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Quick suggestion chips on last bot message */}
                {m.role === 'bot' && idx === messages.length - 1 && m.suggestions?.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="px-2.5 py-1.5 rounded-full bg-white border border-tealbrand/30 text-tealbrand-dark hover:bg-tealbrand hover:text-white text-[10px] font-semibold transition-colors text-left"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Automatic Sales Lead Capture Card */}
            {leadDraft && !leadSaved && (
              <form
                onSubmit={submitLead}
                className="p-3.5 rounded-2xl bg-navy text-white space-y-2.5 shadow-lg border border-gold/40"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-gold uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Log Lead to Sales Team
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Summary ready: <span className="text-white font-semibold">{leadDraft.product}</span>
                  {leadDraft.quantity ? ` · Qty ${leadDraft.quantity}` : ''}
                  {leadDraft.city ? ` · ${leadDraft.city}` : ''}
                </p>
                <input
                  required
                  placeholder="Your Name"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/60"
                />
                <input
                  required
                  placeholder="Phone / WhatsApp Number"
                  value={leadForm.phone}
                  onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/60"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl bg-tealbrand hover:bg-tealbrand-light text-white text-xs font-bold transition-colors"
                  >
                    Confirm & Notify Sales
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeadDraft(null)}
                    className="px-3 py-2 rounded-xl bg-white/10 text-slate-300 text-xs font-semibold hover:bg-white/20"
                  >
                    Skip
                  </button>
                </div>
              </form>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in English, Hindi or Marathi..."
              className="flex-1 px-4 py-2.5 rounded-full bg-surface border border-slate-200 text-xs text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-navy hover:bg-tealbrand text-white flex items-center justify-center transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
