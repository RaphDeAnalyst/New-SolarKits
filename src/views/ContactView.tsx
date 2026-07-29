import React, { useState } from 'react';
import { SOLARKIT_DISPLAY_PHONE, buildWhatsAppUrl } from '../utils/whatsapp';
import { MapPin, Phone, MessageSquare, Clock, ShieldCheck, Send, Zap, Truck } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [selectedState, setSelectedState] = useState('');
  const [applianceNotes, setApplianceNotes] = useState('');
  const [selectedBundle, setSelectedBundle] = useState('Home Essentials (1.5kVA Bundle)');

  const customWhatsAppUrl = buildWhatsAppUrl({
    bundleName: selectedBundle,
    stateOrCity: selectedState,
    customNotes: applianceNotes,
    sourcePage: 'Contact Form Builder'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 font-body">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded text-xs font-mono text-zinc-300">
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span>CONTACT & ALABA HUB LOCATION</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Direct Contact Desk
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Connect directly with our sales desk and senior technicians at Alaba International Market, Lagos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Info Column (5 cols) */}
        <div className="lg:col-span-5 bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 space-y-6 font-mono text-xs">
          <div>
            <h3 className="font-heading text-xl font-bold text-white mb-2">
              Hub Location & Contact
            </h3>
            <p className="text-zinc-400 font-body text-xs leading-relaxed">
              Our central testing bench and dispatch warehouse is based in the heart of Alaba International Market, Ojo, Lagos.
            </p>
          </div>

          <div className="space-y-4">
            
            <div className="flex items-start gap-3 bg-[#111111] p-4 rounded-xl border border-[#2A2A2A]">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block">MARKET HUB ADDRESS</span>
                <span className="text-white font-bold text-sm block mt-0.5">
                  Alaba International Market
                </span>
                <span className="text-zinc-400 text-xs">Ojo, Lagos State, Nigeria</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#111111] p-4 rounded-xl border border-[#2A2A2A]">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block">PHONE & WHATSAPP LINE</span>
                <a 
                  href={`tel:${SOLARKIT_DISPLAY_PHONE.replace(/\s+/g, '')}`}
                  className="text-white font-bold text-sm block mt-0.5 hover:text-[#FF3B1F] transition-colors"
                >
                  {SOLARKIT_DISPLAY_PHONE}
                </a>
                <span className="text-emerald-400 text-[10px]">WhatsApp Live 24/7</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#111111] p-4 rounded-xl border border-[#2A2A2A]">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block">DISPATCH BENCH HOURS</span>
                <span className="text-white font-bold text-sm block mt-0.5">
                  Monday – Saturday: 8:00 AM – 6:00 PM
                </span>
                <span className="text-zinc-400 text-xs">Sunday: Closed for Park Rest</span>
              </div>
            </div>

          </div>

          <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] text-[11px] text-zinc-400 space-y-1">
            <span className="text-white font-bold block text-xs">⚡ Direct Park Logistics Notice:</span>
            <p>
              Waybills are processed same-day for orders confirmed before 2:00 PM West Africa Time.
            </p>
          </div>
        </div>

        {/* Interactive Query Builder (7 cols) */}
        <div className="lg:col-span-7 bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 space-y-6 font-mono">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#2A2A2A] text-[#FF3B1F] px-2.5 py-1 rounded text-[10px] font-bold mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>PRE-FORMATTED WHATSAPP LEAD GENERATOR</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-white">
              Build Your WhatsApp Order Message
            </h3>
            <p className="text-xs text-zinc-400 mt-1 font-body">
              Fill in your details below to automatically construct a formatted message and send it directly to our Alaba sales desk on WhatsApp.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            
            <div className="space-y-1.5">
              <label className="text-zinc-300 font-bold block">
                1. Select Desired Solution Tier / Bundle:
              </label>
              <select
                value={selectedBundle}
                onChange={(e) => setSelectedBundle(e.target.value)}
                className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#FF3B1F] rounded-xl px-4 py-3 text-white focus:outline-none"
              >
                <option value="Personal & Emergency (350W Power Station)">
                  Personal & Room Power Station (350W - 500W)
                </option>
                <option value="Home Essentials (1.5kVA Bundle)">
                  Home Essentials Bundle (1.5kVA / 1.2kW System)
                </option>
                <option value="2-Battery Tubular System (2kVA Hub)">
                  2-Battery Tubular System (2kVA / 24V Hub)
                </option>
                <option value="Full Home Solar System (3.6kW System)">
                  Full Home Solar Power System (3.6kW)
                </option>
                <option value="Business & Commercial Power Hub (8kW+)">
                  Business & Commercial Power Hub (7.6kW - 10kW)
                </option>
                <option value="Custom Engineering System Quote">
                  Custom Engineering System Quote
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-zinc-300 font-bold block">
                2. Your Delivery State or City Motor Park:
              </label>
              <input 
                type="text"
                placeholder="e.g. Abuja (Utako), Enugu (Holy Ghost), Kano, Port Harcourt, Onitsha..."
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#FF3B1F] rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-zinc-300 font-bold block">
                3. List Your Primary Household / Office Appliances:
              </label>
              <textarea 
                rows={3}
                placeholder="e.g. 1 Inverter Fridge, 1 Smart TV, 3 Standing Fans, Laptops, 6 Bulbs..."
                value={applianceNotes}
                onChange={(e) => setApplianceNotes(e.target.value)}
                className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#FF3B1F] rounded-xl p-4 text-white placeholder-zinc-500 focus:outline-none font-body text-xs"
              />
            </div>

            {/* Generated Preview Message Box */}
            <div className="bg-[#111111] p-4 rounded-xl border border-[#2A2A2A] space-y-1 text-[11px] text-zinc-400">
              <span className="text-zinc-300 font-bold block uppercase text-[10px] text-[#FF3B1F]">
                // PRE-FORMATTED MESSAGE PREVIEW:
              </span>
              <p className="italic text-zinc-300">
                "Hello SolarKit Team! I am interested in {selectedBundle} for delivery to {selectedState || '[Your State]'}. Appliances: {applianceNotes || '[Your Appliances]'}. Please confirm exact price and dispatch video details."
              </p>
            </div>

            <div className="pt-2">
              <a
                href={customWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-mono font-bold text-xs py-4 px-6 rounded-xl transition-all shadow-xl shadow-[#FF3B1F]/20"
              >
                <Send className="w-4 h-4 fill-white/20" />
                <span>Send Formatted Inquiry on WhatsApp</span>
              </a>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
