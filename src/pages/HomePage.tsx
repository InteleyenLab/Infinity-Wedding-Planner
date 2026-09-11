import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  Crown, 
  MessageCircle, 
  Clock, 
  Compass, 
  Star, 
  Users,
  Instagram,
  Bookmark,
  TrendingUp
} from 'lucide-react';
import { ComponentesInfinity } from '../components/ComponentesInfinity';
import { TimelineInmersivo } from '../components/TimelineInmersivo';
import { CertificacionSection } from '../components/CertificacionSection';
import { FaqSection } from '../components/FaqSection';
import { collectionsTiers } from '../data/websiteData';
import { journalArticlesData } from '../data/journalData';
import { SocialShareBlock } from '../components/SocialShareBlock';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
  onOpenLocationModal?: (slug: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const latestTrends = journalArticlesData.slice(0, 3);

  return (
    <div className="bg-[#FCFAF7] text-[#181818]">
      
      {/* 1. HERO SECTION (EDITORIAL DESTINATION WEDDINGS & CARTAGENA LUXURY) */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-[#181818] text-[#FCFAF7] overflow-hidden py-24 border-b border-[#C9B896]/30">
        
        {/* Background Image with High-Fashion Cinematic Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85" 
            alt="Boda de alta costura en Cartagena de Indias"
            className="w-full h-full object-cover opacity-35 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/65 to-transparent"></div>
          <div className="absolute inset-0 bg-radial from-transparent via-[#181818]/40 to-[#181818]/90"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          {/* Sello de Autoridad & Social Proof */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C9B896]/50 text-[#C9B896] text-[11px] font-bold uppercase tracking-[0.25em] shadow-xl">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LUXURY DESTINATION WEDDINGS &bull; CARTAGENA DE INDIAS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.08] text-[#FCFAF7]">
            Infinity no sigue tendencias, <br className="hidden sm:inline" />
            <span className="font-script text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-[#C9B896] font-normal lowercase block sm:inline mt-2 sm:mt-0">
              las dictamina
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-lg text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Curaduría de claustros coloniales del siglo XVII, alta gastronomía de autor, producción escenográfica de gran formato y software de planificación propio para novios cosmopolitas de todo el mundo.
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Hero Principal')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C9B896] hover:bg-[#A89269] text-[#181818] text-xs font-bold uppercase tracking-widest shadow-xl hover:shadow-2xl transition-all cursor-pointer inline-flex items-center justify-center gap-2.5"
            >
              <Sparkles className="w-4 h-4 text-[#181818]" />
              <span>Planear mi Boda Ahora</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-[#FCFAF7] text-xs font-bold uppercase tracking-wider border border-[#C9B896]/40 backdrop-blur-sm transition-all cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-4 h-4 text-[#C9B896]" />
              <span>Explorar Journal 2026</span>
            </button>
          </div>

          {/* Social Proof Link */}
          <div className="pt-2 flex items-center justify-center gap-2 text-xs text-stone-400">
            <Instagram className="w-3.5 h-3.5 text-[#C9B896]" />
            <span>Síguenos en</span>
            <a 
              href="https://www.instagram.com/infinityweddingsplanner/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#FCFAF7] font-semibold hover:text-[#C9B896] underline decoration-[#C9B896]/60 transition-colors"
            >
              @infinityweddingsplanner
            </a>
            <span className="hidden sm:inline">&bull; Más de 380 bodas curadas</span>
          </div>

          {/* Luxury Highlights Ribbon */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C9B896]">380+</div>
              <div className="text-[10.5px] text-stone-400 uppercase tracking-wider mt-0.5">Bodas de Autor</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C9B896]">100%</div>
              <div className="text-[10.5px] text-stone-400 uppercase tracking-wider mt-0.5">Certificada IADWP</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C9B896]">App 2D</div>
              <div className="text-[10.5px] text-stone-400 uppercase tracking-wider mt-0.5">Software Propio</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C9B896]">Claustros VIP</div>
              <div className="text-[10.5px] text-stone-400 uppercase tracking-wider mt-0.5">Acceso Exclusivo</div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. JOURNAL TEASER / TREND FORECAST 2026 (NUEVA SECCIÓN DE ALTA COSTURA) */}
      <section className="py-20 bg-[#FCFAF7] border-b border-[#EFE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EDE4] border border-[#EFE6DA] text-[#8B7E74] text-[10.5px] font-bold tracking-widest uppercase">
                <TrendingUp className="w-3.5 h-3.5 text-[#C9B896]" />
                <span>The Wedding Journal</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181818]">
                Pronóstico de Tendencias <span className="font-script text-4xl sm:text-5xl text-[#C9B896] block sm:inline font-normal">2026 / 2027</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                onNavigate('/journal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer self-start md:self-auto"
            >
              <span>Ver Revista Completa</span>
              <ArrowRight className="w-4 h-4 text-[#C9B896]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestTrends.map((trend) => (
              <div
                key={trend.id}
                onClick={() => {
                  onNavigate('/journal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-[#F4EDE4] rounded-3xl border border-[#EFE6DA] overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={trend.heroImage} 
                    alt={trend.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#181818]/85 text-[#C9B896] text-[10px] font-bold uppercase tracking-wider">
                    {trend.category}
                  </div>
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-[#8B7E74]">
                      {trend.publishDate} &bull; {trend.readTime}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#181818] group-hover:text-[#8B7E74] transition-colors leading-snug">
                      {trend.title}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {trend.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EFE6DA] flex items-center text-xs font-bold text-[#181818] group-hover:text-[#C9B896] gap-1">
                    <span>Leer Reporte Editorial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. COMPONENTES DE EXCELENCIA INFINITY */}
      <div id="componentes">
        <ComponentesInfinity 
          onNavigate={onNavigate} 
          onOpenPlanModal={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Componentes')} 
        />
      </div>

      {/* 4. TIMELINE VERTICAL INMERSIVO */}
      <TimelineInmersivo 
        onOpenPlanModal={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Timeline')} 
      />

      {/* 5. COLECCIONES NUPCIALES - PREVIEW */}
      <section id="colecciones-preview" className="py-24 bg-[#FCFAF7] border-t border-[#EFE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4EDE4] border border-[#EFE6DA] text-[#8B7E74] text-[11px] font-bold tracking-widest uppercase">
              <Crown className="w-3.5 h-3.5 text-[#C9B896]" />
              <span>Propuestas Curadas</span>
            </div>

            <div className="font-script text-3xl sm:text-5xl text-[#C9B896]">
              Colecciones Nupciales
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#181818] tracking-tight">
              Inversión Estratégica & <span className="italic text-[#8B7E74]">Experiencias de Élite</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#8B7E74] font-light leading-relaxed">
              Diseñamos tres dimensiones de servicio pensadas para adaptarse al tamaño de su celebración y al nivel de sofisticación deseado.
            </p>
          </div>

          {/* 3 COLLECTION CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collectionsTiers.map((tier) => (
              <div 
                key={tier.id}
                className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 border ${
                  tier.isPopular 
                    ? 'bg-[#F4EDE4] border-[#C9B896] shadow-2xl scale-102 ring-2 ring-[#C9B896]/40 relative' 
                    : 'bg-white border-[#EFE6DA] hover:border-[#C9B896]/60 shadow-md'
                }`}
              >
                {tier.badge && (
                  <div className="bg-[#181818] text-[#C9B896] text-[10px] uppercase font-bold tracking-widest py-1.5 text-center">
                    {tier.badge}
                  </div>
                )}

                <div className="p-7 space-y-5">
                  <div className="relative h-44 rounded-2xl overflow-hidden border border-black/10">
                    <img 
                      src={tier.heroImage} 
                      alt={tier.name}
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9B896]">
                        {tier.guestRange}
                      </span>
                      <div className="font-serif text-lg font-bold truncate">{tier.name}</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-serif text-2xl font-bold text-[#181818]">
                      {tier.investmentDisplay}
                    </div>
                    <p className="text-xs text-stone-600 font-light mt-1 leading-relaxed">
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Highlights list */}
                  <div className="space-y-2 pt-3 border-t border-[#EFE6DA]">
                    {tier.features.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-stone-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C9B896] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-7 pt-0 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('/colecciones');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      tier.isPopular
                        ? 'bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] shadow-md'
                        : 'bg-[#C9B896] hover:bg-[#A89269] text-[#181818] shadow-xs'
                    }`}
                  >
                    <span>Explorar Colección Completa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenPlanModal(tier.budgetValue, tier.name)}
                    className="w-full py-2 text-[11px] font-bold text-[#8B7E74] hover:text-[#181818] text-center cursor-pointer"
                  >
                    Solicitar Propuesta Privada &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => {
                onNavigate('/colecciones');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#181818] hover:text-[#C9B896] uppercase tracking-widest pb-1 border-b border-[#181818] hover:border-[#C9B896] transition-colors"
            >
              <span>Ver Tabla Comparativa Exhaustiva de Servicios</span>
              <ArrowRight className="w-4 h-4 text-[#C9B896]" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. CERTIFICACIÓN OFICIAL */}
      <CertificacionSection 
        onOpenPlanModal={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Certificacion')} 
      />

      {/* 7. PREGUNTAS FRECUENTES FAQ */}
      <FaqSection 
        onOpenPlanModal={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'FAQ')} 
      />

      {/* 8. SOCIAL INSPIRATION SHARE BLOCK */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SocialShareBlock 
          title="Infinity Wedding Planner &bull; Alta Costura & Tendencias Cartagena"
          category="Bodas de Destino"
          pinterestQuery="bodas cartagena colombia claustros vestidos de novia"
        />
      </div>

      {/* 9. CONVERSEMOS SECTION */}
      <section id="conversemos" className="py-20 bg-[#F4EDE4] border-t border-[#EFE6DA] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-[#C9B896]/40 text-[#181818] text-[11px] font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C9B896]" />
            <span>Atención Privada &bull; Gerencia General</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C9B896]">
            Conversemos sobre su historia
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818] tracking-tight">
            Hagamos realidad su boda soñada en <span className="italic text-[#8B7E74]">Cartagena</span>
          </h2>

          <p className="text-xs sm:text-sm text-stone-700 max-w-xl mx-auto font-light leading-relaxed">
            Estamos listos para escuchar sus deseos y comenzar a diseñar la propuesta personalizada que transformará su gran día en un recuerdo legendario.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Seccion Conversemos')}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] text-xs font-bold uppercase tracking-widest shadow-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#C9B896]" />
              <span>Planear mi Boda Ahora</span>
            </button>

            <a
              href="https://wa.me/573008899122?text=Hola%20Infinity,%20deseo%20agendar%20una%20reuni%C3%B3n%20con%20la%20gerencia%20para%20mi%20boda%20en%20Cartagena"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-white hover:bg-stone-50 text-[#181818] text-xs font-bold uppercase tracking-wider border border-[#C9B896]/40 transition-all inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp VIP Inmediato</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};
