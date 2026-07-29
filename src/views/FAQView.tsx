import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/solarData';
import { HelpCircle, ChevronDown, Search, MessageSquare, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FAQView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const filteredFaqs = FAQ_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const whatsappUrl = buildWhatsAppUrl({
    sourcePage: 'FAQ Page'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 font-body">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded text-xs font-mono text-zinc-300">
          <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>FREQUENTLY ASKED QUESTIONS</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Everything You Need to Know
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Clear answers about motor park delivery, bench testing, Payment on Delivery (POD) policies, and solar component warranties.
        </p>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 space-y-4 font-mono">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3.5" />
          <input 
            type="text"
            placeholder="Search FAQ questions (e.g., warranty, motor park, tubular, payment)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-zinc-400 rounded-xl pl-9 pr-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              selectedCategory === 'all' 
                ? 'bg-[#2A2A2A] text-white border-zinc-400 font-bold' 
                : 'bg-[#111111] text-zinc-400 border-[#2A2A2A] hover:text-white'
            }`}
          >
            All Questions
          </button>
          <button
            onClick={() => setSelectedCategory('payment')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              selectedCategory === 'payment' 
                ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold' 
                : 'bg-[#111111] text-zinc-400 border-[#2A2A2A] hover:text-white'
            }`}
          >
            Payment on Delivery (POD)
          </button>
          <button
            onClick={() => setSelectedCategory('delivery')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              selectedCategory === 'delivery' 
                ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold' 
                : 'bg-[#111111] text-zinc-400 border-[#2A2A2A] hover:text-white'
            }`}
          >
            Delivery & Transit
          </button>
          <button
            onClick={() => setSelectedCategory('testing')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              selectedCategory === 'testing' 
                ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold' 
                : 'bg-[#111111] text-zinc-400 border-[#2A2A2A] hover:text-white'
            }`}
          >
            Bench Testing & Video
          </button>
          <button
            onClick={() => setSelectedCategory('warranty')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              selectedCategory === 'warranty' 
                ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold' 
                : 'bg-[#111111] text-zinc-400 border-[#2A2A2A] hover:text-white'
            }`}
          >
            Warranty Policy
          </button>
          <button
            onClick={() => setSelectedCategory('technical')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              selectedCategory === 'technical' 
                ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold' 
                : 'bg-[#111111] text-zinc-400 border-[#2A2A2A] hover:text-white'
            }`}
          >
            Technical & Cabling
          </button>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div 
              key={faq.id}
              className="bg-[#161616] border border-[#2A2A2A] rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-heading text-base font-bold text-white hover:text-[#FF3B1F] transition-colors focus:outline-none"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 shrink-0 text-[#FF3B1F] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs text-zinc-300 font-body leading-relaxed border-t border-[#2A2A2A]/50 bg-[#111111]/50 space-y-2">
                  <p>{faq.answer}</p>
                  <div className="pt-2 flex items-center gap-2 font-mono text-[11px] text-[#FF3B1F]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>SolarKit Alaba Standard</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="text-center py-12 bg-[#161616] rounded-xl border border-[#2A2A2A] text-zinc-400 font-mono text-xs">
            No FAQ results found for "{searchTerm}". Ask us directly on WhatsApp!
          </div>
        )}
      </div>

      {/* Still Have Questions Box */}
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto font-mono">
        <h3 className="text-xl font-bold text-white font-heading">
          Have a specific question not listed here?
        </h3>
        <p className="text-xs text-zinc-400">
          Our Alaba Market technical team responds on WhatsApp within minutes.
        </p>
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3 px-6 rounded-xl shadow-lg shadow-[#FF3B1F]/20"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Ask Us on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
};
