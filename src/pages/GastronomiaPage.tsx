import React from 'react';
import { 
  Utensils, 
  Wine, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Flame, 
  Heart,
  Award
} from 'lucide-react';
import { gastronomyPageData } from '../data/websiteData';
import { SocialShareBlock } from '../components/SocialShareBlock';

interface GastronomiaPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const GastronomiaPage: React.FC<GastronomiaPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  return (
    <div className="bg-[#FCFAF7] text-[#181818]">
      
      {/* HERO BANNER */}
      <section className="bg-[#181818] text-[#FCFAF7] py-20 relative overflow-hidden border-b border-[#C9B896]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80" 
            alt="Alta gastronomía caribeña" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9B896]/20 border border-[#C9B896]/40 text-[#C9B896] text-xs font-bold uppercase tracking-widest">
            <Utensils className="w-3.5 h-3.5" />
            <span>Curaduría de Alta Cocina & Sommelier &bull; Infinity Gastronomy</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C9B896]">
            Experiencia Gastronómica
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FCFAF7] mt-1">
            Banquetes de Autor en Cartagena
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Una fusión sublime entre los ingredientes autóctonos del Caribe colombiano y las técnicas de vanguardia de la alta cocina internacional.
          </p>
        </div>
      </section>

      {/* DISHES SHOWCASE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Entradas */}
        <div className="space-y-8">
          <div className="border-b border-[#EFE6DA] pb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C9B896]" />
              <span>Entradas Sensoriales</span>
            </h2>
            <span className="text-xs text-[#8B7E74] uppercase tracking-wider font-semibold">Mar & Huerto Caribeño</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gastronomyPageData.entradas.map((e, idx) => (
              <div key={idx} className="bg-[#F4EDE4] rounded-3xl p-6 border border-[#EFE6DA] space-y-4 hover:shadow-lg transition-all">
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <img src={e.image} alt={e.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#181818]">{e.name}</h3>
                  <p className="text-xs text-stone-600 font-light mt-1 leading-relaxed">{e.desc}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#EFE6DA] text-[11px] text-[#8B7E74] font-medium">
                    <Wine className="w-3 h-3 text-[#C9B896]" />
                    <span>{e.pair}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fuertes */}
        <div className="space-y-8">
          <div className="border-b border-[#EFE6DA] pb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818] flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#C9B896]" />
              <span>Platos Fuertes de Alta Cocina</span>
            </h2>
            <span className="text-xs text-[#8B7E74] uppercase tracking-wider font-semibold">Cocciones Lentas & Texturas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gastronomyPageData.fuertes.map((f, idx) => (
              <div key={idx} className="bg-[#F4EDE4] rounded-3xl p-6 border border-[#EFE6DA] space-y-4 hover:shadow-lg transition-all">
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <img src={f.image} alt={f.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#181818]">{f.name}</h3>
                  <p className="text-xs text-stone-600 font-light mt-1 leading-relaxed">{f.desc}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#EFE6DA] text-[11px] text-[#8B7E74] font-medium">
                    <Wine className="w-3 h-3 text-[#C9B896]" />
                    <span>{f.pair}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Postres y Mixología */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Postres */}
          <div className="bg-[#F4EDE4] p-8 rounded-3xl border border-[#EFE6DA] space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#181818] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#C9B896]" />
              <span>Pastelería & Mesas Dulces</span>
            </h3>
            
            <div className="space-y-4">
              {gastronomyPageData.postres.map((p, idx) => (
                <div key={idx} className="flex gap-4 p-3.5 rounded-2xl bg-white/70 border border-[#EFE6DA]">
                  <img src={p.image} alt={p.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#181818]">{p.name}</h4>
                    <p className="text-xs text-stone-600 font-light mt-1">{p.desc}</p>
                    <span className="text-[10.5px] text-[#8B7E74] font-medium block mt-1">Maridaje: {p.pair}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mixología */}
          <div className="bg-[#181818] text-white p-8 rounded-3xl border border-[#C9B896]/40 shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-[#C9B896]">
                <Flame className="w-4 h-4" />
                <span>Barra Libre & Mixología VIP</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#FCFAF7]">
                Coctelería de Autor con Ron Dictador
              </h3>
              <p className="text-xs text-stone-300 font-light leading-relaxed">
                Nuestras barras libres prémium cuentan con bartenders expertos y mixología diseñada a partir de frutas nativas, botánicos selectos y licores importados.
              </p>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9B896]" />
                  <span>Degustación previa de cócteles para novios</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9B896]" />
                  <span>Barras iluminadas con cristalería de lujo</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9B896]" />
                  <span>Menús especiales para no alcohólicos</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenPlanModal('Entre 100 y 180 Millones COP', 'Gastronomia')}
              className="w-full py-3.5 rounded-full bg-[#C9B896] hover:bg-[#A89269] text-[#181818] text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
            >
              Solicitar Menú de Degustación
            </button>
          </div>

        </div>

        {/* Social Share Block */}
        <SocialShareBlock 
          title="Alta Gastronomía de Autor & Banquetes en Cartagena &bull; Infinity"
          category="Gastronomía & Coctelería"
          pinterestQuery="menu banquete bodas de lujo cartagena colombia maridaje"
        />

      </section>

    </div>
  );
};
