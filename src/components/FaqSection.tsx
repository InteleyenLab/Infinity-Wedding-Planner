import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Sparkles, 
  MessageCircle 
} from 'lucide-react';
import { faqList, FAQItem } from '../data/websiteData';

interface FaqSectionProps {
  onOpenPlanModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onOpenPlanModal
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-[#F9F5F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2CAB0] border border-[#C5A36A]/40 text-[#1A1A1A] text-[11px] font-bold tracking-widest uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#C5A36A]" />
            <span>Resolución de Dudas</span>
          </div>

          <div className="font-script text-3xl sm:text-5xl text-[#C5A36A] mb-1">
            Preguntas Frecuentes
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
            Todo lo que Necesitas Saber para tu <span className="italic text-[#A68A5B]">Boda en Cartagena</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-[#6B5E51] font-light leading-relaxed">
            Claridad absoluta sobre presupuestos, certificaciones, logística a distancia y tiempos de reserva.
          </p>
        </div>

        {/* ACCORDION LIST */}
        <div className="space-y-3">
          {faqList.map((item, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-200 border overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#C5A36A] shadow-md ring-1 ring-[#C5A36A]/20'
                    : 'bg-white/80 border-[#DECBB7] hover:border-[#C5A36A]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-[#1A1A1A]">
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'bg-[#1A1A1A] text-[#C5A36A] rotate-180' : 'bg-[#E2CAB0] text-[#1A1A1A]'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#1A1A1A]/85 leading-relaxed font-light border-t border-[#DECBB7]/50 animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 p-6 rounded-3xl bg-[#E2CAB0] border border-[#C5A36A]/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm text-center sm:text-left">
          <div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A]">
              ¿Tienes una pregunta específica sobre tu fecha o presupuesto?
            </h3>
            <p className="text-xs text-[#1A1A1A]/80 font-light mt-0.5">
              Nuestra gerencia responde personalmente a tus inquietudes en menos de 24 horas.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenPlanModal}
            className="px-5 py-2.5 rounded-full bg-[#1A1A1A] hover:bg-[#2C241D] text-[#E2CAB0] text-xs font-bold uppercase tracking-wider shrink-0 shadow-md cursor-pointer transition-colors"
          >
            Preguntar a la Gerencia
          </button>
        </div>

      </div>
    </section>
  );
};
