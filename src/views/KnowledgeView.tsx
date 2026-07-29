import React from 'react';
import { BookOpen, Lock, Sparkles, ArrowRight, MessageSquare, Clock, Zap } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const KnowledgeView: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl({
    sourcePage: 'Power Notes Knowledge Hub Reserved Slot'
  });

  const upcomingArticles = [
    {
      title: 'Tubular vs. Lithium Batteries in 40°C Nigerian Heat',
      category: 'BATTERY ENGINEERING',
      readTime: '6 min read',
      summary: 'Why tall tubular batteries survive ambient heat cycles in northern/eastern states and when lithium iron phosphate (LiFePO4) justifies the higher upfront investment.'
    },
    {
      title: 'How to Spot Fake 550W Panels in Alaba Market',
      category: 'EQUIPMENT AUTHENTICITY',
      readTime: '8 min read',
      summary: 'A step-by-step physical guide to inspecting busbars, junction boxes, and flash test report certificates on Tier-1 monocrystalline panels.'
    },
    {
      title: 'Generator vs. Solar Inverter: 24-Month True Cost Analysis',
      category: 'POWER ECONOMICS',
      readTime: '5 min read',
      summary: 'Comparing petrol/diesel consumption at ₦1,200/liter against a 3.6kW solar array over two years of daily grid load shedding.'
    },
    {
      title: 'Sizing Your Inverter Cable Run to Prevent Voltage Drop',
      category: 'INSTALLATION GUIDE',
      readTime: '7 min read',
      summary: 'Why choosing 16mm² copper cable over standard 10mm² wire saves 15% battery energy loss over 15-meter roof runs.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 font-body">
      
      {/* Page Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded text-xs font-mono text-zinc-300">
          <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
          <span>RESERVED KNOWLEDGE SLOT // POWER NOTES</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Power Notes <span className="text-zinc-500 text-2xl font-mono">(Coming Soon)</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Technical briefings, equipment tear-downs, and maintenance guides written specifically for Nigerian solar buyers and installers by Alaba Senior Engineers.
        </p>
      </div>

      {/* Reserved Slot Banner */}
      <div className="bg-[#1A1A1A] border-l-4 border-l-zinc-400 border-y border-r border-[#2A2A2A] p-6 rounded-r-2xl font-mono text-xs text-zinc-300 space-y-2">
        <div className="flex items-center gap-2 text-zinc-200 font-bold">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>NAVIGATION SLOT RESERVED</span>
        </div>
        <p className="text-zinc-300 text-xs font-body leading-relaxed">
          This publication slot is structured for post-launch technical articles. Have a specific engineering question right now regarding inverter sizing or battery technology? Message our Alaba technical desk directly.
        </p>
      </div>

      {/* Teaser Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {upcomingArticles.map((art, idx) => (
          <div 
            key={idx}
            className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 relative space-y-3 opacity-90 hover:opacity-100 transition-opacity font-mono"
          >
            <div className="flex items-center justify-between text-[10px] text-zinc-500">
              <span className="bg-[#2A2A2A] text-[#FF3B1F] px-2 py-0.5 rounded font-bold">
                {art.category}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{art.readTime}</span>
              </span>
            </div>

            <h3 className="font-heading text-lg font-bold text-white">
              {art.title}
            </h3>

            <p className="text-xs text-zinc-400 font-body leading-relaxed">
              {art.summary}
            </p>

            <div className="pt-2 flex items-center justify-between text-[11px] text-zinc-500 border-t border-[#2A2A2A]">
              <span className="flex items-center gap-1 text-zinc-400">
                <Lock className="w-3 h-3 text-[#FF3B1F]" />
                <span>Article in Editorial Draft</span>
              </span>
              <span className="text-[#FF3B1F]">Post-Launch Addition</span>
            </div>
          </div>
        ))}
      </div>

      {/* WhatsApp Engineering Consultation Box */}
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto font-mono">
        <Zap className="w-8 h-8 text-[#FF3B1F] mx-auto" />
        <h3 className="text-xl font-bold text-white font-heading">
          Need immediate technical advice on solar sizing?
        </h3>
        <p className="text-xs text-zinc-400">
          Our Alaba engineers are available on WhatsApp to audit your appliance load list for free.
        </p>
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3 px-6 rounded-xl shadow-lg shadow-[#FF3B1F]/20"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Consult Engineer on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
};
