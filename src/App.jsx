import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SiteProvider, useSite } from './context/SiteContext';
import { Header, Footer } from './components/Layout';
import { ProductModal } from './components/ProductModal';
import { AIAssistant } from './components/AIAssistant';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CataloguePage } from './pages/CataloguePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function AppShell() {
  const { activePage, toast } = useSite();

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <AboutPage />;
      case 'catalogue':
        return <CataloguePage />;
      case 'projects':
        return <ProjectsPage />;
      case 'blog':
        return <BlogPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      {activePage !== 'admin' && <Footer />}
      <ProductModal />
      <AIAssistant />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 rounded-full bg-navy text-white text-xs font-bold shadow-2xl border border-gold/40 flex items-center gap-2 animate-fade-in-up">
          <CheckCircle2 className="w-4 h-4 text-tealbrand-light shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <AppShell />
    </SiteProvider>
  );
}
