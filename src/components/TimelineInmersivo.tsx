import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  ArrowRight, 
  ChevronRight, 
  Layers, 
  ShieldCheck, 
  Compass, 
  Heart 
} from 'lucide-react';
import { timelineStepsData, TimelineStepItem } from '../data/websiteData';

interface TimelineInmersivoProps {
  onOpenPlanModal: () => void;
}

export const TimelineInmersivo: React.FC<TimelineInmersivoProps> = ({
  onOpenPlanModal
}) => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  return (
    <section id="timeline" className="py-24 bg-[#F9F5F0] relative overflow-hidden">
      
      {/* Decorative subtle ambient circles */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-[#E2CAB0]/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-[#C5A36A]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2CAB0] border border-[#C5A36A]/40 text-[#1A1A1A] text-[11px] font-bold tracking-widest uppercase mb-3">
            <Clock className="w-3.5 h-3.5 text-[#C5A36A]" />
            <span>Metodología Inmersiva</span>
          </div>

          <div className="font-script text-3xl sm:text-5xl text-[#C5A36A] mb-1">
            El camino hacia el altar
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
            El Proceso de Planificación <span className="italic text-[#A68A5B]">Infinity</span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-[#6B5E51] font-light leading-relaxed">
            Una travesía estructurada en 7 fases estratégicas. Cada hito combina rigor logístico, tecnología propia y dirección artística para que vivan los preparativos con absoluta serenidad.
          </p>
        </div>

        {/* VERTICAL TIMELINE WITH CENTRAL GOLDEN SPINE */}
        <div className="mt-16 relative">
          
          {/* Central Vertical Golden Line (Visible on Desktop) */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#C5A36A] via-[#E2CAB0] to-[#C5A36A]"></div>

          <div className="space-y-12 lg:space-y-16">
            {timelineStepsData.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const isSelected = activeStepIdx === idx;

              return (
                <div 
                  key={step.number}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* CENTRAL STEP NUMBER / BADGE (DESKTOP) */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`w-14 h-14 rounded-full flex flex-col items-center justify-center transition-all duration-300 cursor-pointer shadow-lg border-2 ${
                        isSelected
                          ? 'bg-[#1A1A1A] border-[#C5A36A] text-[#C5A36A] scale-110 ring-4 ring-[#C5A36A]/20'
                          : 'bg-[#F9F5F0] border-[#E2CAB0] text-[#1A1A1A] hover:border-[#C5A36A]'
                      }`}
                    >
                      <span className="font-script text-2xl leading-none">{step.number}</span>
                    </button>
                  </div>

                  {/* STEP CONTENT CARD (LEFT OR RIGHT) */}
                  <div className={`w-full lg:w-1/2 ${isEven ? 'lg:pr-14' : 'lg:pl-14'}`}>
                    <div 
                      onClick={() => setActiveStepIdx(idx)}
                      className={`rounded-3xl p-6 sm:p-7 transition-all duration-300 border cursor-pointer ${
                        isSelected
                          ? 'bg-[#E2CAB0] border-[#C5A36A] shadow-xl ring-1 ring-[#C5A36A]/30'
                          : 'bg-white border-[#DECBB7] hover:border-[#C5A36A]/60 shadow-xs hover:shadow-md'
                      }`}
                    >
                      {/* Mobile Step Badge */}
                      <div className="flex lg:hidden items-center justify-between pb-3 border-b border-[#C5A36A]/20 mb-4">
                        <span className="font-script text-3xl text-[#C5A36A] font-bold">Paso {step.number}</span>
                        <span className="text-[10.5px] uppercase font-bold px-2.5 py-1 rounded-full bg-[#1A1A1A] text-[#E2CAB0]">
                          {step.duration}
                        </span>
                      </div>

                      {/* Header */}
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#A68A5B]">
                          {step.phase} &bull; {step.duration}
                        </span>
                        <span className="hidden lg:inline-block text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-[#1A1A1A] text-[#E2CAB0] font-bold">
                          Hito {step.number}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A] mb-2">
                        {step.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#1A1A1A]/85 leading-relaxed font-light mb-4">
                        {step.desc}
                      </p>

                      {/* Detailed Bullet Points */}
                      <div className="space-y-2 pt-3 border-t border-[#C5A36A]/20">
                        {step.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-xs text-[#1A1A1A]/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A36A] shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>

                      {/* Deliverable Box */}
                      <div className="mt-4 p-3 rounded-2xl bg-white/70 border border-[#C5A36A]/30 flex items-center justify-between text-[11px]">
                        <div>
                          <span className="font-bold text-[#1A1A1A] block">Entregable Oficial:</span>
                          <span className="text-[#A68A5B] font-medium">{step.deliverable}</span>
                        </div>
                        <Sparkles className="w-4 h-4 text-[#C5A36A] shrink-0" />
                      </div>

                    </div>
                  </div>

                  {/* EMPTY OPPOSITE COLUMN (For Desktop balance) */}
                  <div className="hidden lg:block w-1/2">
                    <div className={`p-6 text-center ${isEven ? 'text-left pl-8' : 'text-right pr-8'}`}>
                      <div className="font-script text-4xl text-[#C5A36A]/60">
                        {step.phase}
                      </div>
                      <p className="text-xs italic text-[#6B5E51] mt-1 max-w-xs inline-block">
                        "{step.highlight}"
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* CTA at end of timeline */}
        <div className="mt-16 text-center bg-[#E2CAB0] rounded-3xl p-8 border border-[#C5A36A]/40 max-w-2xl mx-auto shadow-md">
          <div className="font-script text-3xl text-[#C5A36A] mb-1">
            Comencemos hoy mismo
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-2">
            ¿Listos para iniciar el Paso 01?
          </h3>
          <p className="text-xs text-[#1A1A1A]/80 mb-5 font-light">
            Agenden su primera sesión de descubrimiento con nuestra gerencia de bodas en Cartagena.
          </p>
          <button
            type="button"
            onClick={onOpenPlanModal}
            className="px-6 py-3.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-widest shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>Agendar Sesión de Descubrimiento</span>
          </button>
        </div>

      </div>
    </section>
  );
};
