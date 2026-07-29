import React from 'react';
import { 
  CheckCircle2, 
  Video, 
  ShieldCheck, 
  Truck, 
  Award, 
  MessageSquare,
  Activity,
  Zap
} from 'lucide-react';

export const TrustCenter: React.FC = () => {
  const trustPillars = [
    {
      icon: Activity,
      title: 'Tested Before Dispatch',
      badge: '100% BENCH TESTED',
      description: 'Every inverter, panel, and battery is unpacked and bench-tested at our Alaba Market hub with a digital multimeter & oscilloscope before leaving.'
    },
    {
      icon: Video,
      title: 'Video-Verified Delivery',
      badge: 'SERIAL NUMBER MATCH',
      description: 'We record a timestamped video clip showing serial numbers and multimeter voltage test parameters, sent to your WhatsApp before dispatch.'
    },
    {
      icon: ShieldCheck,
      title: 'Pay on Delivery (POD)',
      badge: 'ZERO PRE-PAYMENT RISK',
      description: 'Goods travel via verified transport parks. Inspect your item at your local motor park against the video clip before releasing payment.'
    },
    {
      icon: Truck,
      title: 'Nationwide Park Dispatch',
      badge: '36 STATES & FCT',
      description: 'Direct logistics waybill to motor park hubs in Abuja, Enugu, Kano, Port Harcourt, Onitsha, Ibadan, Benin, Calabar, and more.'
    },
    {
      icon: Award,
      title: 'Written Warranty Terms',
      badge: '12-36 MONTHS',
      description: 'All equipment includes authorized Tier-1 manufacturer warranties (10-25 yrs for panels, 12-36 mos for inverters & batteries).'
    },
    {
      icon: MessageSquare,
      title: 'Direct WhatsApp Support',
      badge: 'ENGINEER ON CALL',
      description: 'Get direct live video guidance from our senior Alaba technicians for your local electrician during on-site installation.'
    }
  ];

  return (
    <section className="py-16 bg-[#161616] border-y border-[#2A2A2A] relative overflow-hidden">
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#2A2A2A] border border-[#2A2A2A] px-3 py-1 rounded-full text-xs font-mono text-zinc-300 mb-3">
            <Zap className="w-3.5 h-3.5 text-white fill-white/20" />
            <span>ALABA INT'L TRUST ARCHITECTURE</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Built to Eliminate Every Buying Risk in Nigeria
          </h2>
          <p className="mt-3 text-zinc-400 font-body text-sm sm:text-base leading-relaxed">
            Buying high-value solar equipment across states can be stressful. Our 6-layer Trust Center ensures you never lose a single Naira to fake claims or damaged dispatch.
          </p>
        </div>

        {/* Grid of Trust Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="bg-[#111111] border border-[#2A2A2A] hover:border-zinc-500/60 rounded-xl p-6 transition-all duration-300 group hover:-translate-y-1 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#2A2A2A] border border-[#2A2A2A] group-hover:border-zinc-400 rounded-lg flex items-center justify-center text-white transition-colors">
                      <Icon className="w-6 h-6 text-zinc-200" />
                    </div>
                    <span className="font-mono text-[10px] font-bold text-zinc-300 bg-[#2A2A2A] px-2 py-1 rounded tracking-wider border border-[#2A2A2A]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-white group-hover:text-zinc-100 transition-colors mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-zinc-400 font-body leading-relaxed">
                    {pillar.description}
                  </p>
                </div>


              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
