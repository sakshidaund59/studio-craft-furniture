import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  BookOpen,
  Inbox,
  Settings,
  Plus,
  Pencil,
  Trash2,
  Sparkles,
  Eye,
  MessageCircle,
  Bot,
  RotateCcw,
  ExternalLink,
  Upload,
  Star,
  Check,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { formatINR, generateAIProductDescription, generateAIBlogContent } from '../utils/aiHelpers';

const PRESET_IMAGES = [
  { label: 'Living Room Sofa', url: '/images/hero-living-room.jpg' },
  { label: 'Office Chair', url: '/images/office-chair.jpg' },
  { label: 'Executive Desk', url: '/images/executive-desk.jpg' },
  { label: 'Boardroom Table', url: '/images/conference-table.jpg' },
  { label: 'Sliding Wardrobe', url: '/images/modular-wardrobe.jpg' },
  { label: 'Bedroom Suite', url: '/images/bedroom-after.jpg' },
  { label: 'Workshop Floor', url: '/images/workshop-factory.jpg' },
];

const EMPTY_PRODUCT = {
  id: '',
  name: '',
  category: 'Office Furniture',
  price: '',
  showPrice: true,
  dimensions: '',
  material: '',
  finish: '',
  leadTime: '10–14 Business Days',
  warranty: '5 Years',
  availability: 'In Stock',
  featured: false,
  newArrival: true,
  image: '/images/office-chair.jpg',
  description: '',
};

export function AdminPage() {
  const {
    company,
    categories,
    products,
    projects,
    blogs,
    testimonials,
    enquiries,
    analytics,
    navigate,
    updateCompany,
    saveProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    saveProject,
    deleteProject,
    saveBlog,
    deleteBlog,
    saveTestimonial,
    deleteTestimonial,
    updateEnquiryStatus,
    deleteEnquiry,
    trackWhatsAppClick,
    resetDemoData,
    showToast,
  } = useSite();

  const [tab, setTab] = useState('overview');
  const [prodForm, setProdForm] = useState(null);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [projForm, setProjForm] = useState(null);
  const [blogForm, setBlogForm] = useState(null);
  const [testForm, setTestForm] = useState({ name: '', role: '', quote: '', rating: 5 });
  const [settingsForm, setSettingsForm] = useState(company);
  const [enqFilter, setEnqFilter] = useState('All');

  const tabs = [
    { id: 'overview', label: 'Analytics', icon: LayoutDashboard },
    { id: 'enquiries', label: 'Enquiries & AI Leads', icon: Inbox, badge: enquiries.filter((e) => e.status === 'New').length },
    { id: 'products', label: 'Products & Prices', icon: Package },
    { id: 'projects', label: 'Projects & Categories', icon: FolderKanban },
    { id: 'content', label: 'Blogs & Reviews', icon: BookOpen },
    { id: 'settings', label: 'Banners & Settings', icon: Settings },
  ];

  // Lead Tag breakdown
  const tagCounts = enquiries.reduce((acc, e) => {
    acc[e.aiTag] = (acc[e.aiTag] || 0) + 1;
    return acc;
  }, {});

  const handleImageUpload = (e, onDone) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onDone(reader.result);
      showToast('Custom photo uploaded locally for this demo!');
    };
    reader.readAsDataURL(file);
  };

  const statusBadge = {
    New: 'bg-tealbrand/15 text-tealbrand-dark',
    Contacted: 'bg-blue-100 text-blue-800',
    'Quotation Sent': 'bg-gold/25 text-amber-900',
    Won: 'bg-emerald-100 text-emerald-800',
  };

  const tagBadge = {
    'Bulk B2B': 'bg-navy text-gold',
    'Custom Order': 'bg-purple-100 text-purple-800',
    'Showroom Visit': 'bg-amber-100 text-amber-900',
    Retail: 'bg-tealbrand/15 text-tealbrand-dark',
    Support: 'bg-rose-100 text-rose-800',
    General: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="bg-surface min-h-screen">
      {/* Top Admin Header */}
      <div className="bg-navy text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/20 text-gold text-[10px] font-bold uppercase tracking-wider mb-1.5">
              Zero-Code Dynamic Admin Panel · Live Demo
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {company.name} Control Center
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Any edit you make updates the public website instantly (saved in browser localStorage).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Live Site
            </button>
            <button
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 text-xs font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Demo
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto pb-0">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'border-gold text-gold bg-white/5'
                    : 'border-transparent text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
                {t.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-tealbrand text-white text-[10px]">
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* === OVERVIEW / ANALYTICS === */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Website Page Views', value: analytics.pageViews.toLocaleString(), sub: 'Live demo counter', icon: Eye, color: 'text-navy' },
                { label: 'Product Views', value: analytics.productViews.toLocaleString(), sub: 'Catalogue opens', icon: Package, color: 'text-tealbrand-dark' },
                { label: 'WhatsApp Clicks', value: analytics.whatsappClicks.toLocaleString(), sub: 'Direct enquiry CTAs', icon: MessageCircle, color: 'text-emerald-700' },
                { label: 'AI Assistant Chats', value: analytics.aiChats.toLocaleString(), sub: '24×7 automated replies', icon: Bot, color: 'text-gold-dark' },
              ].map((kpi, i) => {
                const Icon = kpi.icon;
                return (
                  <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-card">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-slate-500">{kpi.label}</span>
                      <Icon className={`w-4 h-4 ${kpi.color}`} />
                    </div>
                    <div className={`text-3xl font-extrabold ${kpi.color}`}>{kpi.value}</div>
                    <div className="text-[11px] text-slate-400 mt-1">{kpi.sub}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* AI Enquiry Classification Breakdown */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card">
                <div className="flex items-center gap-2 mb-5">
                  <Sparkles className="w-4 h-4 text-tealbrand" />
                  <h3 className="font-extrabold text-navy text-base">AI Lead Classification Breakdown</h3>
                </div>
                <div className="space-y-4">
                  {Object.entries(tagCounts).map(([tag, count]) => {
                    const pct = Math.round((count / Math.max(1, enquiries.length)) * 100);
                    return (
                      <div key={tag}>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="text-navy">{tag}</span>
                          <span className="text-slate-500">{count} leads ({pct}%)</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-surface overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-navy to-tealbrand" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <button onClick={() => setTab('enquiries')} className="mt-6 text-xs font-bold text-tealbrand hover:text-navy">
                  Manage All {enquiries.length} Enquiries →
                </button>
              </div>

              {/* Category Inventory Summary */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card">
                <h3 className="font-extrabold text-navy text-base mb-5">Catalogue Mix by Category</h3>
                <div className="space-y-3.5">
                  {categories.map((cat) => {
                    const count = products.filter((p) => p.category === cat.id).length;
                    const pct = Math.round((count / Math.max(1, products.length)) * 100);
                    return (
                      <div key={cat.id}>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="text-slate-700">{cat.id}</span>
                          <span className="text-navy">{count} items</span>
                        </div>
                        <div className="h-2 rounded-full bg-surface overflow-hidden">
                          <div className="h-full rounded-full bg-gold" style={{ width: `${Math.max(8, pct)}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-5 p-3.5 rounded-xl bg-navy/5 text-[11px] text-slate-600">
                  <strong>Illustrative Demo Metrics:</strong> Counters update live as you browse products, click WhatsApp, or chat with the AI Assistant.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === ENQUIRIES & AI LEADS === */}
        {tab === 'enquiries' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-navy">Enquiries & AI-Classified CRM Leads</h2>
                <p className="text-xs text-slate-500">Auto-tagged with 2-line briefs from Contact Forms, Product Quotes & AI Website Assistant.</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'New', 'Contacted', 'Quotation Sent', 'Won'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setEnqFilter(st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      enqFilter === st ? 'bg-navy text-white' : 'bg-white text-slate-600 border border-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {enquiries
                .filter((e) => enqFilter === 'All' || e.status === enqFilter)
                .map((enq) => (
                  <div key={enq.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-card">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-navy text-base">{enq.name}</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${tagBadge[enq.aiTag] || 'bg-slate-100'}`}>
                            AI Tag: {enq.aiTag}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${enq.aiPriority === 'High' ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-600'}`}>
                            {enq.aiPriority} Priority
                          </span>
                          <span className="text-[11px] text-slate-400">via {enq.source} · {enq.createdAt}</span>
                        </div>

                        <div className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                          <span><strong>Phone:</strong> {enq.phone || '—'}</span>
                          <span><strong>City:</strong> {enq.city || '—'}</span>
                          <span><strong>Product:</strong> {enq.product} (Qty: {enq.quantity})</span>
                        </div>

                        <div className="p-3 rounded-xl bg-tealbrand/5 border border-tealbrand/20 text-xs text-navy">
                          <span className="font-extrabold text-tealbrand-dark inline-flex items-center gap-1 mr-1.5">
                            <Sparkles className="w-3.5 h-3.5" /> AI 2-Line Brief:
                          </span>
                          {enq.aiSummary}
                        </div>
                      </div>

                      <div className="flex flex-wrap lg:flex-col items-center lg:items-end gap-2 shrink-0">
                        <select
                          value={enq.status}
                          onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 focus:outline-none ${statusBadge[enq.status] || 'bg-white'}`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Quotation Sent">Quotation Sent</option>
                          <option value="Won">Won</option>
                        </select>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              trackWhatsAppClick(
                                `Namaskar ${enq.name}, following up on your ${company.name} enquiry for ${enq.product} (Qty: ${enq.quantity}).`
                              )
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-tealbrand text-white text-xs font-bold hover:bg-tealbrand-dark"
                          >
                            <MessageCircle className="w-3.5 h-3.5" /> Reply
                          </button>
                          <button
                            onClick={() => deleteEnquiry(enq.id)}
                            className="p-1.5 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200"
                            title="Delete lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* === PRODUCTS & PRICING === */}
        {tab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-navy">Dynamic Product Catalogue ({products.length})</h2>
                <p className="text-xs text-slate-500">Add new products, change prices, upload photos, or generate descriptions with AI.</p>
              </div>
              <button
                onClick={() => setProdForm({ ...EMPTY_PRODUCT, category: categories[0]?.id || 'Office Furniture' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tealbrand hover:bg-tealbrand-dark text-white text-xs font-bold shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add New Product
              </button>
            </div>

            {/* Product Editor Form */}
            {prodForm && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveProduct({
                    ...prodForm,
                    price: prodForm.price === '' ? null : Number(prodForm.price),
                  });
                  setProdForm(null);
                }}
                className="bg-white rounded-3xl p-6 border-2 border-tealbrand/40 shadow-elevated space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-navy text-lg">
                    {prodForm.id ? 'Edit Product' : 'Create New Product'}
                  </h3>
                  <button type="button" onClick={() => setProdForm(null)} className="p-1.5 rounded-full hover:bg-slate-100">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <input
                    required
                    placeholder="Product Name *"
                    value={prodForm.name}
                    onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  />
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.id}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Price in ₹ (leave blank = Enquiry)"
                    value={prodForm.price ?? ''}
                    onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  />
                  <input
                    placeholder="Dimensions (e.g. 180 × 80 × 75 cm)"
                    value={prodForm.dimensions}
                    onChange={(e) => setProdForm({ ...prodForm, dimensions: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  />
                  <input
                    placeholder="Material (e.g. Solid Walnut Veneer)"
                    value={prodForm.material}
                    onChange={(e) => setProdForm({ ...prodForm, material: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  />
                  <input
                    placeholder="Finish (e.g. Matte Walnut)"
                    value={prodForm.finish}
                    onChange={(e) => setProdForm({ ...prodForm, finish: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  />
                  <select
                    value={prodForm.availability}
                    onChange={(e) => setProdForm({ ...prodForm, availability: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Made to Order">Made to Order</option>
                    <option value="Custom Build">Custom Build</option>
                  </select>
                  <select
                    value={prodForm.image}
                    onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  >
                    {PRESET_IMAGES.map((img) => (
                      <option key={img.url} value={img.url}>Preset: {img.label}</option>
                    ))}
                  </select>
                  <label className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-tealbrand/50 bg-tealbrand/5 text-tealbrand-dark text-xs font-bold cursor-pointer hover:bg-tealbrand/10">
                    <Upload className="w-4 h-4" /> Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e, (url) => setProdForm((p) => ({ ...p, image: url })))}
                    />
                  </label>
                </div>

                {/* AI Content Writing Helper */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-navy">Product Description</label>
                    <button
                      type="button"
                      onClick={() =>
                        setProdForm({
                          ...prodForm,
                          description: generateAIProductDescription(prodForm),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-gold text-[11px] font-bold hover:bg-navy-light"
                    >
                      <Sparkles className="w-3 h-3" /> Generate with AI Writer
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={prodForm.description}
                    onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                    placeholder="Write or click 'Generate with AI Writer'..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-surface text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-5 text-xs font-bold text-navy">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodForm.showPrice}
                      onChange={(e) => setProdForm({ ...prodForm, showPrice: e.target.checked })}
                      className="accent-tealbrand"
                    />
                    Show Price Publicly
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodForm.featured}
                      onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })}
                      className="accent-tealbrand"
                    />
                    Featured on Home
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodForm.newArrival}
                      onChange={(e) => setProdForm({ ...prodForm, newArrival: e.target.checked })}
                      className="accent-tealbrand"
                    />
                    Mark as New Arrival
                  </label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" className="px-6 py-2.5 rounded-full bg-navy text-white text-xs font-bold hover:bg-tealbrand inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Save & Publish Live
                  </button>
                  <button type="button" onClick={() => setProdForm(null)} className="px-5 py-2.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Product List Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-4">Product</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Price</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Badges</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-11 h-11 rounded-lg object-cover shrink-0 bg-slate-100" />
                            <span className="font-bold text-navy">{p.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{p.category}</td>
                        <td className="py-3 px-4 font-bold text-navy">{p.showPrice ? formatINR(p.price) : 'On Enquiry'}</td>
                        <td className="py-3 px-4 text-slate-600">{p.availability}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-1">
                            {p.featured && <span className="px-2 py-0.5 rounded bg-navy/10 text-navy font-bold text-[10px]">Featured</span>}
                            {p.newArrival && <span className="px-2 py-0.5 rounded bg-gold/25 text-amber-900 font-bold text-[10px]">New</span>}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex gap-1.5">
                            <button
                              onClick={() => setProdForm({ ...p, price: p.price ?? '' })}
                              className="p-2 rounded-lg bg-surface hover:bg-navy hover:text-white transition-colors"
                              title="Edit"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="p-2 rounded-lg bg-surface hover:bg-rose-600 hover:text-white transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* === PROJECTS & CATEGORIES === */}
        {tab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Categories */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
              <h3 className="font-extrabold text-navy text-lg">Manage Categories</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCatName.trim()) return;
                  addCategory({
                    id: newCatName.trim(),
                    desc: newCatDesc.trim() || 'Custom furniture collection',
                    image: '/images/hero-living-room.jpg',
                  });
                  setNewCatName('');
                  setNewCatDesc('');
                }}
                className="space-y-2.5"
              >
                <input
                  placeholder="New Category (e.g. Dining Furniture)"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-xs"
                />
                <input
                  placeholder="Short description"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-xs"
                />
                <button type="submit" className="w-full py-2.5 rounded-xl bg-navy text-white text-xs font-bold hover:bg-tealbrand">
                  + Add Category
                </button>
              </form>
              <div className="divide-y divide-slate-100">
                {categories.map((c) => (
                  <div key={c.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-navy">{c.id}</div>
                      <div className="text-[11px] text-slate-400">{c.desc}</div>
                    </div>
                    <button onClick={() => deleteCategory(c.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-navy text-lg">Portfolio Projects ({projects.length})</h3>
                <button
                  onClick={() =>
                    setProjForm({
                      title: '',
                      category: 'Office Interiors',
                      location: 'Nashik',
                      year: '2026',
                      scope: '',
                      image: '/images/conference-table.jpg',
                      summary: '',
                      isBeforeAfter: false,
                    })
                  }
                  className="px-4 py-2 rounded-full bg-tealbrand text-white text-xs font-bold"
                >
                  + Add Project
                </button>
              </div>

              {projForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveProject(projForm);
                    setProjForm(null);
                  }}
                  className="p-4 rounded-2xl bg-surface border border-tealbrand/30 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input required placeholder="Project Title" value={projForm.title} onChange={(e) => setProjForm({ ...projForm, title: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                    <input placeholder="Location (e.g. Pune)" value={projForm.location} onChange={(e) => setProjForm({ ...projForm, location: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                    <select value={projForm.category} onChange={(e) => setProjForm({ ...projForm, category: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs">
                      <option>Office Interiors</option>
                      <option>Commercial</option>
                      <option>Residential</option>
                    </select>
                    <select value={projForm.image} onChange={(e) => setProjForm({ ...projForm, image: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs">
                      {PRESET_IMAGES.map((img) => <option key={img.url} value={img.url}>{img.label}</option>)}
                    </select>
                  </div>
                  <input placeholder="Scope (e.g. Conference Table · Workstations)" value={projForm.scope} onChange={(e) => setProjForm({ ...projForm, scope: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                  <textarea rows={2} placeholder="Project summary..." value={projForm.summary} onChange={(e) => setProjForm({ ...projForm, summary: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                  <div className="flex gap-2">
                    <button type="submit" className="px-4 py-2 rounded-full bg-navy text-white text-xs font-bold">Publish Project</button>
                    <button type="button" onClick={() => setProjForm(null)} className="px-4 py-2 rounded-full bg-white text-slate-500 text-xs font-bold border">Cancel</button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200">
                    <img src={p.image} alt={p.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-navy text-xs truncate">{p.title}</div>
                      <div className="text-[11px] text-slate-500">{p.category} · {p.location} · {p.year}</div>
                    </div>
                    <button onClick={() => deleteProject(p.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === BLOGS & TESTIMONIALS === */}
        {tab === 'content' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Blogs */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-navy text-lg">Blog Articles ({blogs.length})</h3>
                <button
                  onClick={() =>
                    setBlogForm({ title: '', category: 'Interior Tips', date: 'Dec 2026', readTime: '4 min read', image: '/images/hero-living-room.jpg', excerpt: '', content: '' })
                  }
                  className="px-4 py-2 rounded-full bg-tealbrand text-white text-xs font-bold"
                >
                  + New Blog
                </button>
              </div>

              {blogForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveBlog(blogForm);
                    setBlogForm(null);
                  }}
                  className="p-4 rounded-2xl bg-surface border border-tealbrand/30 space-y-3"
                >
                  <input required placeholder="Article Title" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                  <div className="flex flex-wrap gap-2 items-center justify-between">
                    <select value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs">
                      <option>Interior Tips</option>
                      <option>Office Planning</option>
                      <option>Craftsmanship</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const gen = generateAIBlogContent(blogForm);
                        setBlogForm({ ...blogForm, excerpt: gen.excerpt, content: gen.content });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy text-gold text-[11px] font-bold"
                    >
                      <Sparkles className="w-3 h-3" /> Auto-Draft with AI Writer
                    </button>
                  </div>
                  <input placeholder="Short Excerpt" value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                  <textarea rows={4} placeholder="Full article content..." value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs" />
                  <div className="flex gap-2">
                    <button type="submit" className="px-4 py-2 rounded-full bg-navy text-white text-xs font-bold">Publish Live</button>
                    <button type="button" onClick={() => setBlogForm(null)} className="px-4 py-2 rounded-full bg-white text-slate-500 text-xs font-bold border">Cancel</button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {blogs.map((b) => (
                  <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200">
                    <img src={b.image} alt={b.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-navy text-xs truncate">{b.title}</div>
                      <div className="text-[11px] text-slate-500">{b.category} · {b.date}</div>
                    </div>
                    <button onClick={() => deleteBlog(b.id)} className="p-1.5 text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
              <h3 className="font-extrabold text-navy text-lg">Testimonials ({testimonials.length})</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!testForm.name || !testForm.quote) return;
                  saveTestimonial(testForm);
                  setTestForm({ name: '', role: '', quote: '', rating: 5 });
                }}
                className="space-y-2.5"
              >
                <input required placeholder="Client Name" value={testForm.name} onChange={(e) => setTestForm({ ...testForm, name: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface border border-slate-200 text-xs" />
                <input placeholder="Role / City" value={testForm.role} onChange={(e) => setTestForm({ ...testForm, role: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface border border-slate-200 text-xs" />
                <textarea required rows={2} placeholder="Customer feedback quote..." value={testForm.quote} onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface border border-slate-200 text-xs" />
                <button type="submit" className="w-full py-2 rounded-xl bg-navy text-white text-xs font-bold hover:bg-tealbrand">
                  + Add Testimonial
                </button>
              </form>
              <div className="space-y-2.5">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-3 rounded-xl bg-surface border border-slate-200 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex gap-0.5 mb-1">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-gold text-gold" />
                        ))}
                      </div>
                      <div className="text-xs font-bold text-navy">{t.name}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{t.quote}</div>
                    </div>
                    <button onClick={() => deleteTestimonial(t.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === SITE SETTINGS & BANNERS === */}
        {tab === 'settings' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCompany(settingsForm);
            }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card max-w-4xl space-y-5"
          >
            <div>
              <h2 className="text-xl font-extrabold text-navy">Live Brand, Banner & Contact Settings</h2>
              <p className="text-xs text-slate-500 mt-1">
                Personalize this demo instantly with your client's actual company name before presenting!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy mb-1">Company / Brand Name</label>
                <input value={settingsForm.name} onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1">Hero Badge</label>
                <input value={settingsForm.heroBadge} onChange={(e) => setSettingsForm({ ...settingsForm, heroBadge: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-navy mb-1">Top Announcement Banner</label>
                <input value={settingsForm.promoBanner} onChange={(e) => setSettingsForm({ ...settingsForm, promoBanner: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-navy mb-1">Hero Headline</label>
                <input value={settingsForm.heroTitle} onChange={(e) => setSettingsForm({ ...settingsForm, heroTitle: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-navy mb-1">Hero Subtitle</label>
                <textarea rows={2} value={settingsForm.heroSubtitle} onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitle: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1">Phone Number</label>
                <input value={settingsForm.phone} onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1">WhatsApp Digits (with country code)</label>
                <input value={settingsForm.whatsapp} onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1">Email</label>
                <input value={settingsForm.email} onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1">Working Hours</label>
                <input value={settingsForm.hours} onChange={(e) => setSettingsForm({ ...settingsForm, hours: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-navy mb-1">Showroom / Factory Address</label>
                <input value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-slate-200 text-sm" />
              </div>
            </div>

            <button type="submit" className="px-7 py-3 rounded-full bg-tealbrand hover:bg-tealbrand-dark text-white font-bold text-sm shadow-sm">
              Save & Apply Changes Live
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
