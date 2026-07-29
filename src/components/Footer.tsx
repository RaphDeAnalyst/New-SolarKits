import React from 'react';
import { PageRoute } from '../types';
import { SOLARKIT_DISPLAY_PHONE, buildWhatsAppUrl } from '../utils/whatsapp';
import { Zap, MessageSquare, ShieldCheck, MapPin, Truck, Phone, Lock, ChevronRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute, targetTier?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const directWhatsAppLink = buildWhatsAppUrl({
    sourcePage: 'Footer Link'
  });

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A] text-zinc-400 text-sm font-body pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2A2A2A]">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#2A2A2A] border border-[#FF3B1F]/40 rounded flex items-center justify-center text-[#FF3B1F]">
                <Zap className="w-4 h-4 fill-[#FF3B1F]/20" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                SolarKit<span className="text-[#FF3B1F]">.shop</span>
              </span>
            </div>

            <p className="text-zinc-300 font-heading text-base font-medium max-w-md leading-relaxed">
              "Nigeria shouldn't require a generator to live comfortably. SolarKit exists to change that."
            </p>

            <p className="text-xs text-zinc-400 max-w-sm leading-normal">
              Direct Tier-1 solar equipment distribution hub located at Alaba International Market, Lagos. Every order tested live with video verification before motor park dispatch.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-300">
              <div className="flex items-center gap-1.5 bg-[#161616] px-3 py-1.5 rounded border border-[#2A2A2A]">
                <MapPin className="w-3.5 h-3.5 text-[#FF3B1F]" />
                <span>Alaba Int'l Market, Ojo, Lagos</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#161616] px-3 py-1.5 rounded border border-[#2A2A2A]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pay on Delivery Hub</span>
              </div>
            </div>
          </div>

          {/* Column 2: Solutions Tiers */}
          <div className="space-y-3 font-mono">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider text-[#FF3B1F]">
              // Solutions Tiers
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigate('solutions', 'personal')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Personal (300W–500W)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('solutions', 'home')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Home Essentials (1.5kVA)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('solutions', 'battery')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>2-Battery Tubular Hub</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('solutions', 'home')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Full Home (3.6kW System)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('solutions', 'business')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Business & Commercial (8kW+)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('solutions', 'custom')}
                  className="text-[#FF3B1F] hover:underline flex items-center gap-1 group text-left font-semibold mt-1"
                >
                  <span>Custom Quote on WhatsApp</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Process */}
          <div className="space-y-3 font-mono">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider text-[#FF3B1F]">
              // Trust & Logistics
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>8-Step Motor Park Delivery</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('why-solarkit')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Marketplace vs. SolarKit</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Transit Damage & Warranty</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('knowledge')}
                  className="hover:text-white transition-colors flex items-center gap-1 group text-left"
                >
                  <ChevronRight className="w-3 h-3 text-[#FF3B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Power Notes (Knowledge Hub)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Dispatch */}
          <div className="space-y-3 font-mono">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider text-[#FF3B1F]">
              // Contact Desk
            </h4>
            <p className="text-xs text-zinc-400">
              Mon – Sat: 8:00 AM – 6:00 PM<br />
              Alaba Int'l Market, Ojo, Lagos
            </p>
            <a 
              href={`tel:${SOLARKIT_DISPLAY_PHONE.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 text-xs text-white hover:text-[#FF3B1F] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF3B1F]" />
              <span>{SOLARKIT_DISPLAY_PHONE}</span>
            </a>
            <div className="pt-2">
              <a
                href={directWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#2A2A2A] hover:bg-[#FF3B1F] text-white text-xs font-mono font-semibold py-2 px-3 rounded transition-all border border-[#2A2A2A]"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat Sales on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 font-mono gap-4">
          <p>© {new Date().getFullYear()} SolarKit.shop — Alaba International Market, Lagos, Nigeria. All rights reserved.</p>
          <div className="flex items-center gap-4 text-zinc-400">
            <span className="flex items-center gap-1 text-emerald-500">
              <Lock className="w-3 h-3" />
              <span>Payment-on-Delivery Security</span>
            </span>
            <span>•</span>
            <span>No On-Site Card Collection</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
