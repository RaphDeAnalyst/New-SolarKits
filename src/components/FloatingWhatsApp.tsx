import React, { useState } from 'react';
import { MessageSquare, X, ShieldCheck, Zap } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  currentBundleName?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ currentBundleName }) => {
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const whatsappUrl = buildWhatsAppUrl({
    bundleName: currentBundleName,
    sourcePage: 'Sticky Floating Button'
  });

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">
      {/* Expanded popover prompt */}
      {!tooltipDismissed && (
        <div className="bg-[#1A1A1A] border border-[#FF3B1F]/50 rounded-xl p-3.5 shadow-2xl text-xs max-w-xs text-zinc-200 animate-bounce-subtle backdrop-blur-md relative font-body border-l-4 border-l-[#FF3B1F]">
          <button
            onClick={() => setTooltipDismissed(true)}
            className="absolute top-2 right-2 text-zinc-500 hover:text-white p-1"
            title="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-heading font-bold text-white text-xs">Alaba Dispatch Desk</span>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">
              Online
            </span>
          </div>
          
          <p className="text-zinc-300 text-[11px] leading-relaxed mb-2">
            Need a price quote or motor park dispatch video for your state?
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#FF3B1F] hover:underline"
          >
            <Zap className="w-3 h-3 fill-[#FF3B1F]" />
            <span>Chat directly on WhatsApp →</span>
          </a>
        </div>
      )}

      {/* Main Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#FF3B1F] hover:bg-[#E03016] text-white rounded-full shadow-2xl shadow-[#FF3B1F]/40 border-2 border-white/20 transition-transform transform hover:scale-105 active:scale-95 focus:outline-none"
        aria-label="Order on WhatsApp"
        title="Chat with SolarKit Alaba Hub"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-[#111111]"></span>
        </span>

        <MessageSquare className="w-7 h-7 fill-white/20" />
      </a>
    </div>
  );
};
