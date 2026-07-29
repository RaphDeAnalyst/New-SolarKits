import React from 'react';
import { PageRoute, SolarBundle } from '../types';
import { SOLAR_BUNDLES, PROBLEM_ENTRY_POINTS, DISPATCH_LOGS } from '../data/solarData';
import { TrustCenter } from '../components/TrustCenter';
import { BundleCard } from '../components/BundleCard';
import { ParkDeliveryEstimator } from '../components/ParkDeliveryEstimator';
import { MediaEmbedPlayer } from '../components/MediaEmbedPlayer';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Video, 
  MessageSquare, 
  Smartphone, 
  Home, 
  ShoppingBag, 
  Building2, 
  Wrench,
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageRoute, targetTier?: string) => void;
  onOpenVideoModal: (bundle: SolarBundle) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenVideoModal }) => {
  const primaryHeroWhatsApp = buildWhatsAppUrl({
    sourcePage: 'Homepage Hero CTA'
  });

  const getProblemIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-zinc-200" />;
      case 'Home': return <Home className="w-6 h-6 text-zinc-200" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-zinc-200" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-zinc-200" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-zinc-200" />;
      default: return <Zap className="w-6 h-6 text-zinc-200" />;
    }
  };

  const deliverySteps = [
    { num: '01', title: 'WhatsApp Inquiry', desc: 'Message us with your power requirements or selected bundle.' },
    { num: '02', title: 'Price & Park Confirmation', desc: 'We confirm total bundle price, cable run, and your city motor park.' },
    { num: '03', title: 'Alaba Bench Testing', desc: 'Our senior engineer tests panel voltage, inverter sine wave & battery health.' },
    { num: '04', title: 'Video Verification Sent', desc: 'We send an HD video showing serial numbers & multimeter test parameters to your WhatsApp.' },
    { num: '05', title: 'Motor Park Dispatch', desc: 'Item is packed in wooden crate and shipped via verified park transport marked POD.' },
    { num: '06', title: 'Park Arrival Call', desc: 'Park agent calls you when truck arrives at your city park.' },
    { num: '07', title: 'Physical Inspection', desc: 'You inspect the sealed equipment at the park against the WhatsApp video clip.' },
    { num: '08', title: 'Pay & Take Home', desc: 'You pay the park agent directly on delivery and take your solar system home.' }
  ];

  return (
    <div className="space-y-20 pb-16 font-body">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 lg:pt-20 pb-16 border-b border-[#2A2A2A] overflow-hidden bg-[#111111]">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-60 pointer-events-none"></div>

        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF3B1F]/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            {/* Top Pill / Badge */}
            <div className="inline-flex items-center gap-2 bg-[#1A1A1A] border border-[#2A2A2A] px-4 py-1.5 rounded-full text-xs font-mono text-[#F2F0EC]">
              <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-ping"></span>
              <span className="text-zinc-200 font-bold">ALABA INT'L MARKET</span>
              <span className="text-zinc-500">•</span>
              <span>DIRECT DISTRIBUTOR HUB</span>
            </div>

            {/* Main Headline Register */}
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
              Power That <span className="text-[#FF3B1F]">Doesn't Negotiate</span>.
            </h1>

            {/* Sub-headline Register */}
            <p className="font-heading text-xl sm:text-2xl text-zinc-300 font-medium max-w-2xl mx-auto">
              Your last generator purchase. Electricity you can schedule.
            </p>

            {/* Core Belief Statement (Anchor) - Primary Highlight Box */}
            <div className="bg-[#1A1A1A] border-l-4 border-l-zinc-300 border-y border-r border-[#2A2A2A] p-6 sm:p-7 rounded-r-2xl max-w-2xl mx-auto text-left shadow-2xl space-y-3 hover:border-zinc-600 transition-colors">
              <p className="text-base sm:text-lg font-heading font-semibold text-white italic leading-relaxed">
                "Nigeria shouldn't require a generator to live comfortably. SolarKit exists to change that."
              </p>
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-t border-[#2A2A2A] pt-3">
                <span className="text-zinc-300">Alaba Int'l Market • Lagos</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Pay-On-Delivery Guaranteed
                </span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={primaryHeroWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FF3B1F] hover:bg-[#E03016] active:scale-[0.98] text-white font-mono font-bold text-base py-4 px-8 rounded-xl transition-all shadow-2xl shadow-[#FF3B1F]/25 border border-[#FF3B1F]/60 group"
              >
                <MessageSquare className="w-5 h-5 fill-white/20 group-hover:scale-110 transition-transform" />
                <span>Order on WhatsApp (Instant Quote)</span>
              </a>

              <button
                onClick={() => onNavigate('solutions')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#222222] hover:bg-[#2D2D2D] active:scale-[0.98] text-zinc-200 hover:text-white font-mono font-semibold text-sm py-4 px-6 rounded-xl transition-all border border-[#333333] hover:border-zinc-500 shadow-sm"
              >
                <span>Browse Solar Bundles</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-white" />
              </button>
            </div>

            {/* Live Data Stat Ticker - Secondary Flat Cards */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left border-t border-[#2A2A2A]/80 font-mono">
              <div className="bg-[#141414] p-3.5 rounded-lg border border-[#222222] hover:border-[#2A2A2A] transition-colors">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">PARK DISPATCHES</div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">1,420+</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">Across 36 States</div>
              </div>

              <div className="bg-[#141414] p-3.5 rounded-lg border border-[#222222] hover:border-[#2A2A2A] transition-colors">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">TESTING RATE</div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">100%</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">Bench & Video Verified</div>
              </div>

              <div className="bg-[#141414] p-3.5 rounded-lg border border-[#222222] hover:border-[#2A2A2A] transition-colors">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">PRE-PAYMENT RISK</div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">0.00%</div>
                <div className="text-[10px] text-zinc-400 mt-0.5">Pay on Park Arrival</div>
              </div>

              <div className="bg-[#141414] p-3.5 rounded-lg border border-[#222222] hover:border-[#2A2A2A] transition-colors">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">HUB LOCATION</div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">ALABA</div>
                <div className="text-[10px] text-zinc-400 mt-0.5">Ojo, Lagos State</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. TRUST CENTER SECTION */}
      <TrustCenter />

      {/* 3. FIND YOUR POWER SOLUTION (Problem-Based Entry Points) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="font-mono text-xs text-[#FF3B1F] font-bold uppercase tracking-widest">
            // STEP 1: IDENTIFY YOUR PROBLEM
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white">
            Find Your Power Solution
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-body">
            We structure systems by your real daily power problem — not confusing electrical jargon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEM_ENTRY_POINTS.map((item) => {
            const recommendedBundle = SOLAR_BUNDLES.find(b => b.id === item.recommendedBundleId);
            return (
              <div 
                key={item.id}
                className="bg-[#161616] border border-[#2A2A2A] hover:border-[#FF3B1F] rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-[#2A2A2A] border border-[#2A2A2A] group-hover:border-[#FF3B1F]/50 rounded-xl flex items-center justify-center transition-colors">
                    {getProblemIcon(item.iconName)}
                  </div>

                  <div>
                    <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#FF3B1F] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="bg-[#111111] p-3 rounded-lg border border-[#2A2A2A]">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">
                      TYPICAL APPLIANCE LOAD:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.typicalLoad.map((load, idx) => (
                        <span key={idx} className="bg-[#2A2A2A] text-zinc-300 text-[10px] px-2 py-0.5 rounded font-mono">
                          {load}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">ESTIMATED COST</span>
                    <span className="font-mono text-xs font-bold text-white">{item.estimatedCostRange}</span>
                  </div>

                  <button
                    onClick={() => {
                      if (recommendedBundle) {
                        onNavigate('solutions', recommendedBundle.tier);
                      } else {
                        onNavigate('solutions');
                      }
                    }}
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#FF3B1F] hover:underline"
                  >
                    <span>View Solution</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED SOLUTIONS (BUNDLES PREVIEW) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#2A2A2A] pb-6">
          <div>
            <span className="font-mono text-xs text-[#FF3B1F] font-bold uppercase tracking-widest">
              // READY-TO-DISPATCH BUNDLES
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-1">
              Featured Solar Equipment Bundles
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Complete pre-engineered kits with explicit itemized breakdowns. Configure options and generate an instant WhatsApp order link.
            </p>
          </div>

          <button
            onClick={() => onNavigate('solutions')}
            className="inline-flex items-center gap-2 bg-[#2A2A2A] hover:bg-[#333333] text-white font-mono text-xs font-bold px-4 py-2.5 rounded-lg border border-[#2A2A2A] transition-colors"
          >
            <span>View All 6 Solution Tiers</span>
            <ArrowRight className="w-4 h-4 text-[#FF3B1F]" />
          </button>
        </div>

        {/* Display top featured bundles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLAR_BUNDLES.slice(0, 3).map((bundle) => (
            <BundleCard 
              key={bundle.id} 
              bundle={bundle} 
              onOpenVideoModal={onOpenVideoModal}
            />
          ))}
        </div>
      </section>

      {/* 5. DELIVERY TRANSPARENCY (NUMBERED PROCESS) */}
      <section className="bg-[#161616] border-y border-[#2A2A2A] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="font-mono text-xs text-[#FF3B1F] font-bold uppercase tracking-widest">
              // STEP-BY-STEP TRANSPARENCY
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white">
              How Payment-on-Delivery Works at the Motor Park
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-body">
              Written for first-time buyers. You never risk your money before physically seeing your verified equipment.
            </p>
          </div>

          {/* 8-Step Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
            {deliverySteps.map((step) => (
              <div 
                key={step.num}
                className="bg-[#111111] border border-[#2A2A2A] rounded-xl p-5 relative space-y-2 hover:border-[#FF3B1F]/60 transition-colors"
              >
                <span className="text-[#FF3B1F] text-2xl font-bold font-mono block">
                  {step.num}.
                </span>
                <h3 className="text-white font-bold text-sm font-heading">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-xs font-body leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Park Estimator Widget */}
          <ParkDeliveryEstimator />

        </div>
      </section>

      {/* 6. SOCIAL PROOF / DISPATCH LOGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#2A2A2A] pb-6">
          <div>
            <span className="font-mono text-xs text-[#FF3B1F] font-bold uppercase tracking-widest">
              // LIVE DISPATCH LOGS & EMBEDDED VIDEO PROOF
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-1">
              Real Park Dispatches & Social Video Embeds
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Proof of work: Pre-dispatch videos embedded directly from unlisted YouTube channels & Instagram Reels (zero mobile data lag).
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 bg-[#161616] px-3 py-1.5 rounded border border-[#2A2A2A]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Updated Daily from Alaba Market</span>
          </span>
        </div>

        {/* Featured Video Embed Component */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <MediaEmbedPlayer 
              title="Alaba Bench Testing & Transport Dispatch Clip" 
              badgeLabel="LIVE DISPATCH SOCIAL REEL"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 space-y-3 font-mono text-xs">
              <span className="text-[#FF3B1F] font-bold uppercase text-[10px] block">
                ⚡ MEDIA HANDLING POLICY
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                Fast Mobile Data & Social Marketing Reuse
              </h3>
              <p className="text-zinc-400 font-body leading-relaxed text-xs">
                To guarantee zero-lag browsing on Nigerian 3G/4G networks, dispatch videos are embedded directly from unlisted YouTube and Instagram marketing channels rather than hosting heavy raw MP4 files.
              </p>
              <div className="pt-2 border-t border-[#2A2A2A] text-[11px] text-zinc-300 space-y-1">
                <div>• <strong>Photos:</strong> Direct site assets via AI Studio.</div>
                <div>• <strong>Videos:</strong> YouTube Unlisted & Instagram Reels.</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {DISPATCH_LOGS.slice(0, 2).map((log) => (
                <div 
                  key={log.id}
                  className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-4 font-mono text-xs flex items-center gap-3"
                >
                  <img 
                    src={log.videoThumbnail} 
                    alt={log.bundleName} 
                    className="w-16 h-16 object-cover rounded-lg shrink-0 border border-[#2A2A2A]"
                  />
                  <div className="space-y-1 overflow-hidden">
                    <div className="text-white font-bold text-xs truncate">
                      {log.bundleName}
                    </div>
                    <div className="text-zinc-400 text-[10px]">
                      📍 {log.destinationState} ({log.destinationPark})
                    </div>
                    <span className="inline-block bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[9px] font-bold">
                      {log.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
