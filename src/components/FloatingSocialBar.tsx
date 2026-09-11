import React, { useState } from 'react';
import { 
  Instagram, 
  MessageCircle, 
  Share2, 
  ExternalLink,
  Sparkles,
  Bookmark
} from 'lucide-react';

export const FloatingSocialBar: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <aside 
      aria-label="Canales Editoriales y Redes Sociales Infinity"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4 select-none"
    >
      {/* Top fine gold indicator */}
      <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#C9B896]/60"></div>

      <div className="flex flex-col items-center gap-3 p-2 rounded-full bg-[#181818]/90 backdrop-blur-md border border-[#C9B896]/30 shadow-2xl">
        
        {/* Instagram */}
        <a
          href="https://www.instagram.com/infinityweddingsplanner/"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-8 h-8 rounded-full flex items-center justify-center text-stone-300 hover:text-[#C9B896] hover:bg-white/10 transition-all cursor-pointer"
          title="Instagram @infinityweddingsplanner"
        >
          <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span className="absolute right-10 px-2.5 py-1 rounded-md bg-[#181818] border border-[#C9B896]/40 text-[#FCFAF7] text-[10px] font-sans whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
            Instagram @infinityweddingsplanner
          </span>
        </a>

        {/* Pinterest */}
        <a
          href="https://co.pinterest.com/search/pins/?q=pagina%20web%20bodas%20cartagena"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-8 h-8 rounded-full flex items-center justify-center text-stone-300 hover:text-[#C9B896] hover:bg-white/10 transition-all cursor-pointer"
          title="Inspiración en Pinterest Infinity"
        >
          <Bookmark className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span className="absolute right-10 px-2.5 py-1 rounded-md bg-[#181818] border border-[#C9B896]/40 text-[#FCFAF7] text-[10px] font-sans whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
            Tableros de Inspiración Pinterest
          </span>
        </a>

        {/* TikTok / Video Editorial */}
        <a
          href="https://tiktok.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-8 h-8 rounded-full flex items-center justify-center text-stone-300 hover:text-[#C9B896] hover:bg-white/10 transition-all cursor-pointer"
          title="TikTok Editorial @infinitywedding"
        >
          <span className="text-[11px] font-mono font-bold transition-transform group-hover:scale-110">TT</span>
          <span className="absolute right-10 px-2.5 py-1 rounded-md bg-[#181818] border border-[#C9B896]/40 text-[#FCFAF7] text-[10px] font-sans whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
            TikTok Trends
          </span>
        </a>

        {/* WhatsApp VIP Concierge */}
        <a
          href="https://wa.me/573008899122?text=Hola%20Infinity,%20estoy%20viendo%20el%20Journal%20Editorial%20y%20deseo%20asesor%C3%ADa%20para%20mi%20boda%20en%20Cartagena"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-8 h-8 rounded-full flex items-center justify-center text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/40 transition-all cursor-pointer"
          title="WhatsApp Concierge VIP"
        >
          <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span className="absolute right-10 px-2.5 py-1 rounded-md bg-[#181818] border border-emerald-500/40 text-emerald-300 text-[10px] font-sans whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
            WhatsApp Concierge Directo
          </span>
        </a>

        {/* Quick share button */}
        <button
          type="button"
          onClick={handleCopyLink}
          className="group relative w-8 h-8 rounded-full flex items-center justify-center text-stone-400 hover:text-[#C9B896] hover:bg-white/10 transition-all cursor-pointer"
          title="Copiar enlace"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="absolute right-10 px-2.5 py-1 rounded-md bg-[#181818] border border-[#C9B896]/40 text-[#FCFAF7] text-[10px] font-sans whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
            {copied ? '¡Enlace copiado!' : 'Copiar URL Editorial'}
          </span>
        </button>

      </div>

      {/* Label vertical text */}
      <div className="flex items-center gap-2 [writing-mode:vertical-lr] text-[9px] uppercase tracking-[0.3em] text-[#8B7E74] font-medium pt-1">
        <span>Cartagena &bull; Infinity</span>
      </div>

      {/* Bottom fine gold indicator */}
      <div className="w-px h-10 bg-gradient-to-t from-transparent to-[#C9B896]/60"></div>
    </aside>
  );
};
