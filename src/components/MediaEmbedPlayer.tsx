import React, { useState } from 'react';
import { Video, Play, Maximize2, X, ShieldCheck } from 'lucide-react';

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
  badgeLabel = 'DISPATCH BENCH VIDEO'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [activeYoutubeId] = useState(youtubeId);

  return (
    <>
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

          <button
            onClick={() => {
              setIsPlaying(true);
              setIsFullScreen(true);
            }}
            className="flex items-center gap-1.5 bg-[#2A2A2A] hover:bg-[#333333] text-zinc-300 hover:text-white px-2.5 py-1 rounded text-[11px] font-mono transition-colors border border-zinc-700/60"
            title="Watch in Full Screen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Full Screen</span>
          </button>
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

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#E03016] text-white font-bold text-xs py-3 px-6 rounded-xl transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-[#FF3B1F]/20"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Play Video</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(true);
                    setIsFullScreen(true);
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#2A2A2A] hover:bg-[#333333] text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors border border-zinc-700/60"
                >
                  <Maximize2 className="w-4 h-4 text-zinc-300" />
                  <span>Full Screen</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Full Screen Video Overlay Lightbox */}
      {isFullScreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center p-2 sm:p-6 animate-fadeIn"
          onClick={() => setIsFullScreen(false)}
        >
          <div 
            className="w-full max-w-5xl bg-[#111111] border border-[#2A2A2A] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#1A1A1A] px-4 py-3 border-b border-[#2A2A2A] flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-white font-bold truncate max-w-md">
                  FULL SCREEN VIDEO: {title}
                </span>
              </div>
              <button
                onClick={() => setIsFullScreen(false)}
                className="p-1.5 text-zinc-400 hover:text-white bg-[#2A2A2A] hover:bg-[#333333] rounded-lg transition-colors"
                aria-label="Close full screen video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="w-full aspect-video bg-black relative">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-[#161616] border-t border-[#2A2A2A] flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="text-emerald-400">✓ Bench Testing Proof Recorded at Alaba Hub</span>
              <button
                onClick={() => setIsFullScreen(false)}
                className="bg-[#2A2A2A] hover:bg-[#333333] text-white px-4 py-1.5 rounded-lg transition-colors"
              >
                Exit Full Screen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


