import React, { useState } from 'react';
import { PageRoute } from '../types';
import { SOLARKIT_DISPLAY_PHONE, buildWhatsAppUrl } from '../utils/whatsapp';
import { 
  Zap, 
  ShieldCheck, 
  Menu, 
  X, 
  MessageSquare, 
  ChevronDown, 
  Truck, 
  HelpCircle, 
  BookOpen, 
  Info, 
  Grid,
  PhoneCall
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, targetTier?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  const handleNavClick = (page: PageRoute, targetTier?: string) => {
    onNavigate(page, targetTier);
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
  };

  const directWhatsAppLink = buildWhatsAppUrl({
    sourcePage: 'Navbar Header'
  });

  return (
    <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b border-[#2A2A2A]">
      {/* Top micro ticker bar */}
      <div className="bg-[#1A1A1A] border-b border-[#2A2A2A]/60 text-xs font-mono text-[#F2F0EC]/80">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-1.5 flex flex-wrap justify-between items-center gap-x-6 gap-y-1">
          <div className="flex items-center gap-2 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B1F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3B1F]"></span>
            </span>
            <span className="text-zinc-300 font-semibold tracking-wider uppercase">ALABA INT'L HUB ONLINE</span>
            <span className="hidden sm:inline text-zinc-500">•</span>
            <span className="hidden sm:inline text-zinc-300">Dispatch Bench Operational</span>
          </div>
          <div className="flex items-center gap-4 text-[#F2F0EC]/70 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Pay-On-Delivery Verified</span>
            </span>
            <span className="hidden md:inline text-zinc-500">•</span>
            <a 
              href={`tel:${SOLARKIT_DISPLAY_PHONE.replace(/\s+/g, '')}`}
              className="hidden md:flex items-center gap-1 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3 h-3" />
              <span>{SOLARKIT_DISPLAY_PHONE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="w-full px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Brand Logo - Distinctive Abstract Solar Grid Mark */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none shrink-0"
        >
          <div className="w-9 h-9 bg-[#1D1D1D] border border-zinc-700/80 rounded-lg flex items-center justify-center group-hover:border-zinc-400 transition-all shadow-sm">
            <div className="grid grid-cols-2 gap-1 w-4 h-4">
              <div className="bg-zinc-100 rounded-[1px]"></div>
              <div className="bg-zinc-400 rounded-[1px]"></div>
              <div className="bg-zinc-400 rounded-[1px]"></div>
              <div className="bg-[#FF3B1F] rounded-[1px]"></div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-white group-hover:text-zinc-100 transition-colors">
                SolarKit<span className="text-zinc-400 font-normal text-lg">.shop</span>
              </span>
            </div>
            <p className="text-[10px] font-mono text-zinc-400 tracking-widest uppercase leading-none mt-0.5">
              ALABA HUB • LAGOS
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-3 ml-6 lg:ml-12 mr-auto">
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
              currentPage === 'home' 
                ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
            }`}
          >
            Home
          </button>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              onClick={() => setSolutionsDropdownOpen(!solutionsDropdownOpen)}
              onMouseEnter={() => setSolutionsDropdownOpen(true)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-1 ${
                currentPage === 'solutions' 
                  ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                  : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${solutionsDropdownOpen ? 'rotate-180 text-white' : ''}`} />
            </button>

            {solutionsDropdownOpen && (
              <div 
                onMouseLeave={() => setSolutionsDropdownOpen(false)}
                className="absolute top-full left-0 w-64 mt-1 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg shadow-2xl py-2 z-50 text-sm animate-fadeIn"
              >
                <div className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-500 border-b border-[#2A2A2A] mb-1">
                  Solar Bundles & Tiers
                </div>
                <button
                  onClick={() => handleNavClick('solutions', 'all')}
                  className="w-full text-left px-4 py-2 hover:bg-[#2A2A2A] text-zinc-200 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Grid className="w-4 h-4 text-emerald-400" />
                  <span>All Solar Solutions</span>
                </button>
                <button
                  onClick={() => handleNavClick('solutions', 'personal')}
                  className="w-full text-left px-4 py-2 hover:bg-[#2A2A2A] text-zinc-200 hover:text-white transition-colors"
                >
                  Personal & Emergency (300W–500W)
                </button>
                <button
                  onClick={() => handleNavClick('solutions', 'home')}
                  className="w-full text-left px-4 py-2 hover:bg-[#2A2A2A] text-zinc-200 hover:text-white transition-colors"
                >
                  Home Essentials (1.5kVA - 3.6kW)
                </button>
                <button
                  onClick={() => handleNavClick('solutions', 'battery')}
                  className="w-full text-left px-4 py-2 hover:bg-[#2A2A2A] text-zinc-200 hover:text-white transition-colors"
                >
                  Battery Systems (2-Tubular & Lithium)
                </button>
                <button
                  onClick={() => handleNavClick('solutions', 'business')}
                  className="w-full text-left px-4 py-2 hover:bg-[#2A2A2A] text-zinc-200 hover:text-white transition-colors"
                >
                  Business & Heavy Duty (7.6kW - 10kW)
                </button>
                <button
                  onClick={() => handleNavClick('solutions', 'custom')}
                  className="w-full text-left px-4 py-2 hover:bg-[#2A2A2A] text-zinc-200 font-medium border-t border-[#2A2A2A] mt-1 pt-2 transition-colors"
                >
                  Custom WhatsApp Quote
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('why-solarkit')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
              currentPage === 'why-solarkit' 
                ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
            }`}
          >
            Why SolarKit
          </button>

          <button
            onClick={() => handleNavClick('how-it-works')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
              currentPage === 'how-it-works' 
                ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
            }`}
          >
            How It Works
          </button>

          <button
            onClick={() => handleNavClick('knowledge')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
              currentPage === 'knowledge' 
                ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
            }`}
          >
            Power Notes
          </button>

          <button
            onClick={() => handleNavClick('faq')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
              currentPage === 'faq' 
                ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
            }`}
          >
            FAQ
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
              currentPage === 'contact' 
                ? 'text-white bg-[#2A2A2A] font-semibold shadow-sm' 
                : 'text-zinc-300 hover:text-white hover:bg-[#2A2A2A]/40'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Secondary Subdued Nav Action (Does not compete with Hero primary CTA) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={directWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-zinc-300 hover:text-white font-mono text-xs font-semibold px-3.5 py-2 rounded-lg border border-zinc-700/80 hover:border-zinc-500 bg-[#1A1A1A] hover:bg-[#242424] transition-all shadow-sm group"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>WhatsApp Line</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={directWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-[#FF3B1F] text-white rounded-lg sm:hidden flex items-center justify-center"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-5 h-5 fill-white/20" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white hover:bg-[#2A2A2A] rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161616] border-b border-[#2A2A2A] px-4 pt-3 pb-6 space-y-3 font-mono text-sm animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 text-xs text-zinc-400 pb-2 border-b border-[#2A2A2A]">
            <div className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Pay on Delivery</span>
            </div>
            <div className="flex items-center gap-1 text-zinc-300">
              <Truck className="w-3.5 h-3.5" />
              <span>36 States Transit</span>
            </div>
          </div>

          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between ${
              currentPage === 'home' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-200'
            }`}
          >
            <span>01. Home</span>
          </button>

          <div className="space-y-1 pl-2 border-l-2 border-[#2A2A2A] my-1">
            <button
              onClick={() => handleNavClick('solutions', 'all')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between ${
                currentPage === 'solutions' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-300'
              }`}
            >
              <span>02. Solutions (All Bundles)</span>
            </button>
            <button
              onClick={() => handleNavClick('solutions', 'personal')}
              className="w-full text-left px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
            >
              └ Personal & Emergency (300W)
            </button>
            <button
              onClick={() => handleNavClick('solutions', 'home')}
              className="w-full text-left px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
            >
              └ Home Essentials (1.5kVA - 3.6kW)
            </button>
            <button
              onClick={() => handleNavClick('solutions', 'battery')}
              className="w-full text-left px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
            >
              └ Battery Systems (2-Tubular / Li)
            </button>
            <button
              onClick={() => handleNavClick('solutions', 'business')}
              className="w-full text-left px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
            >
              └ Business & Heavy Duty (7.6kW–10kW)
            </button>
          </div>

          <button
            onClick={() => handleNavClick('why-solarkit')}
            className={`w-full text-left px-3 py-2.5 rounded-lg ${
              currentPage === 'why-solarkit' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-200'
            }`}
          >
            03. Why SolarKit
          </button>

          <button
            onClick={() => handleNavClick('how-it-works')}
            className={`w-full text-left px-3 py-2.5 rounded-lg ${
              currentPage === 'how-it-works' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-200'
            }`}
          >
            04. How It Works (Delivery Process)
          </button>

          <button
            onClick={() => handleNavClick('knowledge')}
            className={`w-full text-left px-3 py-2.5 rounded-lg ${
              currentPage === 'knowledge' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-200'
            }`}
          >
            05. Power Notes
          </button>

          <button
            onClick={() => handleNavClick('faq')}
            className={`w-full text-left px-3 py-2.5 rounded-lg ${
              currentPage === 'faq' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-200'
            }`}
          >
            06. FAQ
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-3 py-2.5 rounded-lg ${
              currentPage === 'contact' ? 'bg-[#2A2A2A] text-white font-bold' : 'text-zinc-200'
            }`}
          >
            07. Contact & Address
          </button>

          <div className="pt-2">
            <a
              href={directWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#FF3B1F] text-white font-mono text-sm font-semibold py-3 rounded-lg shadow-md"
            >
              <MessageSquare className="w-4 h-4 fill-white/20" />
              <span>Start WhatsApp Order Inquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
