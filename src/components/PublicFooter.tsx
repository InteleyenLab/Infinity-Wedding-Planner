import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  ExternalLink,
  MessageCircle,
  Instagram,
  Bookmark
} from 'lucide-react';
import { InfinityLogo } from './InfinityLogo';

export interface PublicFooterProps {
  onNavigate: (path: string) => void;
  onOpenAboutModal: (tab: 'about' | 'mission' | 'vision' | 'team') => void;
  onOpenPlanModal: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({
  onNavigate,
  onOpenAboutModal,
  onOpenPlanModal
}) => {
  const handleLink = (path: string) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181818] text-stone-400 py-16 border-t border-[#C9B896]/30 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SECTION: LOGO + SOCIAL PROOF + INTEGRATED CONTACT + COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* BLOQUE UNIFICADO IZQUIERDA: LOGO + INFORMACIÓN DE CONTACTO + REDES (TAREA 3 & 7) */}
          <div className="md:col-span-5 space-y-4">
            
            {/* 1. Logo Oficial Infinity */}
            <button 
              type="button"
              onClick={() => handleLink('/')}
              className="text-left focus:outline-hidden cursor-pointer"
              title="Ir a Inicio"
            >
              <InfinityLogo size="sm" variant="gold" orientation="horizontal" />
            </button>

            {/* 2. Brand Manifesto Short */}
            <div className="space-y-3 text-stone-300 text-[11.5px] leading-relaxed pt-1">
              <p className="text-stone-400 font-light max-w-md">
                Infinity dicta la tendencia de bodas en el Caribe Colombiano. Curaduría de claustros históricos, alta gastronomía sensorial y dirección de arte editorial de alta costura.
              </p>
              
              {/* TAREA 3: REDES SOCIALES MINIMALISTAS EN DORADO FINO */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-[10.5px] uppercase tracking-widest text-[#8B7E74] font-semibold">
                  Editorial:
                </span>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/infinityweddingsplanner/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#C9B896] hover:text-[#181818] text-[#C9B896] border border-[#C9B896]/30 flex items-center justify-center transition-all cursor-pointer"
                  title="Instagram @infinityweddingsplanner"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                {/* Pinterest */}
                <a
                  href="https://co.pinterest.com/search/pins/?q=pagina%20web%20bodas%20cartagena"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#C9B896] hover:text-[#181818] text-[#C9B896] border border-[#C9B896]/30 flex items-center justify-center transition-all cursor-pointer"
                  title="Pinterest Inspiration Boards"
                >
                  <Bookmark className="w-4 h-4" />
                </a>

                {/* TikTok */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#C9B896] hover:text-[#181818] text-[#C9B896] border border-[#C9B896]/30 flex items-center justify-center text-[10px] font-mono font-bold transition-all cursor-pointer"
                  title="TikTok @infinitywedding"
                >
                  TT
                </a>

                {/* WhatsApp VIP */}
                <a
                  href="https://wa.me/573008899122?text=Hola%20Infinity,%20deseo%20asesor%C3%ADa%20para%20mi%20boda%20en%20Cartagena"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-white text-emerald-400 border border-emerald-500/30 flex items-center justify-center transition-all cursor-pointer"
                  title="WhatsApp Concierge"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>

              {/* Bloque integrado de contacto físico */}
              <div className="p-3.5 rounded-2xl bg-white/5 border border-[#C9B896]/25 space-y-2 text-[11px] text-stone-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9B896] shrink-0 mt-0.5" />
                  <span>Edificio Infinitum &bull; Bocagrande, Cartagena de Indias, Colombia</span>
                </div>
                
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#C9B896] shrink-0" />
                  <a 
                    href="https://wa.me/573008899122?text=Hola%20Infinity,%20deseo%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20boda%20en%20Cartagena"
                    target="_blank" 
                    rel="noreferrer"
                    className="hover:text-[#F4EDE4] transition-colors font-medium text-stone-200"
                  >
                    +57 (300) 889-9122 &bull; Atención WhatsApp VIP
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9B896] shrink-0" />
                  <a 
                    href="mailto:gerencia@infinityweddingcartagena.com" 
                    className="hover:text-[#F4EDE4] transition-colors"
                  >
                    gerencia@infinityweddingcartagena.com
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* COLUMNA 2: NAVEGACIÓN PRINCIPAL */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-serif text-sm font-bold text-[#C9B896] tracking-wider uppercase">
              Páginas Web
            </h3>
            <ul className="space-y-2 text-[11.5px]">
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/servicios')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/colecciones')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Colecciones Nupciales
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/journal')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer flex items-center gap-1.5 text-[#C9B896] font-semibold"
                >
                  <span>Journal de Tendencias</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={onOpenPlanModal}
                  className="text-[#C9B896] hover:underline font-semibold text-left cursor-pointer flex items-center gap-1 pt-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Cotizar Boda</span>
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: INSPIRACIÓN & EXPERIENCIAS */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-sm font-bold text-[#C9B896] tracking-wider uppercase">
              Inspiración & Lujo
            </h3>
            <ul className="space-y-2 text-[11.5px]">
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/locaciones')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
                  <span>Locaciones en Cartagena</span>
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/gastronomia')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
                  <span>Alta Gastronomía de Autor</span>
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/musica')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
                  <span>Música, Shows & Hora Loca</span>
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/puesta-en-escena')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
                  <span>Puesta en Escena & Flores</span>
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => handleLink('/inspiracion')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer flex items-center gap-1.5 text-stone-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-500"></span>
                  <span>Galería de Bodas Reales</span>
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: ACERCA DE INFINITY */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-serif text-sm font-bold text-[#C9B896] tracking-wider uppercase">
              Institucional
            </h3>
            <ul className="space-y-2 text-[11.5px]">
              <li>
                <button 
                  type="button" 
                  onClick={() => onOpenAboutModal('about')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Quiénes Somos
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => onOpenAboutModal('mission')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Nuestra Misión
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => onOpenAboutModal('vision')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Nuestra Visión
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => onOpenAboutModal('team')}
                  className="hover:text-[#F4EDE4] transition-colors text-left cursor-pointer"
                >
                  Equipo Directivo
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT & CERTIFICATIONS */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} INFINITY Wedding Planner & Luxury Events S.A.S. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-stone-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Certificación IADWP &bull; ABC Wedding Planners &bull; Estándar Internacional</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
