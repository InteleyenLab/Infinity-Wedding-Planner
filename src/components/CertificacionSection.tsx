import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Building, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  FileCheck,
  Crown
} from 'lucide-react';

interface CertificacionSectionProps {
  onOpenPlanModal: () => void;
}

export const CertificacionSection: React.FC<CertificacionSectionProps> = ({
  onOpenPlanModal
}) => {
  return (
    <section id="certificacion" className="py-24 bg-[#1A1A1A] text-[#F9F5F0] relative overflow-hidden border-y border-[#C5A36A]/30">
      
      {/* Background glow and subtle vector geometry */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A36A]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A68A5B]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: CERTIFICATION BADGE & SEAL */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            
            <div className="relative p-8 rounded-3xl bg-gradient-to-b from-[#251F19] to-[#161310] border-2 border-[#C5A36A] shadow-2xl max-w-sm w-full">
              
              {/* Glowing Corner Accents */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#C5A36A]"></div>
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-[#C5A36A]"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-[#C5A36A]"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#C5A36A]"></div>

              {/* Central Seal Icon */}
              <div className="w-20 h-20 rounded-full bg-[#C5A36A]/20 border-2 border-[#C5A36A] text-[#C5A36A] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#C5A36A]/20">
                <Award className="w-10 h-10 text-[#C5A36A]" />
              </div>

              <span className="text-[10.5px] uppercase font-bold tracking-[0.3em] text-[#C5A36A] block mb-1">
                SELLO OFICIAL
              </span>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
                Empresa Certificada
              </h3>

              <div className="h-[1px] w-16 bg-[#C5A36A] mx-auto my-3"></div>

              <p className="text-xs text-stone-300 font-light leading-relaxed mb-4">
                Acreditación internacional otorgada por <strong>IADWP</strong> (International Association of Destination Wedding Professionals) y <strong>ABC</strong> Wedding Planners.
              </p>

              <div className="space-y-1 text-[10.5px] font-mono text-[#C9B896] bg-black/40 py-2 px-3 rounded-xl border border-[#C9B896]/30">
                <div>ACREDITACIÓN INTERNACIONAL</div>
                <div>IADWP &bull; ABC WEDDING PLANNERS</div>
              </div>

            </div>

          </div>

          {/* RIGHT: THE COMPETITIVE ADVANTAGE & STORY */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9B896]/20 border border-[#C9B896]/40 text-[#C9B896] text-[11px] font-bold tracking-widest uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Ventaja Competitiva de Élite</span>
            </div>

            <div className="font-script text-3xl sm:text-5xl text-[#C9B896]">
              acceso a recintos exclusivos
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl text-white tracking-tight leading-tight">
              ¿Por qué es indispensable contar con una <span className="italic text-[#C9B896]">Agencia Certificada</span>?
            </h2>

            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              En Cartagena de Indias, los hoteles de cinco estrellas, conventos del siglo XVII y baluartes protegidos por la UNESCO aplican estrictos filtros de seguridad patrimonial. <strong>Los organizadores informales o no certificados tienen el ingreso denegado</strong> en estos escenarios de alta gama.
            </p>

            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Nuestra certificación oficial otorga a las parejas Infinity <strong>acceso preferente, pólizas de responsabilidad civil cubiertas y convenios de exclusividad</strong> con las locaciones más codiciadas de la ciudad.
            </p>

            {/* Benefits List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { title: 'Acceso a Claustros Históricos', desc: 'Permisos garantizados en Sofitel Santa Clara, Casa 1537 y Baluartes.' },
                { title: 'Contratos Legalmente Blindados', desc: 'Respaldo legal colombiano e internacional para parejas foráneas.' },
                { title: 'Pólizas de Responsabilidad Civil', desc: 'Cobertura integral contra contingencias logísticas y climáticas.' },
                { title: 'Convenios Preferenciales', desc: 'Tarifas y condiciones prioritarias en banquetes y producción.' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C9B896]/40 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-bold text-white mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#C9B896] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light pl-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
