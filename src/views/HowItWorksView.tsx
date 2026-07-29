import React from 'react';
import { ParkDeliveryEstimator } from '../components/ParkDeliveryEstimator';
import { ShieldCheck, Truck, Video, CheckCircle2, MessageSquare, MapPin, AlertCircle, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const HowItWorksView: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl({
    sourcePage: 'How It Works Guide'
  });

  const fullSteps = [
    {
      num: '1',
      title: 'Message us on WhatsApp with what you need',
      desc: 'Send us your load requirements (e.g. "I want to power a fridge, 2 TVs, 3 fans, and lighting") or select one of our pre-engineered bundles.'
    },
    {
      num: '2',
      title: 'We confirm price, bundle, and your delivery park',
      desc: 'Our Alaba sales team calculates your exact solar cable run and confirms the exact motor park hub in your state (e.g., Utako in Abuja, Holy Ghost in Enugu, Waterlines in PH).'
    },
    {
      num: '3',
      title: 'We test the item & send a verification video',
      desc: 'Before packing, our senior engineer tests panel open-circuit voltage, battery health, and inverter wave output on the bench. We record a personalized HD video clip showing your item serial numbers.'
    },
    {
      num: '4',
      title: 'Shipped via trusted motor park logistics marked POD',
      desc: 'The equipment is secured in a protective transport crate and handed over to a verified park transport agency (Peace Mass, ABC, GUO, or GIG) under a Payment-on-Delivery waybill.'
    },
    {
      num: '5',
      title: 'Goods arrive at your park — released to no one until paid',
      desc: 'When the park truck arrives at your destination city, the park dispatch officer calls your phone. The goods remain in park custody until you arrive.'
    },
    {
      num: '6',
      title: 'You inspect & video-confirm at the park',
      desc: 'You physically inspect the sealed equipment crate at the park, verifying the serial numbers against the test video sent to your WhatsApp.'
    },
    {
      num: '7',
      title: 'You pay for the goods + delivery fee to the park agent',
      desc: 'Once satisfied with your physical inspection, you pay the park agent directly via bank transfer or cash.'
    },
    {
      num: '8',
      title: 'You take your goods home safely',
      desc: 'You load your solar system into your vehicle and take it home. Our technical team remains on call via WhatsApp video to guide your installer.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 font-body">
      
      {/* Page Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded text-xs font-mono text-zinc-300">
          <Truck className="w-3.5 h-3.5 text-emerald-400" />
          <span>CONFIRMED MOTOR PARK DELIVERY PROCESS</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          How Motor Park Dispatch Works
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Written for first-time, slightly nervous buyers. Here is the exact 8-step journey your solar equipment takes from our Alaba Market bench to your home.
        </p>
      </div>

      {/* Step by Step Timeline */}
      <div className="space-y-6">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          <span>The 8-Step Risk-Free Journey</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
          {fullSteps.map((s) => (
            <div 
              key={s.num}
              className="bg-[#161616] border border-[#2A2A2A] hover:border-zinc-500/60 rounded-xl p-6 relative space-y-2 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-[#2A2A2A] border border-zinc-600 text-white font-bold flex items-center justify-center font-mono text-sm">
                  {s.num}
                </span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest">
                  STEP {s.num} OF 8
                </span>
              </div>

              <h3 className="font-heading text-base font-bold text-white group-hover:text-zinc-100 transition-colors">
                {s.title}
              </h3>

              <p className="text-zinc-400 font-body text-xs leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Park Schedule Calculator */}
      <ParkDeliveryEstimator />

      {/* First Time Buyer Guarantee Note */}
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 font-mono">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>FIRST-TIME BUYER GUARANTEE</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-white">
            Still Have Questions About Delivery to Your State?
          </h3>
          <p className="text-xs text-zinc-400 font-body leading-relaxed">
            Speak directly with our Alaba dispatch officer right now on WhatsApp. We can show you recent waybill receipts for your state's motor park.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-lg shadow-[#FF3B1F]/20"
        >
          <MessageSquare className="w-4 h-4 fill-white/20" />
          <span>Ask Dispatch Officer on WhatsApp</span>
        </a>
      </div>

    </div>
  );
};
