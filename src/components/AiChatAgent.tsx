import React, { useState, useRef, useEffect } from 'react';
import { PageRoute, SolarBundle } from '../types';
import { SOLAR_BUNDLES } from '../data/solarData';
import { 
  Bot, 
  Send, 
  X, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  MessageSquare, 
  CheckCircle2, 
  Video, 
  Truck, 
  ChevronRight,
  ExternalLink,
  Zap,
  HelpCircle
} from 'lucide-react';

interface NavigationAction {
  label: string;
  page?: PageRoute;
  bundleId?: string;
  tier?: string;
  isWhatsapp?: boolean;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  navigationActions?: NavigationAction[];
  quickFollowUps?: string[];
}

interface AiChatAgentProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, targetTier?: string) => void;
  onOpenBundleDetails: (bundle: SolarBundle) => void;
}

export const AiChatAgent: React.FC<AiChatAgentProps> = ({
  currentPage,
  onNavigate,
  onOpenBundleDetails
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initial welcome message
  const initialMessages: ChatMessage[] = [
    {
      id: 'welcome-1',
      role: 'assistant',
      content: "Hello! I'm **Sola**, your Alaba Market Solar AI Advisor. I can help you calculate your load, pick the right bundle, or navigate directly to equipment details and delivery information.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      navigationActions: [
        { label: '📦 Browse All Solar Bundles', page: 'solutions' },
        { label: '🚚 How Pay-On-Delivery Works', page: 'how-it-works' },
        { label: '⚡ Open Solar Sizing Guide', page: 'knowledge' }
      ],
      quickFollowUps: [
        "What system powers a freezer & TV?",
        "How do I pay on delivery at motor park?",
        "Which battery is better: Tubular or Lithium?"
      ]
    }
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const queryText = (textToSend || input).trim();
    if (!queryText || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      // Call backend API /api/chat
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          currentRoute: currentPage
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || "I'm ready to help you explore our solar options direct from Alaba Market!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        navigationActions: data.navigationActions || [],
        quickFollowUps: data.quickFollowUps || []
      };

      setMessages(prev => [...prev, assistantMsg]);

    } catch (err) {
      console.error('Chat error:', err);
      // Fallback assistant response
      const fallbackMsg: ChatMessage = {
        id: `fallback-${Date.now()}`,
        role: 'assistant',
        content: "I am ready to help! You can browse our pre-tested bundles, see motor park delivery states, or connect directly with our Alaba market engineers.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        navigationActions: [
          { label: '⚡ Explore Solar Solutions', page: 'solutions' },
          { label: '🚚 Motor Park Delivery Guide', page: 'how-it-works' },
          { label: '💬 Chat on WhatsApp', isWhatsapp: true }
        ],
        quickFollowUps: [
          "Show 1.5kVA Home Bundle",
          "Show 2.5kVA 2-Battery System"
        ]
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (action: NavigationAction) => {
    if (action.isWhatsapp) {
      const whatsappUrl = "https://wa.me/2348123456789?text=" + encodeURIComponent("Hello SolarKit Engineer, I'm reaching out from the AI Assistant on SolarKit.shop to ask about a solar system.");
      window.open(whatsappUrl, '_blank');
      return;
    }

    if (action.bundleId) {
      const foundBundle = SOLAR_BUNDLES.find(b => b.id === action.bundleId);
      if (foundBundle) {
        onOpenBundleDetails(foundBundle);
        return;
      }
    }

    if (action.page) {
      onNavigate(action.page, action.tier);
    }
  };

  const handleResetChat = () => {
    setMessages(initialMessages);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-3 bg-[#1D1D1D] hover:bg-[#262626] text-white border border-[#333333] hover:border-[#FF3B1F] p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl transition-all duration-300 font-mono text-xs hover:scale-105 active:scale-95"
            aria-label="Open AI Assistant"
          >
            {/* Ping Indicator */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B1F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF3B1F]"></span>
            </span>

            <div className="w-8 h-8 rounded-full bg-[#FF3B1F]/20 text-[#FF3B1F] flex items-center justify-center border border-[#FF3B1F]/40 group-hover:bg-[#FF3B1F] group-hover:text-white transition-colors shrink-0">
              <Bot className="w-5 h-5" />
            </div>

            <div className="text-left hidden sm:block">
              <div className="font-bold text-white flex items-center gap-1.5">
                <span>SolarKit AI Agent</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="text-[10px] text-zinc-400">Ask sizing & site navigation</p>
            </div>
          </button>
        </div>
      )}

      {/* Popover Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[85vh] bg-[#161616] border border-[#2A2A2A] rounded-2xl shadow-2xl flex flex-col overflow-hidden font-mono text-xs animate-fadeIn">
          
          {/* Header Bar */}
          <div className="bg-[#1D1D1D] p-4 border-b border-[#2A2A2A] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-[#FF3B1F] text-white flex items-center justify-center shadow-lg shadow-[#FF3B1F]/30">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#1D1D1D] rounded-full" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-sm font-heading tracking-wide">
                    Sola AI Advisor
                  </h3>
                  <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                    ONLINE
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 font-sans">
                  Alaba Market Solar Sizing & Site Navigator
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                title="Restart Conversation"
                className="p-2 text-zinc-400 hover:text-white hover:bg-[#2A2A2A] rounded-lg transition-colors"
                aria-label="Reset chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Minimize AI Assistant"
                className="p-2 text-zinc-400 hover:text-white hover:bg-[#2A2A2A] rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#111111]/80 font-sans">
            
            {/* Quick Starters Callout Banner */}
            {messages.length <= 2 && (
              <div className="bg-[#1C1C1C] border border-[#2A2A2A] p-3 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-[11px] font-mono font-bold uppercase">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Popular Quick Prompts</span>
                </div>
                <div className="flex flex-col gap-1.5 font-mono text-[11px]">
                  <button
                    onClick={() => handleSend("What solar bundle powers a fridge, TV, and fans?")}
                    className="text-left bg-[#242424] hover:bg-[#2D2D2D] text-zinc-300 hover:text-white p-2 rounded-lg border border-zinc-800 transition-colors flex items-center justify-between group"
                  >
                    <span>⚡ What powers a fridge & TV?</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white shrink-0" />
                  </button>

                  <button
                    onClick={() => handleSend("How does Pay-On-Delivery via motor park work?")}
                    className="text-left bg-[#242424] hover:bg-[#2D2D2D] text-zinc-300 hover:text-white p-2 rounded-lg border border-zinc-800 transition-colors flex items-center justify-between group"
                  >
                    <span>🚚 How does Pay-On-Delivery work?</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white shrink-0" />
                  </button>

                  <button
                    onClick={() => handleSend("Difference between Tubular Gel vs Lithium Batteries?")}
                    className="text-left bg-[#242424] hover:bg-[#2D2D2D] text-zinc-300 hover:text-white p-2 rounded-lg border border-zinc-800 transition-colors flex items-center justify-between group"
                  >
                    <span>💡 Tubular Gel vs Lithium Batteries</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white shrink-0" />
                  </button>
                </div>
              </div>
            )}

            {/* Chat Messages List */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div 
                  key={msg.id} 
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
                >
                  <div className={`flex gap-2 max-w-[88%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-[#FF3B1F]/20 text-[#FF3B1F] border border-[#FF3B1F]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div 
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isUser 
                          ? 'bg-[#FF3B1F] text-white rounded-tr-none font-medium shadow-md' 
                          : 'bg-[#1D1D1D] text-zinc-200 border border-[#2D2D2D] rounded-tl-none'
                      }`}
                    >
                      {/* Message Content */}
                      <div className="whitespace-pre-wrap">
                        {msg.content}
                      </div>

                      {/* Interactive Navigation Action Buttons */}
                      {msg.navigationActions && msg.navigationActions.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-[#2A2A2A] space-y-1.5 font-mono">
                          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                            Direct Website Navigation:
                          </p>
                          <div className="flex flex-col gap-1.5">
                            {msg.navigationActions.map((act, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleActionClick(act)}
                                className="w-full text-left bg-[#262626] hover:bg-[#FF3B1F] text-zinc-200 hover:text-white px-3 py-2 rounded-xl text-xs font-bold border border-zinc-700/80 hover:border-[#FF3B1F] transition-all flex items-center justify-between group shadow-sm"
                              >
                                <span className="truncate">{act.label}</span>
                                {act.isWhatsapp ? (
                                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-emerald-400 group-hover:text-white" />
                                ) : (
                                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Follow-up Question Chips */}
                  {!isUser && msg.quickFollowUps && msg.quickFollowUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1 pl-9 max-w-[90%] font-mono text-[11px]">
                      {msg.quickFollowUps.map((prompt, pIdx) => (
                        <button
                          key={pIdx}
                          onClick={() => handleSend(prompt)}
                          className="bg-[#1F1F1F] hover:bg-[#2A2A2A] text-zinc-300 hover:text-white px-2.5 py-1 rounded-lg border border-zinc-800 transition-colors text-left"
                        >
                          💬 "{prompt}"
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[9px] text-zinc-500 font-mono px-2">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Loading / Typing Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs p-2">
                <div className="w-7 h-7 rounded-lg bg-[#FF3B1F]/20 text-[#FF3B1F] flex items-center justify-center animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-[#1D1D1D] px-3 py-2 rounded-xl border border-[#2D2D2D] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-bounce [animation-delay:0.4s]"></span>
                  <span className="text-[11px] text-zinc-400 ml-1">Sola is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-[#1A1A1A] border-t border-[#2A2A2A] shrink-0 font-sans">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Sola (e.g., 'What powers my AC?')..."
                className="flex-1 bg-[#111111] border border-[#2D2D2D] focus:border-[#FF3B1F] text-white text-xs sm:text-sm rounded-xl px-3.5 py-2.5 focus:outline-none placeholder-zinc-500 font-mono"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-[#FF3B1F] hover:bg-[#E03016] disabled:opacity-40 text-white p-2.5 rounded-xl font-bold transition-all shrink-0 active:scale-95 shadow-md shadow-[#FF3B1F]/20"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-zinc-500 font-mono">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>Alaba Verified Specs</span>
              </span>
              <span>Gemini 3.6 Powered</span>
            </div>
          </div>

        </div>
      )}
    </>
  );
};
