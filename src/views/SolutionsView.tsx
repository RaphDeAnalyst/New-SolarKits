import React, { useState, useEffect } from 'react';
import { SolutionTier, SolarBundle } from '../types';
import { SOLAR_BUNDLES } from '../data/solarData';
import { BundleCard } from '../components/BundleCard';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Sliders, MessageSquare, ShieldCheck, Zap, Info } from 'lucide-react';

interface SolutionsViewProps {
  initialTier?: string;
  onOpenVideoModal: (bundle: SolarBundle) => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({ initialTier = 'all', onOpenVideoModal }) => {
  const [selectedTier, setSelectedTier] = useState<SolutionTier>((initialTier as SolutionTier) || 'all');

  useEffect(() => {
    if (initialTier) {
      setSelectedTier(initialTier as SolutionTier);
    }
  }, [initialTier]);

  const filteredBundles = selectedTier === 'all' 
    ? SOLAR_BUNDLES 
    : SOLAR_BUNDLES.filter(b => b.tier === selectedTier);

  const customWhatsAppLink = buildWhatsAppUrl({
    tierName: 'Custom Engineering Setup',
    customNotes: 'I need a custom solar system configuration quote for non-standard loads or multi-building installation.',
    sourcePage: 'Solutions Page Custom Tab'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 font-body">
      
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded text-xs font-mono text-zinc-300">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span>SOLARKIT BUNDLE CATALOG</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Solar Power Solutions & Equipment Tiers
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          Pre-engineered solar bundles designed for Nigerian grid conditions. Every component is bench tested and video-verified at Alaba International Market before motor park dispatch.
        </p>
      </div>

      {/* Tier Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#2A2A2A] pb-4 font-mono text-xs">
        <button
          onClick={() => setSelectedTier('all')}
          className={`px-4 py-2.5 rounded-lg transition-all ${
            selectedTier === 'all' 
              ? 'bg-[#2A2A2A] text-white font-bold border border-zinc-400 shadow-md' 
              : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
          }`}
        >
          All Solutions ({SOLAR_BUNDLES.length})
        </button>

        <button
          onClick={() => setSelectedTier('personal')}
          className={`px-4 py-2.5 rounded-lg transition-all ${
            selectedTier === 'personal' 
              ? 'bg-[#2A2A2A] text-white font-bold border border-zinc-400 shadow-md' 
              : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
          }`}
        >
          Personal & Emergency (300W–500W)
        </button>

        <button
          onClick={() => setSelectedTier('home')}
          className={`px-4 py-2.5 rounded-lg transition-all ${
            selectedTier === 'home' 
              ? 'bg-[#2A2A2A] text-white font-bold border border-zinc-400 shadow-md' 
              : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
          }`}
        >
          Home Essentials (1.5kVA – 3.6kW)
        </button>

        <button
          onClick={() => setSelectedTier('battery')}
          className={`px-4 py-2.5 rounded-lg transition-all ${
            selectedTier === 'battery' 
              ? 'bg-[#2A2A2A] text-white font-bold border border-zinc-400 shadow-md' 
              : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
          }`}
        >
          Battery Systems (2-Tubular / Li)
        </button>

        <button
          onClick={() => setSelectedTier('business')}
          className={`px-4 py-2.5 rounded-lg transition-all ${
            selectedTier === 'business' 
              ? 'bg-[#2A2A2A] text-white font-bold border border-zinc-400 shadow-md' 
              : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
          }`}
        >
          Business & Commercial (7.6kW–10kW)
        </button>

        <button
          onClick={() => setSelectedTier('custom')}
          className={`px-4 py-2.5 rounded-lg transition-all ${
            selectedTier === 'custom' 
              ? 'bg-[#FF3B1F] text-white font-bold shadow-md shadow-[#FF3B1F]/20' 
              : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
          }`}
        >
          Custom Quote
        </button>
      </div>

      {/* Pricing Transparency Note */}
      <div className="bg-[#1A1A1A] border-l-4 border-l-[#FF3B1F] border-y border-r border-[#2A2A2A] p-4 rounded-r-xl font-mono text-xs text-zinc-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-[#FF3B1F] shrink-0" />
          <span>
            <strong className="text-white">Note on Solar Cable & Mounting:</strong> Cabling length depends on your roof-to-battery room distance. Standard cabling is priced transparently per meter on WhatsApp.
          </span>
        </div>
        <span className="text-emerald-400 font-bold shrink-0">
          ✓ Pay-On-Delivery Available Nationwide
        </span>
      </div>

      {/* Grid of Bundle Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBundles.map((bundle) => (
          <BundleCard 
            key={bundle.id} 
            bundle={bundle} 
            onOpenVideoModal={onOpenVideoModal}
          />
        ))}
      </div>

      {/* Custom Quote Box */}
      {selectedTier === 'custom' && (
        <div className="bg-[#161616] border border-[#FF3B1F] rounded-2xl p-8 text-center space-y-4 max-w-2xl mx-auto font-mono">
          <Zap className="w-10 h-10 text-[#FF3B1F] mx-auto" />
          <h3 className="text-2xl font-bold text-white font-heading">
            Need a Non-Standard Solar Setup?
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed font-body">
            Whether you have 3-phase commercial cold storage machinery, deep boreholes, or custom plaza microgrids, our Alaba Senior Solar Engineers will design your array and calculate exact inverter surge requirements directly on WhatsApp.
          </p>
          <div className="pt-2">
            <a
              href={customWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3 px-6 rounded-xl shadow-lg shadow-[#FF3B1F]/20"
            >
              <MessageSquare className="w-4 h-4 fill-white/20" />
              <span>Get Custom Quote from Alaba Engineer</span>
            </a>
          </div>
        </div>
      )}

    </div>
  );
};
