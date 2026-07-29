import React, { useState } from 'react';
import { PageRoute, SolarBundle } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AiChatAgent } from './components/AiChatAgent';

import { HomeView } from './views/HomeView';
import { SolutionsView } from './views/SolutionsView';
import { BundleDetailView } from './views/BundleDetailView';
import { WhySolarKitView } from './views/WhySolarKitView';
import { HowItWorksView } from './views/HowItWorksView';
import { FAQView } from './views/FAQView';
import { KnowledgeView } from './views/KnowledgeView';
import { ContactView } from './views/ContactView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedBundle, setSelectedBundle] = useState<SolarBundle | null>(null);

  const handleNavigate = (page: PageRoute, targetTier?: string) => {
    setCurrentPage(page);
    if (targetTier) {
      setSelectedTier(targetTier);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBundleDetails = (bundle: SolarBundle) => {
    setSelectedBundle(bundle);
    setCurrentPage('bundle-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#F2F0EC] flex flex-col justify-between selection:bg-[#FF3B1F] selection:text-white font-body antialiased">
      
      {/* Top Sticky Header */}
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView 
            onNavigate={handleNavigate} 
            onOpenVideoModal={handleOpenBundleDetails}
          />
        )}

        {currentPage === 'solutions' && (
          <SolutionsView 
            initialTier={selectedTier} 
            onOpenVideoModal={handleOpenBundleDetails}
          />
        )}

        {currentPage === 'bundle-detail' && selectedBundle && (
          <BundleDetailView
            bundle={selectedBundle}
            onNavigate={handleNavigate}
            onSelectBundle={handleOpenBundleDetails}
          />
        )}

        {currentPage === 'why-solarkit' && (
          <WhySolarKitView />
        )}

        {currentPage === 'how-it-works' && (
          <HowItWorksView />
        )}

        {currentPage === 'faq' && (
          <FAQView />
        )}

        {currentPage === 'knowledge' && (
          <KnowledgeView />
        )}

        {currentPage === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Inbuilt AI Chat Agent (Navigates site & answers solar questions) */}
      <AiChatAgent 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBundleDetails={handleOpenBundleDetails}
      />

      {/* Floating Sticky WhatsApp Button */}
      <FloatingWhatsApp currentBundleName={selectedBundle?.name} />

    </div>
  );
}
