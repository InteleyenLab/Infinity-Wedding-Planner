import React from 'react';
import { 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Crown, 
  ArrowRight, 
  Sun, 
  Heart,
  Palette
} from 'lucide-react';

interface PuestaEnEscenaPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const PuestaEnEscenaPage: React.FC<PuestaEnEscenaPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const stagingPillars = [
    {
      title: 'Techos Suspendidos de Flores & Follaje',
      desc: 'Estructuras aéreas con orquídeas blancas, rosas de exportación, amarantos y guirnaldas de eucalipto que crean una bóveda botánica sobre la pista de baile.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
      badge: 'ARTE BOTÁNICO AÉREO'
    },
    {
      title: 'Candelabros de Cristal de Bohemia & Velas Cálidas',
      desc: 'Más de 500 puntos de luz cálida: candelabros suspendidos, velas cilíndricas en fanales de vidrio y caminos de fuego que realzan los arcos coloniales.',
      image: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=900&q=80',
      badge: 'ATMÓSFERA SENSORIAL'
    },
    {
      title: 'Pasarelas de Cristal sobre Albercas Coloniales',
      desc: 'Ingeniería efímera que permite a la novia caminar literalmente sobre el agua hacia el altar en conventos y piscinas de resorts frente al mar.',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
      badge: 'ARQUITECTURA EFÍMERA'
    },
    {
      title: 'Mobiliario de Autor & Colección Privada',
      desc: 'Sillas Chanel doradas, mesas imperiales espejadas, salas lounge de terciopelo verde esmeralda y barras de bar en madera tallada con iluminación interna.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
      badge: 'COLECCIÓN PRIVADA'
    }
  ];

  return (
    <div className="bg-[#F9F5F0] text-[#1A1A1A]">
      
      {/* HERO BANNER */}
      <section className="bg-[#1A1A1A] text-white py-20 relative overflow-hidden border-b border-[#C5A36A]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80" 
            alt="Puesta en escena nupcial" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A36A]/20 border border-[#C5A36A]/40 text-[#C5A36A] text-xs font-bold uppercase tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Dirección de Arte & Escenografía Efímera</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C5A36A]">
            Puesta en Escena & Magia
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mt-1">
            Transformamos Espacios en Obras de Arte
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Cada rincón es concebido con rigor arquitectónico y sensibilidad artística. Creamos atmósferas que despiertan emociones profundas y dejan huellas imborrables.
          </p>
        </div>
      </section>

      {/* PILLARS SHOWCASE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {stagingPillars.map((p, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div 
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-14 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Image Box */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C5A36A]/30 group">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#1A1A1A]/90 text-[#E2CAB0] text-[10.5px] uppercase font-bold tracking-wider border border-[#C5A36A]/40">
                      {p.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Text Card (Alternating #E2CAB0 and white) */}
              <div className="w-full lg:w-1/2">
                <div className={`p-8 sm:p-10 rounded-3xl border ${
                  isEven ? 'bg-[#E2CAB0] border-[#C5A36A]/50 shadow-lg' : 'bg-white border-[#DECBB7] shadow-md'
                }`}>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A68A5B] block mb-1">
                    Elemento Escenográfico 0{idx + 1}
                  </span>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-3">
                    {p.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#1A1A1A]/85 font-light leading-relaxed mb-6">
                    {p.desc}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenPlanModal('Entre 100 y 180 Millones COP', `Escenografía: ${p.title}`)}
                    className="px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#2C241D] text-[#E2CAB0] text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A36A]" />
                    <span>Diseñar este Elemento para mi Boda</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </section>

      {/* CTA BOTTOM */}
      <section className="py-16 bg-[#1A1A1A] text-white text-center border-t border-[#C5A36A]/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="font-script text-3xl sm:text-5xl text-[#C5A36A]">
            La escenografía de tus sueños
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            ¿Listos para visualizar su espacio transformado?
          </h2>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenPlanModal('Entre 100 y 180 Millones COP', 'Puesta en Escena Final')}
              className="px-7 py-3.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-wider shadow-lg"
            >
              Solicitar Propuesta Escenográfica
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
