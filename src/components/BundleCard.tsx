import React, { useState } from 'react';
import { SolarBundle } from '../types';
import { formatNaira, buildWhatsAppUrl } from '../utils/whatsapp';
import { 
  CheckCircle2, 
  XCircle, 
  Video, 
  MessageSquare, 
  Zap, 
  ChevronRight, 
  Sliders,
  ShieldCheck,
  Info,
  Eye
} from 'lucide-react';

interface BundleCardProps {
  bundle: SolarBundle;
  onOpenVideoModal?: (bundle: SolarBundle) => void;
}

export const BundleCard: React.FC<BundleCardProps> = ({ bundle, onOpenVideoModal }) => {
  // State for user configurator selections
  const [selectedConfigs, setSelectedConfigs] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    bundle.configGroups?.forEach(group => {
      const defaultOpt = group.options.find(o => o.id === group.defaultOptionId) || group.options[0];
      initial[group.label] = defaultOpt.name;
    });
    return initial;
  });

  const handleConfigChange = (groupLabel: string, optionName: string) => {
    setSelectedConfigs(prev => ({
      ...prev,
      [groupLabel]: optionName
    }));
  };

  const whatsappUrl = buildWhatsAppUrl({
    bundleName: bundle.name,
    tierName: bundle.badge,
    configSelections: selectedConfigs,
    sourcePage: `Solution Bundle Card: ${bundle.id}`
  });

  return (
    <div className={`bg-[#161616] border ${bundle.popular ? 'border-zinc-500/80 shadow-2xl shadow-black/60' : 'border-[#2A2A2A] hover:border-zinc-500/80'} rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between relative hover:-translate-y-1`}>
      
      {/* Popular Badge */}
      {bundle.popular && (
        <div className="bg-[#2A2A2A] text-white text-[10px] font-mono font-bold uppercase tracking-widest py-1 px-4 text-center z-10 border-b border-zinc-700/80">
          ⚡ ALABA TOP SELLING HOME BUNDLE
        </div>
      )}

      {/* Bundle Photo Attachment */}
      {bundle.imageUrl && (
        <div className="relative w-full h-48 bg-black overflow-hidden border-b border-[#2A2A2A] group">
          <img 
            src={bundle.imageUrl} 
            alt={bundle.name} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/40"></div>
          
          <div className="absolute top-3 left-3 bg-[#2A2A2A]/90 backdrop-blur text-zinc-200 px-2.5 py-1 rounded font-bold border border-[#2A2A2A] font-mono uppercase tracking-wider text-[10px]">
            {bundle.badge}
          </div>

          <div className="absolute top-3 right-3 bg-black/80 backdrop-blur text-amber-400 px-2.5 py-1 rounded font-mono text-[10px] font-bold flex items-center gap-1 border border-[#2A2A2A]">
            <Zap className="w-3 h-3 text-amber-400" />
            <span>{bundle.dispatchCount}+ Dispatched</span>
          </div>

          <div className="absolute bottom-2 left-3 right-3 font-mono text-[10px] text-zinc-300 flex items-center justify-between">
            <span className="bg-black/60 px-2 py-0.5 rounded text-emerald-400 border border-emerald-900/50">
              ALABA HUB ATTACHED ASSET
            </span>
            {onOpenVideoModal && (
              <button 
                onClick={() => onOpenVideoModal(bundle)}
                className="bg-zinc-800/90 hover:bg-zinc-700 text-white px-2 py-0.5 rounded font-bold flex items-center gap-1 transition-colors border border-zinc-600/50"
              >
                <Eye className="w-3 h-3 text-zinc-300" />
                <span>View Details & Video</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Card Header & Details */}
      <div className="p-6 space-y-4">
        
        {/* Category Badge & Dispatch Count (Fallback if no image) */}
        {!bundle.imageUrl && (
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="bg-[#2A2A2A] text-zinc-200 px-2.5 py-1 rounded font-bold border border-[#2A2A2A] uppercase tracking-wider text-[10px]">
              {bundle.badge}
            </span>
            <span className="text-zinc-400 text-[11px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" />
              <span>{bundle.dispatchCount}+ Dispatched</span>
            </span>
          </div>
        )}

        {/* Bundle Title */}
        <div>
          <h3 className="font-heading text-xl font-bold text-white group-hover:text-zinc-100 transition-colors leading-snug">
            {bundle.name}
          </h3>
          <p className="text-xs font-mono text-zinc-400 mt-1">
            {bundle.capacity}
          </p>
        </div>

        {/* Price Box */}
        <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A]">
          <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-0.5">
            ESTIMATED STARTING PRICE RANGE
          </div>
          <div className="flex items-baseline gap-2">
            {bundle.startingPrice > 0 ? (
              <>
                <span className="font-mono text-xl sm:text-2xl font-bold text-white">
                  {formatNaira(bundle.startingPrice)}
                </span>
                <span className="text-xs font-mono text-zinc-500">
                  – {formatNaira(bundle.maxPrice)}
                </span>
              </>
            ) : (
              <span className="font-mono text-lg font-bold text-white">
                Custom WhatsApp Quote
              </span>
            )}
          </div>
          <p className="text-[10px] font-mono text-zinc-500 mt-1">
            *Exact price confirmed on WhatsApp based on your cable run & motor park location
          </p>
        </div>

        {/* Ideal For Appliance Badges */}
        <div>
          <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
            RECOMMENDED APPLIANCE LOAD:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {bundle.idealFor.map((appliance, idx) => (
              <span 
                key={idx}
                className="bg-[#2A2A2A]/70 text-zinc-300 text-[11px] px-2.5 py-1 rounded-md border border-[#2A2A2A] font-body"
              >
                {appliance}
              </span>
            ))}
          </div>
        </div>

        {/* Configurator Section (if configGroups exist) */}
        {bundle.configGroups && bundle.configGroups.length > 0 && (
          <div className="bg-[#111111] p-3.5 rounded-xl border border-[#2A2A2A] space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-white border-b border-[#2A2A2A] pb-2">
              <Sliders className="w-3.5 h-3.5 text-zinc-300" />
              <span>BUNDLE CONFIGURATOR</span>
            </div>

            {bundle.configGroups.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 block uppercase">
                  {group.label}
                </label>
                <select
                  value={selectedConfigs[group.label] || ''}
                  onChange={(e) => handleConfigChange(group.label, e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#FF3B1F] rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none"
                >
                  {group.options.map(opt => (
                    <option key={opt.id} value={opt.name}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {/* What's Included / Not Included Tabs or List */}
        <div className="grid grid-cols-1 gap-4 pt-2 font-body text-xs">
          
          {/* Whats Included */}
          <div className="bg-[#111111]/80 p-3.5 rounded-xl border border-emerald-950/60 space-y-2">
            <h4 className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>WHAT'S INCLUDED (EXPLICIT):</span>
            </h4>
            <ul className="space-y-1.5 text-zinc-300 text-[11px]">
              {bundle.whatsIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-mono text-xs">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Whats NOT Included */}
          <div className="bg-[#111111]/80 p-3.5 rounded-xl border border-red-950/40 space-y-2">
            <h4 className="font-mono text-xs font-bold text-zinc-400 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-zinc-500 shrink-0" />
              <span>NOT INCLUDED (NO HIDDEN COSTS):</span>
            </h4>
            <ul className="space-y-1.5 text-zinc-400 text-[11px]">
              {bundle.whatsNotIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-zinc-600 font-mono text-xs">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Card Footer Actions */}
      <div className="p-6 pt-0 space-y-2">
        {onOpenVideoModal && (
          <button
            onClick={() => onOpenVideoModal(bundle)}
            className="w-full flex items-center justify-center gap-2 bg-[#2A2A2A] hover:bg-[#333333] text-zinc-200 hover:text-white font-mono text-xs py-2.5 px-4 rounded-xl transition-all border border-[#333333] hover:border-zinc-500 shadow-sm"
          >
            <Eye className="w-4 h-4 text-zinc-300" />
            <span>View More Details</span>
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-mono font-bold text-xs py-3 px-4 rounded-xl transition-all shadow-lg shadow-[#FF3B1F]/20 group"
        >
          <MessageSquare className="w-4 h-4 fill-white/20 group-hover:scale-110 transition-transform" />
          <span>Order This Bundle on WhatsApp</span>
        </a>
      </div>

    </div>
  );
};
