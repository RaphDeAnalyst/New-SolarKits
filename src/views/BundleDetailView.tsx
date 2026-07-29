import React, { useState, useEffect } from 'react';
import { SolarBundle, PageRoute } from '../types';
import { SOLAR_BUNDLES } from '../data/solarData';
import { BundleCard } from '../components/BundleCard';
import { MediaEmbedPlayer } from '../components/MediaEmbedPlayer';
import { buildWhatsAppUrl, formatNaira } from '../utils/whatsapp';
import { 
  ArrowLeft, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Video, 
  MessageSquare, 
  Sliders, 
  Truck, 
  ChevronRight,
  ChevronLeft,
  Share2,
  Maximize2,
  X,
  Camera
} from 'lucide-react';

interface BundleDetailViewProps {
  bundle: SolarBundle;
  onNavigate: (page: PageRoute, targetTier?: string) => void;
  onSelectBundle: (bundle: SolarBundle) => void;
}

export const BundleDetailView: React.FC<BundleDetailViewProps> = ({
  bundle,
  onNavigate,
  onSelectBundle
}) => {
  // Gallery images list (fallback to imageUrl if images array is empty)
  const imageGallery = bundle.images && bundle.images.length > 0 
    ? bundle.images 
    : (bundle.imageUrl ? [bundle.imageUrl] : []);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Reset active image index when bundle changes
  useEffect(() => {
    setActiveImageIndex(0);
    setIsLightboxOpen(false);
  }, [bundle.id]);

  // Keyboard navigation for Fullscreen Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % imageGallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + imageGallery.length) % imageGallery.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, imageGallery.length]);

  const handlePrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + imageGallery.length) % imageGallery.length);
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % imageGallery.length);
  };

  // Selected Config Options (if bundle has config groups)
  const [selectedConfigOptions, setSelectedConfigOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (bundle.configGroups) {
      bundle.configGroups.forEach(group => {
        initial[group.id] = group.defaultOptionId;
      });
    }
    return initial;
  });

  const [copied, setCopied] = useState(false);

  // Calculate dynamic price based on config selections
  let currentStartingPrice = bundle.startingPrice;
  let currentMaxPrice = bundle.maxPrice;

  if (bundle.configGroups) {
    bundle.configGroups.forEach(group => {
      const selectedOptionId = selectedConfigOptions[group.id];
      const selectedOption = group.options.find(o => o.id === selectedOptionId);
      if (selectedOption?.priceDelta) {
        currentStartingPrice += selectedOption.priceDelta;
        currentMaxPrice += selectedOption.priceDelta;
      }
    });
  }

  // Build custom WhatsApp Link
  const configSummary = bundle.configGroups ? 
    Object.entries(selectedConfigOptions).map(([groupId, optId]) => {
      const group = bundle.configGroups?.find(g => g.id === groupId);
      const opt = group?.options.find(o => o.id === optId);
      return opt ? `${group?.label}: ${opt.name}` : null;
    }).filter(Boolean).join(' | ') : '';

  const whatsappUrl = buildWhatsAppUrl({
    bundleName: bundle.name,
    customNotes: configSummary 
      ? `Selected configuration: [${configSummary}]. Please confirm exact equipment price and dispatch timeline to my state.`
      : `I want to order or inquire about ${bundle.name} (${bundle.capacity}).`,
    sourcePage: 'Bundle Detail Page'
  });

  const requestVideoUrl = buildWhatsAppUrl({
    bundleName: bundle.name,
    customNotes: `Please send me the live bench-testing video clip for ${bundle.name} directly on WhatsApp.`,
    sourcePage: 'Bundle Detail Page - Video Request'
  });

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: bundle.name,
        text: `Check out ${bundle.name} on SolarKit Nigeria: ${bundle.capacity}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const otherBundles = SOLAR_BUNDLES.filter(b => b.id !== bundle.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 font-body">
      
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A2A2A] pb-4">
        <button
          onClick={() => onNavigate('solutions')}
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-mono text-xs font-bold transition-colors bg-[#1A1A1A] hover:bg-[#252525] px-3.5 py-2 rounded-lg border border-[#2A2A2A]"
        >
          <ArrowLeft className="w-4 h-4 text-[#FF3B1F]" />
          <span>Back to Solutions Catalog</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <span 
            onClick={() => onNavigate('home')} 
            className="hover:text-white cursor-pointer transition-colors"
          >
            Home
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span 
            onClick={() => onNavigate('solutions')} 
            className="hover:text-white cursor-pointer transition-colors"
          >
            Solutions
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-white font-bold truncate max-w-[200px] sm:max-w-none">
            {bundle.name}
          </span>
        </div>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white font-mono text-xs px-3 py-1.5 rounded bg-[#1A1A1A] border border-[#2A2A2A] transition-colors"
        >
          <Share2 className="w-3.5 h-3.5 text-zinc-300" />
          <span>{copied ? 'Link Copied!' : 'Share Page'}</span>
        </button>
      </div>

      {/* Main Bundle Header Banner */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="bg-[#FF3B1F] text-white text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            {bundle.badge}
          </span>
          {bundle.dispatchCount > 0 && (
            <span className="bg-amber-950/60 text-amber-400 border border-amber-900/60 text-[10px] font-mono px-2.5 py-1 rounded flex items-center gap-1">
              ⚡ {bundle.dispatchCount}+ Units Dispatched Nationwide
            </span>
          )}
          <span className="bg-emerald-950/60 text-emerald-400 border border-emerald-900/60 text-[10px] font-mono px-2.5 py-1 rounded flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Alaba Market Verified
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          {bundle.name}
        </h1>
        <p className="text-sm sm:text-base text-zinc-300 font-mono font-medium">
          {bundle.capacity} • <span className="text-zinc-400">{bundle.targetUser}</span>
        </p>
      </div>

      {/* Primary 2-Column Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (7 cols): Image Carousel + Video Embed Player */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Interactive Multi-Image Carousel */}
          {imageGallery.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2 font-bold text-white uppercase tracking-wider">
                  <Camera className="w-4 h-4 text-[#FF3B1F]" />
                  <span>EQUIPMENT PHOTO GALLERY</span>
                </span>
                <span className="text-zinc-400 font-mono text-[11px]">
                  Photo {activeImageIndex + 1} of {imageGallery.length}
                </span>
              </div>

              {/* Main Active Image View with Navigation Controls */}
              <div 
                className="relative rounded-2xl overflow-hidden border border-[#2A2A2A] bg-black shadow-2xl group cursor-pointer"
                onClick={() => setIsLightboxOpen(true)}
              >
                <img 
                  src={imageGallery[activeImageIndex]} 
                  alt={`${bundle.name} - Photo ${activeImageIndex + 1}`}
                  className="w-full h-[300px] sm:h-[400px] object-cover transition-all duration-300"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                {/* Carousel Left Arrow Button */}
                {imageGallery.length > 1 && (
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#FF3B1F] text-white border border-white/20 flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95 z-10"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}

                {/* Carousel Right Arrow Button */}
                {imageGallery.length > 1 && (
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#FF3B1F] text-white border border-white/20 flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95 z-10"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                )}

                {/* Top Badges & Full Screen Expand Trigger */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-xs z-10">
                  <span className="bg-black/80 text-emerald-400 border border-emerald-900/80 px-2.5 py-1 rounded font-bold text-[11px]">
                    ✓ ALABA HUB VERIFIED ASSET
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsLightboxOpen(true);
                    }}
                    className="bg-black/80 hover:bg-[#FF3B1F] text-white border border-white/20 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Full Screen</span>
                  </button>
                </div>

                {/* Bottom Image Caption & Index Indicators */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-xs z-10">
                  <span className="text-zinc-300 text-[11px] bg-black/60 backdrop-blur px-2 py-0.5 rounded">
                    Click to enlarge photo
                  </span>

                  {/* Dot Indicators */}
                  {imageGallery.length > 1 && (
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur px-2.5 py-1 rounded-full">
                      {imageGallery.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex(idx);
                          }}
                          className={`w-2 h-2 rounded-full transition-all ${
                            idx === activeImageIndex 
                              ? 'bg-[#FF3B1F] w-4' 
                              : 'bg-zinc-500 hover:bg-zinc-300'
                          }`}
                          aria-label={`Go to photo ${idx + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Clickable Thumbnail Strip */}
              {imageGallery.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 pt-1">
                  {imageGallery.map((imgUrl, idx) => {
                    const isActive = idx === activeImageIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all bg-black ${
                          isActive 
                            ? 'border-[#FF3B1F] ring-2 ring-[#FF3B1F]/40 scale-105' 
                            : 'border-[#2A2A2A] opacity-60 hover:opacity-100 hover:border-zinc-500'
                        }`}
                      >
                        <img 
                          src={imgUrl} 
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {isActive && (
                          <div className="absolute inset-0 border-2 border-[#FF3B1F] pointer-events-none rounded-lg" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Dispatch Bench Video Embed Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-white font-bold uppercase tracking-wider flex items-center gap-2">
                <Video className="w-4 h-4 text-[#FF3B1F]" />
                <span>BENCH TESTING & DISPATCH VIDEO PROOF</span>
              </span>
              <span className="text-emerald-400 text-[11px] font-mono">
                ✓ Recorded Live on Alaba Bench
              </span>
            </div>

            <MediaEmbedPlayer 
              title={`Dispatch Video: ${bundle.name}`}
              badgeLabel="DISPATCH BENCH VIDEO"
            />
          </div>

        </div>

        {/* Right Column (5 cols): Pricing, Configurator, CTAs */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Price Range Card */}
          <div className="bg-[#161616] p-6 rounded-2xl border border-[#2A2A2A] space-y-4 font-mono shadow-xl">
            <div className="space-y-1">
              <div className="text-xs text-zinc-400 uppercase tracking-wider">
                ESTIMATED SYSTEM PRICE RANGE
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {currentStartingPrice > 0 ? (
                  <>
                    {formatNaira(currentStartingPrice)}
                    <span className="text-sm font-normal text-zinc-400"> – {formatNaira(currentMaxPrice)}</span>
                  </>
                ) : (
                  'Custom WhatsApp Quote'
                )}
              </div>
              <p className="text-[11px] text-zinc-400 pt-1 font-body">
                *Exact price confirmed on WhatsApp based on your cable run & motor park location.
              </p>
            </div>

            <div className="pt-3 border-t border-[#2A2A2A] flex items-center gap-2 text-xs text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Pay-On-Delivery Available at State Motor Park</span>
            </div>
          </div>

          {/* Configurator / Variant Selector */}
          {bundle.configGroups && bundle.configGroups.length > 0 && (
            <div className="bg-[#161616] p-6 rounded-2xl border border-[#2A2A2A] space-y-4 font-mono">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase border-b border-[#2A2A2A] pb-2">
                <Sliders className="w-4 h-4 text-[#FF3B1F]" />
                <span>BUNDLE CONFIGURATOR</span>
              </div>

              {bundle.configGroups.map((group) => (
                <div key={group.id} className="space-y-2">
                  <label className="text-xs text-zinc-400 block font-bold">
                    {group.label}:
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {group.options.map((option) => {
                      const isSelected = selectedConfigOptions[group.id] === option.id;
                      return (
                        <button
                          key={option.id}
                          onClick={() => setSelectedConfigOptions(prev => ({ ...prev, [group.id]: option.id }))}
                          className={`text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                            isSelected 
                              ? 'bg-[#2A2A2A] border-zinc-400 text-white font-bold shadow-md' 
                              : 'bg-[#111111] border-[#2A2A2A] text-zinc-400 hover:text-white hover:bg-[#1A1A1A]'
                          }`}
                        >
                          <div>
                            <div>{option.name}</div>
                            {option.description && (
                              <div className="text-[10px] text-zinc-500 font-normal mt-0.5">{option.description}</div>
                            )}
                          </div>
                          {isSelected && <span className="text-emerald-400 text-xs font-bold">✓ Selected</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Order Actions */}
          <div className="space-y-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-mono font-bold text-sm py-4 px-6 rounded-xl transition-all shadow-xl shadow-[#FF3B1F]/25 border border-[#FF3B1F]/60"
            >
              <MessageSquare className="w-5 h-5 fill-white/20" />
              <span>Order This Bundle on WhatsApp</span>
            </a>

            <a
              href={requestVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#2A2A2A] hover:bg-[#333333] text-zinc-200 hover:text-white font-mono font-medium text-xs py-3.5 px-4 rounded-xl transition-colors border border-[#333333]"
            >
              <Video className="w-4 h-4 text-zinc-300" />
              <span>Request Live Video Clip on WhatsApp</span>
            </a>

            <div className="p-3 bg-[#111111] rounded-xl border border-[#2A2A2A] text-[11px] font-mono text-zinc-400 space-y-1">
              <div className="text-zinc-300 font-bold">🛡️ Alaba Dispatch Guarantee:</div>
              <div>• Zero advance payment risk.</div>
              <div>• Physical equipment inspection at your city motor park.</div>
              <div>• Direct connection to Alaba senior solar engineers.</div>
            </div>
          </div>

        </div>

      </div>

      {/* Detailed Specifications & Load Section */}
      <div className="space-y-8 border-t border-[#2A2A2A] pt-10">
        
        {/* Recommended Appliance Load */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-mono font-bold text-white uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>RECOMMENDED APPLIANCE LOAD & CAPACITY</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {bundle.idealFor.map((appliance, idx) => (
              <div 
                key={idx}
                className="bg-[#161616] border border-[#2A2A2A] p-4 rounded-xl flex items-center gap-3 font-body text-xs text-zinc-200"
              >
                <div className="w-8 h-8 rounded-lg bg-[#2A2A2A] flex items-center justify-center text-amber-400 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <span>{appliance}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Itemized Included vs Not Included */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-body">
          
          {/* What's Included */}
          <div className="bg-[#161616] p-6 rounded-2xl border border-emerald-950/80 space-y-4">
            <h3 className="font-mono text-sm font-bold text-emerald-400 flex items-center gap-2 border-b border-emerald-950 pb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>WHAT'S INCLUDED (EXPLICIT COMPONENTS):</span>
            </h3>

            <ul className="space-y-3 text-zinc-200 text-sm">
              {bundle.whatsIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-emerald-400 font-mono font-bold text-sm shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What's Not Included */}
          <div className="bg-[#161616] p-6 rounded-2xl border border-zinc-800 space-y-4">
            <h3 className="font-mono text-sm font-bold text-zinc-400 flex items-center gap-2 border-b border-zinc-800 pb-3">
              <XCircle className="w-5 h-5 text-zinc-500 shrink-0" />
              <span>NOT INCLUDED (NO HIDDEN COSTS):</span>
            </h3>

            <ul className="space-y-3 text-zinc-400 text-sm">
              {bundle.whatsNotIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-zinc-600 font-mono font-bold text-sm shrink-0 mt-0.5">✕</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bench Testing & Motor Park Dispatch Explanation Box */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 space-y-4 font-mono">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2A2A2A] flex items-center justify-center text-emerald-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                How We Dispatch {bundle.name} to Your State
              </h3>
              <p className="text-xs text-zinc-400 font-body">
                100% Pay-On-Delivery model for first-time buyers outside Lagos.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-1">
              <div className="text-[#FF3B1F] font-bold">1. Bench Video Testing</div>
              <p className="text-zinc-400 font-body text-[11px] leading-relaxed">
                Before packing, our senior engineer tests panel voltage, inverter pure sine wave output, and battery state on camera.
              </p>
            </div>

            <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-1">
              <div className="text-[#FF3B1F] font-bold">2. Crate & Dispatch</div>
              <p className="text-zinc-400 font-body text-[11px] leading-relaxed">
                Equipment is packed in wooden crates and loaded onto registered interstate park transport heading directly to your city.
              </p>
            </div>

            <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-1">
              <div className="text-[#FF3B1F] font-bold">3. Park Inspection & Pay</div>
              <p className="text-zinc-400 font-body text-[11px] leading-relaxed">
                When the truck arrives, inspect your sealed crate at the motor park against your WhatsApp video proof before paying the balance.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Similar Bundles Section */}
      {otherBundles.length > 0 && (
        <div className="space-y-6 border-t border-[#2A2A2A] pt-10">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs text-[#FF3B1F] font-bold uppercase tracking-wider block">
                // COMPARE OTHER OPTIONS
              </span>
              <h2 className="font-heading text-2xl font-bold text-white mt-1">
                Explore Other Solar Equipment Bundles
              </h2>
            </div>

            <button
              onClick={() => onNavigate('solutions')}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#FF3B1F] hover:underline"
            >
              <span>View All Catalog</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherBundles.map((otherBundle) => (
              <BundleCard 
                key={otherBundle.id}
                bundle={otherBundle}
                onOpenVideoModal={(b) => {
                  onSelectBundle(b);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Full-Screen Image Lightbox Modal */}
      {isLightboxOpen && imageGallery.length > 0 && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fadeIn font-mono"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Lightbox Top Header */}
          <div 
            className="flex items-center justify-between text-xs text-white z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="bg-[#FF3B1F] text-white px-2.5 py-1 rounded font-bold uppercase text-[10px]">
                FULL SCREEN PHOTO
              </span>
              <span className="text-zinc-300 font-bold hidden sm:inline">
                {bundle.name}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-zinc-400">
                Photo {activeImageIndex + 1} of {imageGallery.length}
              </span>
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="p-2 bg-[#2A2A2A] hover:bg-[#333333] text-zinc-300 hover:text-white rounded-xl transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Lightbox Main Image & Arrow Nav */}
          <div 
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {imageGallery.length > 1 && (
              <button
                onClick={handlePrevImage}
                className="absolute left-2 sm:left-6 z-20 w-12 h-12 rounded-full bg-black/70 hover:bg-[#FF3B1F] text-white border border-white/20 flex items-center justify-center transition-all shadow-2xl hover:scale-110 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
            )}

            <img 
              src={imageGallery[activeImageIndex]} 
              alt={`${bundle.name} Full Screen ${activeImageIndex + 1}`}
              className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl border border-[#2A2A2A]"
              referrerPolicy="no-referrer"
            />

            {imageGallery.length > 1 && (
              <button
                onClick={handleNextImage}
                className="absolute right-2 sm:right-6 z-20 w-12 h-12 rounded-full bg-black/70 hover:bg-[#FF3B1F] text-white border border-white/20 flex items-center justify-center transition-all shadow-2xl hover:scale-110 active:scale-95"
                aria-label="Next image"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            )}
          </div>

          {/* Lightbox Bottom Thumbnail Bar */}
          <div 
            className="flex items-center justify-center gap-2 overflow-x-auto pb-2 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            {imageGallery.map((url, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 bg-black ${
                  idx === activeImageIndex 
                    ? 'border-[#FF3B1F] scale-105 shadow-lg' 
                    : 'border-zinc-700 opacity-50 hover:opacity-100'
                }`}
              >
                <img 
                  src={url} 
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
