import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_DATA } from '../data/initialData';
import { classifyEnquiry, summarizeEnquiry } from '../utils/aiHelpers';

const STORAGE_KEY = 'studio_craft_dynamic_demo_v1';

const SiteContext = createContext(null);

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...INITIAL_DATA,
        ...parsed,
        company: { ...INITIAL_DATA.company, ...(parsed.company || {}) },
        analytics: { ...INITIAL_DATA.analytics, ...(parsed.analytics || {}) },
      };
    }
  } catch (e) {
    console.warn('Could not read saved demo data:', e);
  }
  return INITIAL_DATA;
}

export function SiteProvider({ children }) {
  const [data, setData] = useState(loadState);
  const [activePage, setActivePage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not persist demo data:', e);
    }
  }, [data]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3200);
  }, []);

  const navigate = useCallback((page, opts = {}) => {
    setActivePage(page);
    if (opts.category) {
      // handled via sessionStorage hint if catalogue mounts
      window.__SC_INITIAL_CAT__ = opts.category;
    }
    setData((prev) => ({
      ...prev,
      analytics: { ...prev.analytics, pageViews: prev.analytics.pageViews + 1 },
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openProduct = useCallback((productId) => {
    setSelectedProductId(productId);
    setData((prev) => ({
      ...prev,
      analytics: { ...prev.analytics, productViews: prev.analytics.productViews + 1 },
    }));
  }, []);

  const trackWhatsAppClick = useCallback((customMessage) => {
    setData((prev) => ({
      ...prev,
      analytics: { ...prev.analytics, whatsappClicks: prev.analytics.whatsappClicks + 1 },
    }));
    const phone = data.company.whatsapp.replace(/\D/g, '');
    const msg = encodeURIComponent(
      customMessage || `Hello ${data.company.name}, I would like to enquire about your furniture collection.`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
  }, [data.company.name, data.company.whatsapp]);

  const trackAIChat = useCallback(() => {
    setData((prev) => ({
      ...prev,
      analytics: { ...prev.analytics, aiChats: prev.analytics.aiChats + 1 },
    }));
  }, []);

  const addEnquiry = useCallback((entry) => {
    const classification = classifyEnquiry({
      message: entry.message,
      subject: entry.product,
      quantity: entry.quantity,
      category: entry.category,
    });
    const summary = summarizeEnquiry(entry);
    const now = new Date();
    const timestamp = now.toLocaleString('en-IN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newEnq = {
      id: `enq-${Date.now().toString().slice(-5)}`,
      name: entry.name || 'Website Visitor',
      phone: entry.phone || '',
      email: entry.email || '',
      city: entry.city || '',
      product: entry.product || 'General Enquiry',
      quantity: entry.quantity || '1',
      message: entry.message || '',
      source: entry.source || 'Contact Form',
      aiTag: classification.tag,
      aiPriority: classification.priority,
      aiSummary: summary,
      status: 'New',
      createdAt: timestamp,
    };

    setData((prev) => ({
      ...prev,
      enquiries: [newEnq, ...prev.enquiries],
    }));

    showToast(`Enquiry logged & auto-tagged as "${classification.tag}" for Sales Team.`);
    return newEnq;
  }, [showToast]);

  const updateEnquiryStatus = useCallback((id, status) => {
    setData((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
    showToast(`Lead status updated to ${status}`);
  }, [showToast]);

  const deleteEnquiry = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    }));
    showToast('Enquiry removed');
  }, [showToast]);

  const updateCompany = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      company: { ...prev.company, ...patch },
    }));
    showToast('Website settings & banners saved live!');
  }, [showToast]);

  const saveProduct = useCallback((product) => {
    setData((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      const nextProducts = exists
        ? prev.products.map((p) => (p.id === product.id ? product : p))
        : [{ ...product, id: `prod-${Date.now()}` }, ...prev.products];
      return { ...prev, products: nextProducts };
    });
    showToast(product.id ? 'Product updated live on website!' : 'New product published live!');
  }, [showToast]);

  const deleteProduct = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    showToast('Product deleted from catalogue');
  }, [showToast]);

  const addCategory = useCallback((cat) => {
    setData((prev) => {
      if (prev.categories.some((c) => c.id.toLowerCase() === cat.id.toLowerCase())) {
        return prev;
      }
      return { ...prev, categories: [...prev.categories, cat] };
    });
    showToast(`Category "${cat.id}" added!`);
  }, [showToast]);

  const deleteCategory = useCallback((catId) => {
    setData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== catId),
    }));
    showToast('Category removed');
  }, [showToast]);

  const saveProject = useCallback((project) => {
    setData((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      const nextProjects = exists
        ? prev.projects.map((p) => (p.id === project.id ? project : p))
        : [{ ...project, id: `proj-${Date.now()}` }, ...prev.projects];
      return { ...prev, projects: nextProjects };
    });
    showToast('Portfolio project saved live!');
  }, [showToast]);

  const deleteProject = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    showToast('Project removed');
  }, [showToast]);

  const saveBlog = useCallback((blog) => {
    setData((prev) => {
      const exists = prev.blogs.some((b) => b.id === blog.id);
      const nextBlogs = exists
        ? prev.blogs.map((b) => (b.id === blog.id ? blog : b))
        : [{ ...blog, id: `blog-${Date.now()}` }, ...prev.blogs];
      return { ...prev, blogs: nextBlogs };
    });
    showToast('Blog article published live!');
  }, [showToast]);

  const deleteBlog = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      blogs: prev.blogs.filter((b) => b.id !== id),
    }));
    showToast('Blog removed');
  }, [showToast]);

  const saveTestimonial = useCallback((t) => {
    setData((prev) => {
      const exists = prev.testimonials.some((item) => item.id === t.id);
      const next = exists
        ? prev.testimonials.map((item) => (item.id === t.id ? t : item))
        : [{ ...t, id: `test-${Date.now()}` }, ...prev.testimonials];
      return { ...prev, testimonials: next };
    });
    showToast('Testimonial saved live!');
  }, [showToast]);

  const deleteTestimonial = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
    showToast('Testimonial removed');
  }, [showToast]);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(INITIAL_DATA);
    showToast('Demo website restored to default showcase state!');
  }, [showToast]);

  const selectedProduct = data.products.find((p) => p.id === selectedProductId) || null;

  return (
    <SiteContext.Provider
      value={{
        ...data,
        activePage,
        navigate,
        selectedProduct,
        openProduct,
        closeProduct: () => setSelectedProductId(null),
        assistantOpen,
        setAssistantOpen,
        trackWhatsAppClick,
        trackAIChat,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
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
        resetDemoData,
        toast,
        showToast,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
