import React, { useState } from 'react';
import { Video, Play } from 'lucide-react';

interface MediaEmbedPlayerProps {
  title?: string;
  youtubeId?: string;
  instagramId?: string;
  defaultProvider?: 'youtube' | 'instagram';
  badgeLabel?: string;
}

export const MediaEmbedPlayer: React.FC<MediaEmbedPlayerProps> = ({
  title = 'Pre-Dispatch Alaba Bench Test Clip',
  youtubeId = 'LXb3EKWsInQ', // Sample YouTube ID
  instagramId = 'C_sample_reel', // Sample Instagram reel
  defaultProvider = 'youtube',
  badgeLabel = 'DISPATCH BENCH VIDEO'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeYoutubeId] = useState(youtubeId);

  return (
    <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl overflow-hidden shadow-xl font-mono">
      
      {/* Top Header */}
      <div className="bg-[#1D1D1D] px-4 py-3 border-b border-[#2A2A2A] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-ping"></span>
          <span className="text-zinc-300 font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-zinc-300" />
            <span>{badgeLabel}</span>
          </span>
        </div>
      </div>

      {/* Main Video Screen Container */}
      <div className="relative bg-black w-full aspect-video flex items-center justify-center overflow-hidden border-b border-[#2A2A2A]">
        
        {/* Active Embed Player */}
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${activeYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          /* Poster Preview Screen before click */
          <div className="relative w-full h-full bg-[#111111] flex flex-col items-center justify-center p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#FF3B1F]/10 border border-[#FF3B1F]/30 flex items-center justify-center">
              <Video className="w-8 h-8 text-[#FF3B1F]" />
            </div>

            <div className="space-y-1">
              <h4 className="text-white font-bold text-sm sm:text-base font-heading">
                {title}
              </h4>
            </div>

            <button
              onClick={() => setIsPlaying(true)}
              className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3 px-6 rounded-xl transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-[#FF3B1F]/20"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Play Video Stream</span>
            </button>
          </div>
        )}

      </div>

    </div>
  );
};

