import React, { useState } from 'react';
import { 
  Compass, 
  Smartphone, 
  Layers, 
  Clock, 
  Utensils, 
  Music, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { componentsList, ComponentItem } from '../data/websiteData';

interface ComponentesInfinityProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: () => void;
}

export const ComponentesInfinity: React.FC<ComponentesInfinityProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const [selectedCompId, setSelectedCompId] = useState<string>(componentsList[0].id);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return Compass;
      case 'Smartphone': return Smartphone;
      case 'Layers': return Layers;
      case 'Clock': return Clock;
      case 'Utensils': return Utensils;
      case 'Music': return Music;
      case 'Sparkles': return Sparkles;
      default: return Sparkles;
    }
  };

  const activeComponent = componentsList.find(c => c.id === selectedCompId) || componentsList[0];
  const ActiveIcon = getIcon(activeComponent.iconName);

  return (
    <section id="componentes" className="py-24 bg-[#141210] text-[#F9F5F0] relative overflow-hidden">
      
      {/* Subtle luxury background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A36A]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#A68A5B]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A36A]/15 border border-[#C5A36A]/30 text-[#C5A36A] text-[11px] font-bold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ingeniería & Arte Nupcial</span>
          </div>

          <div className="font-script text-3xl sm:text-5xl text-[#C5A36A] mb-1">
            Los 7 Componentes de Excelencia
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Tecnología de Vanguardia & <span className="italic text-[#C5A36A]">Lujo Hospitalario</span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
            No ofrecemos paquetes genéricos. Diseñamos un ecosistema integral donde cada componente técnico, gastronómico, arquitectónico y escénico se sincroniza para crear una boda irrepetible.
          </p>
        </div>

        {/* INTERACTIVE SHOWCASE GRID */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: 7 INTERACTIVE COMPONENT TABS (Glassmorphism & Gold accents) */}
          <div className="lg:col-span-5 space-y-2.5">
            {componentsList.map((item, idx) => {
              const Icon = getIcon(item.iconName);
              const isActive = selectedCompId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCompId(item.id)}
                  className={`w-full p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer flex items-center justify-between border ${
                    isActive
                      ? 'bg-white/10 backdrop-blur-md border-[#C5A36A] shadow-xl translate-x-2'
                      : 'bg-white/5 backdrop-blur-xs border-white/10 hover:bg-white/8 hover:border-[#C5A36A]/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      isActive 
                        ? 'bg-[#C5A36A] text-[#1A1A1A] shadow-md shadow-[#C5A36A]/30' 
                        : 'bg-white/10 text-[#C5A36A]'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#C5A36A] font-bold">0{idx + 1}</span>
                        <h3 className={`text-xs sm:text-sm font-bold truncate ${isActive ? 'text-white' : 'text-stone-300'}`}>
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-stone-400 truncate mt-0.5 font-light">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isActive ? 'text-[#C5A36A] translate-x-1' : 'text-stone-500'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* RIGHT: RICH DYNAMIC PREVIEW CARD */}
          <div className="lg:col-span-7 bg-[#1C1814]/90 rounded-3xl border border-[#C5A36A]/40 shadow-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 relative overflow-hidden">
            
            {/* Header of Active Component */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#C5A36A]/20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A36A]/20 border border-[#C5A36A] text-[#C5A36A] flex items-center justify-center">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A36A] block">
                    {activeComponent.tag}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {activeComponent.title}
                  </h3>
                </div>
              </div>

              <span className="self-start sm:self-auto text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-full bg-[#C5A36A]/15 text-[#C5A36A] border border-[#C5A36A]/40">
                {activeComponent.badge}
              </span>
            </div>

            {/* Visual Photo Preview with Glassmorphism Overlay */}
            <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-white/10 group">
              <img 
                src={activeComponent.image} 
                alt={activeComponent.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/40 to-transparent"></div>
              
              {/* Quick stats badges on image */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                {activeComponent.stats.map((st, sIdx) => (
                  <div key={sIdx} className="p-2.5 rounded-xl bg-[#1A1A1A]/85 backdrop-blur-md border border-[#C5A36A]/30 text-center">
                    <div className="font-bold text-xs sm:text-sm text-[#C5A36A] font-mono">{st.value}</div>
                    <div className="text-[9.5px] text-stone-300 truncate">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description & Features */}
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
              {activeComponent.fullDesc}
            </p>

            <div className="space-y-2.5">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#C5A36A]">
                Alcance & Capacidades Incluidas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeComponent.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2 text-xs text-stone-300 bg-white/5 p-3 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A36A] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions: View Full Page or Plan Wedding */}
            <div className="pt-4 border-t border-[#C5A36A]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/servicios')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-[#C5A36A]/50 transition-all cursor-pointer group"
              >
                <span>Explorar Todos los Componentes a Fondo</span>
                <ArrowRight className="w-4 h-4 text-[#C5A36A] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenPlanModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-100" />
                <span>Cotizar Boda</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
