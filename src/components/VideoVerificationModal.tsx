import React from 'react';
import { SolarBundle, DispatchLog } from '../types';
import { X, CheckCircle, ShieldCheck, MessageSquare, Video, CheckCircle2, XCircle, Zap, Eye, Info } from 'lucide-react';
import { buildWhatsAppUrl, formatNaira } from '../utils/whatsapp';
import { MediaEmbedPlayer } from './MediaEmbedPlayer';

interface VideoVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  bundle?: SolarBundle | null;
  dispatchLog?: DispatchLog | null;
}

export const VideoVerificationModal: React.FC<VideoVerificationModalProps> = ({
  isOpen,
  onClose,
  bundle,
  dispatchLog
}) => {
  if (!isOpen) return null;

  const title = bundle ? bundle.name : dispatchLog ? dispatchLog.bundleName : 'SolarKit Dispatch Verification';
  
  const whatsappUrl = buildWhatsAppUrl({
    bundleName: title,
    customNotes: bundle ? `I want to order or get details for: ${bundle.name} (${bundle.capacity}).` : 'I want to see the pre-dispatch testing video and check current motor park availability for my state.',
    sourcePage: 'Bundle Details Modal'
  });

  const requestVideoUrl = buildWhatsAppUrl({
    bundleName: title,
    customNotes: `Please send me the live bench-testing video clip for ${title} directly on WhatsApp.`,
    sourcePage: 'Bundle Details Modal - Video Request'
  });

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-[#161616] border border-[#2A2A2A] rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl relative text-zinc-200 font-body my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#1A1A1A] px-5 py-4 border-b border-[#2A2A2A] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#2A2A2A] rounded-lg flex items-center justify-center text-zinc-200 shrink-0">
              <Eye className="w-4 h-4 text-zinc-200" />
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>BUNDLE SPECIFICATIONS & MEDIA PROOF</span>
              </div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-white leading-tight">
                {title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-[#2A2A2A] hover:bg-[#333333] rounded-lg transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto max-h-[calc(92vh-130px)]">

          {/* Media Section: Image + Video Embed Player */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-zinc-300" />
                <span>Media Verification & Equipment Assets</span>
              </span>
              {bundle?.dispatchCount && (
                <span className="text-amber-400 text-[10px] bg-amber-950/40 border border-amber-900/60 px-2 py-0.5 rounded">
                  ⚡ {bundle.dispatchCount}+ Units Dispatched
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Image Preview if available */}
              {bundle?.imageUrl ? (
                <div className="relative rounded-xl overflow-hidden border border-[#2A2A2A] bg-black h-48 md:h-full min-h-[180px] flex items-center justify-center group">
                  <img 
                    src={bundle.imageUrl} 
                    alt={bundle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono">
                    <span className="bg-black/80 text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded">
                      ALABA HUB ATTACHED ASSET
                    </span>
                  </div>
                </div>
              ) : null}

              {/* Embedded Video Player */}
              <div className={bundle?.imageUrl ? "md:col-span-1" : "md:col-span-2"}>
                <MediaEmbedPlayer 
                  title={title}
                  badgeLabel="DISPATCH BENCH VIDEO"
                />
              </div>
            </div>
          </div>

          {/* Bundle Quick Overview & Price Range */}
          {bundle && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-1 font-mono">
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider">
                  ESTIMATED PRICE RANGE
                </div>
                <div className="text-lg sm:text-xl font-bold text-white">
                  {bundle.startingPrice > 0 ? (
                    <>
                      {formatNaira(bundle.startingPrice)}
                      <span className="text-xs font-normal text-zinc-400"> – {formatNaira(bundle.maxPrice)}</span>
                    </>
                  ) : (
                    'Custom WhatsApp Quote'
                  )}
                </div>
                <div className="text-[10px] text-emerald-400 pt-1 border-t border-[#2A2A2A] mt-2">
                  ✓ Pay-On-Delivery Available at Park
                </div>
              </div>

              <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-1 font-mono">
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider">
                  SYSTEM CAPACITY & SUITABILITY
                </div>
                <div className="text-xs font-bold text-white">
                  {bundle.capacity}
                </div>
                <div className="text-[11px] text-zinc-400 pt-1 font-body">
                  {bundle.targetUser}
                </div>
              </div>
            </div>
          )}

          {/* Recommended Appliance Load */}
          {bundle?.idealFor && bundle.idealFor.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider block">
                RECOMMENDED APPLIANCE LOAD:
              </span>
              <div className="flex flex-wrap gap-2">
                {bundle.idealFor.map((appliance, idx) => (
                  <span 
                    key={idx}
                    className="bg-[#2A2A2A] text-zinc-200 text-xs px-3 py-1.5 rounded-lg border border-zinc-700/80 font-body flex items-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{appliance}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Explicit What's Included / Not Included Lists */}
          {bundle && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body text-xs">
              {/* What's Included */}
              <div className="bg-[#111111] p-4 rounded-xl border border-emerald-950/70 space-y-2.5">
                <h4 className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1.5 border-b border-emerald-950/80 pb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WHAT'S INCLUDED (EXPLICIT COMPONENTS):</span>
                </h4>
                <ul className="space-y-2 text-zinc-300 text-xs">
                  {bundle.whatsIncluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-mono text-xs font-bold shrink-0 mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What's Not Included */}
              <div className="bg-[#111111] p-4 rounded-xl border border-zinc-800 space-y-2.5">
                <h4 className="font-mono text-xs font-bold text-zinc-400 flex items-center gap-1.5 border-b border-zinc-800/80 pb-2">
                  <XCircle className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>NOT INCLUDED (NO HIDDEN COSTS):</span>
                </h4>
                <ul className="space-y-2 text-zinc-400 text-xs">
                  {bundle.whatsNotIncluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-zinc-600 font-mono text-xs font-bold shrink-0 mt-0.5">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Safety & Video Bench-Testing Protection Note */}
          <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-2 font-mono text-xs">
            <h4 className="text-white font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>How Social Bench Testing Protects Your Order:</span>
            </h4>
            <ul className="text-zinc-400 space-y-1.5 text-[11px] font-body">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Verification clips are recorded live on our Alaba Hub bench before park dispatch.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Equipment serial numbers & pure copper specs are filmed on camera.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Inspect your crate at your state motor park before paying the remaining balance.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Modal Sticky Footer Actions */}
        <div className="bg-[#1A1A1A] p-4 sm:p-5 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <a
            href={requestVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2A2A2A] hover:bg-[#333333] text-zinc-200 hover:text-white font-mono font-medium text-xs py-3 px-4 rounded-xl transition-colors border border-[#333333]"
          >
            <Video className="w-4 h-4 text-zinc-300" />
            <span>Request Live Video Clip on WhatsApp</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-mono font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-lg shadow-[#FF3B1F]/25 border border-[#FF3B1F]/60"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Order This Bundle on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};

