import React, { useState } from 'react';
import { 
  Instagram, 
  Bookmark, 
  MessageCircle, 
  Share2, 
  Check, 
  Sparkles, 
  ExternalLink 
} from 'lucide-react';

interface SocialShareBlockProps {
  title?: string;
  category?: string;
  pinterestQuery?: string;
  instagramTag?: string;
}

export const SocialShareBlock: React.FC<SocialShareBlockProps> = ({
  title = 'Inspiración Editorial Infinity',
  category = 'Bodas de Destino en Cartagena',
  pinterestQuery = 'pagina web bodas de lujo cartagena',
  instagramTag = '@infinityweddingsplanner'
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const pinterestUrl = `https://co.pinterest.com/search/pins/?q=${encodeURIComponent(pinterestQuery)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`Mira esta inspiración de boda de alta gama en Cartagena: ${title} - ${window.location.href}`)}`;

  return (
    <div className="my-12 p-8 sm:p-10 rounded-3xl bg-[#F4EDE4] border border-[#EFE6DA] text-center relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#C9B896]/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#C9B896]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-xl mx-auto space-y-4">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-[#C9B896]/40 text-[#8B7E74] text-[10.5px] font-bold uppercase tracking-[0.2em] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C9B896]" />
          <span>Curaduría Editorial &bull; Infinity Weddings</span>
        </div>

        <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818] tracking-tight">
          Inspiración Editorial para tu Boda
        </h4>

        <p className="text-xs sm:text-sm text-[#8B7E74] leading-relaxed">
          Guarda este concepto en tu tablero privado de Pinterest, compártelo con tu pareja o conversemos para diseñarlo a tu medida en Cartagena de Indias.
        </p>

        {/* Buttons */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          
          {/* Pinterest Save Button */}
          <a
            href={pinterestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E60023] hover:bg-[#B8001C] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            <span>Guardar en Pinterest</span>
          </a>

          {/* WhatsApp Share */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181818] hover:bg-[#2A2826] text-[#FCFAF7] text-xs font-semibold border border-[#C9B896]/30 shadow-sm transition-all cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Enviar por WhatsApp</span>
          </a>

          {/* Copy Link Button */}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-stone-50 text-[#181818] text-xs font-semibold border border-[#EFE6DA] shadow-xs transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">¡Enlace Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#C9B896]" />
                <span>Copiar Enlace</span>
              </>
            )}
          </button>

        </div>

        {/* Social tag footer */}
        <div className="pt-2 text-[11px] text-[#8B7E74]">
          <span>Síguenos en Instagram </span>
          <a 
            href="https://www.instagram.com/infinityweddingsplanner/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-bold text-[#181818] hover:text-[#C9B896] underline decoration-[#C9B896]/60 transition-colors"
          >
            {instagramTag}
          </a>
          <span> &bull; #InfinityWeddings</span>
        </div>

      </div>
    </div>
  );
};
