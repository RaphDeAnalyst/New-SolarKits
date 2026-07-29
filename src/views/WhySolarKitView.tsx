import React from 'react';
import { MARKETPLACE_COMPARISON } from '../data/solarData';
import { ShieldCheck, CheckCircle2, XCircle, Zap, MessageSquare, ArrowRight, AlertTriangle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const WhySolarKitView: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl({
    sourcePage: 'Why SolarKit Comparison Page'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 font-body">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded text-xs font-mono text-zinc-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>DIRECT COMPARISON BRIEF</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Why SolarKit? <span className="text-white font-bold">The Alaba Standard</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          The difference between buying solar equipment from an unverified Facebook seller vs. buying from SolarKit’s Alaba International Market hub.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl overflow-hidden shadow-2xl font-mono text-xs">
        <div className="bg-[#1A1A1A] p-4 border-b border-[#2A2A2A] grid grid-cols-12 gap-4 font-bold text-white text-xs uppercase tracking-wider">
          <div className="col-span-4 sm:col-span-3 text-zinc-400">BENCHMARK / FEATURE</div>
          <div className="col-span-4 sm:col-span-4 text-white flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
            <span>SOLARKIT.SHOP (ALABA HUB)</span>
          </div>
          <div className="col-span-4 sm:col-span-5 text-zinc-500">
            RANDOM MARKETPLACE / FB SELLER
          </div>
        </div>

        <div className="divide-y divide-[#2A2A2A]">
          {MARKETPLACE_COMPARISON.map((item, idx) => (
            <div key={idx} className="p-4 grid grid-cols-12 gap-4 items-center hover:bg-[#1A1A1A]/50 transition-colors">
              <div className="col-span-4 sm:col-span-3 font-bold text-white text-xs font-heading">
                {item.feature}
              </div>
              
              <div className="col-span-4 sm:col-span-4 p-2 text-zinc-200 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item.solarkit}</span>
              </div>

              <div className="col-span-4 sm:col-span-5 p-2 text-zinc-300 text-xs flex items-start gap-2">
                <XCircle className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                <span>{item.others}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Pillars of Confidence */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-[#111111] border border-[#2A2A2A] hover:border-zinc-500/80 p-6 rounded-2xl space-y-3 font-mono transition-all duration-300 hover:-translate-y-1">
          <div className="w-10 h-10 bg-[#2A2A2A] rounded-lg flex items-center justify-center text-zinc-200">
            <Zap className="w-5 h-5 text-zinc-200" />
          </div>
          <h3 className="font-heading text-lg font-bold text-white">
            1. Zero Re-badging / Pure Copper Assurance
          </h3>
          <p className="text-xs text-zinc-400 font-body leading-relaxed">
            In informal markets, unverified sellers often re-label 3.5kVA aluminum winding inverters as 5kVA copper units. SolarKit tests internal transformer windings and outputs to guarantee genuine rated load capacity before dispatch.
          </p>
        </div>

        <div className="bg-[#111111] border border-[#2A2A2A] hover:border-zinc-500/80 p-6 rounded-2xl space-y-3 font-mono transition-all duration-300 hover:-translate-y-1">
          <div className="w-10 h-10 bg-[#2A2A2A] rounded-lg flex items-center justify-center text-zinc-200">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="font-heading text-lg font-bold text-white">
            2. Motor Park Payment-on-Delivery (POD)
          </h3>
          <p className="text-xs text-zinc-400 font-body leading-relaxed">
            You do not send 100% money upfront into a private bank account hoping the seller doesn't block your line. We ship via verified park transport; you inspect the equipment physically at the park before releasing funds to the park agent.
          </p>
        </div>

        <div className="bg-[#111111] border border-[#2A2A2A] hover:border-zinc-500/80 p-6 rounded-2xl space-y-3 font-mono transition-all duration-300 hover:-translate-y-1">
          <div className="w-10 h-10 bg-[#2A2A2A] rounded-lg flex items-center justify-center text-zinc-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="font-heading text-lg font-bold text-white">
            3. Zero-Lag Media & Video Embed Architecture
          </h3>
          <p className="text-xs text-zinc-400 font-body leading-relaxed">
            <strong className="text-white block mb-1">Photos:</strong> Directly integrated site assets uploaded through AI Studio — no external image hosting required.<br/>
            <strong className="text-white block my-1">Videos:</strong> Pre-dispatch and delivery clips are embedded from unlisted YouTube channels or Instagram Reels. Reusing marketing social assets keeps mobile data loading instantaneous across 3G/4G networks with zero hosting overhead.
          </p>
        </div>

      </div>

      {/* CTA Box */}
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto font-mono">
        <h3 className="text-xl font-bold text-white font-heading">
          Ready to experience the SolarKit standard?
        </h3>
        <p className="text-xs text-zinc-400">
          Chat directly with our Alaba Market sales desk to verify stock and price for your state.
        </p>
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3 px-6 rounded-xl shadow-lg shadow-[#FF3B1F]/20"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Chat Sales on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
};
