import React, { useState } from 'react';
import { PARK_LOCATIONS } from '../data/solarData';
import { Truck, MapPin, Clock, ShieldCheck, ArrowRight, Search, PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const ParkDeliveryEstimator: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('Abuja (FCT)');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredParks = PARK_LOCATIONS.filter(p => 
    p.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.parkName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentPark = PARK_LOCATIONS.find(p => p.state === selectedState) || PARK_LOCATIONS[0];

  const whatsappUrl = buildWhatsAppUrl({
    stateOrCity: `${currentPark.state} (${currentPark.parkName})`,
    customNotes: `Checking park dispatch schedule and delivery fee for ${currentPark.parkName}.`,
    sourcePage: 'Motor Park Estimator'
  });

  return (
    <div className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 font-body shadow-xl relative overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
        
        {/* Left column: State Picker */}
        <div className="w-full lg:w-1/2 space-y-5">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#2A2A2A] text-zinc-300 px-2.5 py-1 rounded text-xs font-mono font-bold mb-2 border border-[#2A2A2A]">
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              <span>NATIONWIDE MOTOR PARK LOGISTICS</span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Find Your City's Motor Park Dispatch Schedule
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              All items are dispatched directly from our Alaba Market hub to verified motor parks across Nigeria under Payment on Delivery terms.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input 
              type="text"
              placeholder="Search state or city (e.g., Enugu, Kano, Abuja, PH)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-zinc-400 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none font-mono"
            />
          </div>

          {/* State Buttons List */}
          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
            {PARK_LOCATIONS.map((park) => {
              const isSelected = park.state === selectedState;
              return (
                <button
                  key={park.state}
                  onClick={() => setSelectedState(park.state)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                    isSelected 
                      ? 'bg-[#2A2A2A] text-white font-bold border border-zinc-400 shadow-md' 
                      : 'bg-[#1A1A1A] text-zinc-300 hover:bg-[#2A2A2A] hover:text-white border border-[#2A2A2A]'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-zinc-400" />
                  <span>{park.state}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Selected Park Card */}
        <div className="w-full lg:w-1/2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest">SELECTED STATE & PARK</span>
              <h4 className="text-lg font-bold text-white flex items-center gap-2 mt-0.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{currentPark.state} — {currentPark.city}</span>
              </h4>
            </div>
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded">
              POD ENABLED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="bg-[#111111] p-3 rounded-lg border border-[#2A2A2A]">
              <span className="text-zinc-500 text-[10px] block mb-1">DESTINATION PARK</span>
              <span className="text-white font-semibold text-xs leading-tight block">
                {currentPark.parkName}
              </span>
            </div>

            <div className="bg-[#111111] p-3 rounded-lg border border-[#2A2A2A]">
              <span className="text-zinc-500 text-[10px] block mb-1">ESTIMATED TRANSIT TIME</span>
              <span className="text-zinc-200 font-bold text-xs flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                <span>{currentPark.transitHours}</span>
              </span>
            </div>
          </div>

          <div className="bg-[#111111] p-3.5 rounded-lg border border-[#2A2A2A] flex items-center justify-between text-xs">
            <div>
              <span className="text-zinc-400 text-[10px] block">ESTIMATED WAYBILL FEE RANGE</span>
              <span className="text-white font-bold text-sm">{currentPark.deliveryFeeEstimate}</span>
            </div>
            <span className="text-[10px] text-zinc-400 max-w-[150px] text-right">
              Paid to park logistics agent upon inspection
            </span>
          </div>

          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-mono font-bold text-xs py-3 px-4 rounded-lg transition-all shadow-lg shadow-[#FF3B1F]/20"
            >
              <Truck className="w-4 h-4" />
              <span>Confirm Dispatch to {currentPark.state} via WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
