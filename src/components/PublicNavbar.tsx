import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Compass, 
  MapPin, 
  Utensils, 
  Music, 
  Layers, 
  Crown, 
  Lock, 
  Heart,
  Calendar,
  Phone,
  ArrowRight,
  BookOpen,
  Bookmark
} from 'lucide-react';
import { InfinityLogo } from './InfinityLogo';

export interface PublicNavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
  onOpenLogin: () => void;
  onEnterPlanner: () => void;
  isLoggedIn: boolean;
  userName?: string | null;
}

export const PublicNavbar: React.FC<PublicNavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenPlanModal,
  onOpenLogin,
  onEnterPlanner,
  isLoggedIn,
  userName
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inspiracionDropdownOpen, setInspiracionDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setInspiracionDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setInspiracionDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isInspiracionActive = [
    '/inspiracion', 
    '/locaciones', 
    '/gastronomia', 
    '/musica', 
    '/puesta-en-escena'
  ].some(p => currentPath === p || currentPath.startsWith('/locaciones/'));

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#181818]/95 backdrop-blur-md shadow-xl border-b border-[#C9B896]/30 py-3' 
          : 'bg-[#181818] border-b border-[#C9B896]/20 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* 1. LOGO EDITORIAL INFINITY */}
        <button 
          type="button"
          onClick={() => handleLinkClick('/')}
          className="group text-left focus:outline-hidden cursor-pointer"
          title="Ir a Inicio - Infinity Wedding Planner"
        >
          <InfinityLogo size="sm" variant="gold" orientation="horizontal" />
        </button>

        {/* 2. TOP BAR NAVEGACIÓN PRINCIPAL EDITORIAL LIMPIA */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          
          {/* INICIO */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentPath === '/' 
                ? 'text-[#C9B896] bg-[#C9B896]/15 font-bold shadow-xs' 
                : 'text-[#FCFAF7]/90 hover:text-[#C9B896] hover:bg-white/5'
            }`}
          >
            Inicio
          </button>

          {/* SERVICIOS */}
          <button
            type="button"
            onClick={() => handleLinkClick('/servicios')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentPath === '/servicios' 
                ? 'text-[#C9B896] bg-[#C9B896]/15 font-bold shadow-xs' 
                : 'text-[#FCFAF7]/90 hover:text-[#C9B896] hover:bg-white/5'
            }`}
          >
            Servicios
          </button>

          {/* COLECCIONES */}
          <button
            type="button"
            onClick={() => handleLinkClick('/colecciones')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentPath === '/colecciones' 
                ? 'text-[#C9B896] bg-[#C9B896]/15 font-bold shadow-xs' 
                : 'text-[#FCFAF7]/90 hover:text-[#C9B896] hover:bg-white/5'
            }`}
          >
            Colecciones
          </button>

          {/* JOURNAL */}
          <button
            type="button"
            onClick={() => handleLinkClick('/journal')}
            className={`relative px-3.5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentPath === '/journal' 
                ? 'text-[#C9B896] bg-[#C9B896]/15 font-bold shadow-xs' 
                : 'text-[#FCFAF7]/90 hover:text-[#C9B896] hover:bg-white/5'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>Journal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
            </span>
          </button>

          {/* INSPIRACIÓN DROPDOWN: [Locaciones, Gastronomía, Música, Puesta en Escena, Galería] */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setInspiracionDropdownOpen(!inspiracionDropdownOpen)}
              className={`flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                isInspiracionActive
                  ? 'text-[#C9B896] bg-[#C9B896]/15 font-bold shadow-xs' 
                  : 'text-[#FCFAF7]/90 hover:text-[#C9B896] hover:bg-white/5'
              }`}
            >
              <span>Inspiración</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${inspiracionDropdownOpen ? 'rotate-180 text-[#C9B896]' : ''}`} />
            </button>

            {inspiracionDropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-[#181818] border border-[#C9B896]/30 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                
                <button
                  type="button"
                  onClick={() => handleLinkClick('/locaciones')}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#C9B896]/10 text-left transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#C9B896]/10 border border-[#C9B896]/30 text-[#C9B896] flex items-center justify-center shrink-0 group-hover:bg-[#C9B896] group-hover:text-[#181818] transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FCFAF7] group-hover:text-[#C9B896]">Locaciones & Claustros</div>
                    <div className="text-[10.5px] text-stone-400">Recintos coloniales & playas privadas</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/gastronomia')}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#C9B896]/10 text-left transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#C9B896]/10 border border-[#C9B896]/30 text-[#C9B896] flex items-center justify-center shrink-0 group-hover:bg-[#C9B896] group-hover:text-[#181818] transition-colors">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FCFAF7] group-hover:text-[#C9B896]">Gastronomía de Autor</div>
                    <div className="text-[10.5px] text-stone-400">Menús sensoriales & maridaje</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/musica')}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#C9B896]/10 text-left transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#C9B896]/10 border border-[#C9B896]/30 text-[#C9B896] flex items-center justify-center shrink-0 group-hover:bg-[#C9B896] group-hover:text-[#181818] transition-colors">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FCFAF7] group-hover:text-[#C9B896]">Música & Entretenimiento</div>
                    <div className="text-[10.5px] text-stone-400">Orquestas, shows & Hora Loca</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/puesta-en-escena')}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#C9B896]/10 text-left transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#C9B896]/10 border border-[#C9B896]/30 text-[#C9B896] flex items-center justify-center shrink-0 group-hover:bg-[#C9B896] group-hover:text-[#181818] transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FCFAF7] group-hover:text-[#C9B896]">Puesta en Escena</div>
                    <div className="text-[10.5px] text-stone-400">Arquitectura de luz, velas & botánica</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/inspiracion')}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#C9B896]/10 text-left transition-colors cursor-pointer group border-t border-white/10 mt-1"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-stone-300 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#C9B896]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FCFAF7]">Galería General de Bodas</div>
                    <div className="text-[10.5px] text-stone-400">Conceptos reales producidos</div>
                  </div>
                </button>

              </div>
            )}
          </div>

        </nav>

        {/* 3. RIGHT ACCESS ACTION (ELEGANT & MINIMALIST) */}
        <div className="flex items-center gap-3">
          
          {isLoggedIn ? (
            <button
              type="button"
              onClick={onEnterPlanner}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-[#C9B896] text-xs font-medium border border-[#C9B896]/40 transition-all cursor-pointer"
              title="Abrir Software de Planificación"
            >
              <Crown className="w-3.5 h-3.5 text-[#C9B896]" />
              <span className="max-w-[130px] truncate">{userName || 'Mi Boda'}</span>
              <ArrowRight className="w-3 h-3 text-[#C9B896]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-stone-300 hover:text-[#FCFAF7] text-xs font-medium border border-white/20 hover:border-[#C9B896] transition-all cursor-pointer bg-transparent"
              title="Acceso Privado"
            >
              <Lock className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Ingresar</span>
            </button>
          )}

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Abrir Menú Móvil"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

      </div>

      {/* MOBILE MENU ACCORDION */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#181818] border-b border-[#C9B896]/30 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              currentPath === '/' ? 'bg-[#C9B896]/15 text-[#C9B896]' : 'text-stone-300 hover:bg-white/5'
            }`}
          >
            Inicio
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/servicios')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              currentPath === '/servicios' ? 'bg-[#C9B896]/15 text-[#C9B896]' : 'text-stone-300 hover:bg-white/5'
            }`}
          >
            Servicios
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/colecciones')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              currentPath === '/colecciones' ? 'bg-[#C9B896]/15 text-[#C9B896]' : 'text-stone-300 hover:bg-white/5'
            }`}
          >
            Colecciones
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/journal')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer flex items-center justify-between ${
              currentPath === '/journal' ? 'bg-[#C9B896]/15 text-[#C9B896]' : 'text-stone-300 hover:bg-white/5'
            }`}
          >
            <span>Journal</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896]"></span>
          </button>

          {/* Submenú Inspiración */}
          <div className="pt-2 border-t border-white/10">
            <div className="px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest text-[#8B7E74]">
              Inspiración & Experiencias
            </div>
            
            <button
              type="button"
              onClick={() => handleLinkClick('/locaciones')}
              className="w-full text-left px-4 py-2 rounded-xl text-xs text-stone-300 hover:bg-white/5 flex items-center gap-2"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Locaciones en Cartagena</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/gastronomia')}
              className="w-full text-left px-4 py-2 rounded-xl text-xs text-stone-300 hover:bg-white/5 flex items-center gap-2"
            >
              <Utensils className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Alta Gastronomía de Autor</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/musica')}
              className="w-full text-left px-4 py-2 rounded-xl text-xs text-stone-300 hover:bg-white/5 flex items-center gap-2"
            >
              <Music className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Música & Entretenimiento</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/puesta-en-escena')}
              className="w-full text-left px-4 py-2 rounded-xl text-xs text-stone-300 hover:bg-white/5 flex items-center gap-2"
            >
              <Layers className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Puesta en Escena & Botánica</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/inspiracion')}
              className="w-full text-left px-4 py-2 rounded-xl text-xs text-stone-300 hover:bg-white/5 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Galería de Bodas Reales</span>
            </button>
          </div>

          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlanModal('Desde 60 Millones COP en adelante', 'Mobile Menu');
              }}
              className="w-full py-3 rounded-full bg-[#C9B896] hover:bg-[#A89269] text-[#181818] text-xs font-bold uppercase tracking-wider shadow-md text-center cursor-pointer"
            >
              Planear mi Boda Ahora
            </button>
          </div>

        </div>
      )}

    </header>
  );
};
