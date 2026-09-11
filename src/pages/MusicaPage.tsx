import React from 'react';
import { 
  Music, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  ArrowRight, 
  Flame, 
  Radio,
  Disc
} from 'lucide-react';

interface MusicaPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const MusicaPage: React.FC<MusicaPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const musicActs = [
    {
      title: 'Ceremonia Sacra & Cuerdas Clásicas',
      format: 'Cuarteto de Cuerdas + Soprano',
      desc: 'Acordes emotivos para la entrada de la novia y votos matrimoniales en iglesias coloniales o altares frente al mar.',
      image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
      badge: 'CEREMONIA'
    },
    {
      title: 'Sunset Lounge & Saxo Live',
      format: 'Saxofonista & Percusión Acústica',
      desc: 'Melodías chillout y deep house mientras los invitados disfrutan de su primer cóctel al atardecer caribeño.',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
      badge: 'CÓCTEL'
    },
    {
      title: 'Gran Orquesta de Gala & Vallenato VIP',
      format: 'Orquesta 16 Músicos + Artista Invitado',
      desc: 'El clímax de la fiesta: repertorio bailable de salsa, merengue, pop tropical y vallenato clásico.',
      image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
      badge: 'FIESTA DE GALA'
    },
    {
      title: 'Hora Loca Cartagenera & Tambores',
      format: 'Bailarines de Folclor, Garotas & Máscaras',
      desc: 'Explosión de alegría caribeña con tambores afrocaribeños, comparsas carnavaleras, antifaces de plumas y cotillón neón.',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
      badge: 'HORA LOCA'
    }
  ];

  return (
    <div className="bg-[#F9F5F0] text-[#1A1A1A]">
      
      {/* HERO BANNER */}
      <section className="bg-[#1A1A1A] text-white py-20 relative overflow-hidden border-b border-[#C5A36A]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=80" 
            alt="Música y producción sensorial" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A36A]/20 border border-[#C5A36A]/40 text-[#C5A36A] text-xs font-bold uppercase tracking-widest mb-4">
            <Music className="w-3.5 h-3.5" />
            <span>Curaduría Sonora & Shows en Vivo</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C5A36A]">
            La Banda Sonora de su Amor
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mt-1">
            Producción Musical & Iluminación Sensorial
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Diseñamos la curva emocional sonora de cada momento: desde la solemnidad del altar hasta la euforia inolvidable de la pista de baile.
          </p>
        </div>
      </section>

      {/* ACTS GRID */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {musicActs.map((act, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl overflow-hidden border border-[#DECBB7] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="h-60 overflow-hidden relative">
                  <img src={act.image} alt={act.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-[#1A1A1A]/90 text-[#E2CAB0] text-[10px] uppercase font-bold tracking-wider border border-[#C5A36A]/40">
                      {act.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] text-[#C5A36A] font-semibold block">{act.format}</span>
                    <h3 className="font-serif text-xl font-bold">{act.title}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenPlanModal('Entre 100 y 180 Millones COP', `Música: ${act.title}`)}
                  className="w-full py-3 rounded-xl bg-[#E2CAB0] hover:bg-[#D6BEA4] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#A68A5B]" />
                  <span>Incluir en mi Propuesta</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNICAL RIDER SECTION */}
      <section className="py-16 bg-[#1A1A1A] text-white border-t border-[#C5A36A]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <Volume2 className="w-8 h-8 text-[#C5A36A] mx-auto mb-2" />
            <h3 className="font-serif text-base font-bold text-white">Sonido Line Array D&B</h3>
            <p className="text-xs text-stone-400 font-light">Acústica de alta fidelidad calibrada para espacios abiertos y claustros históricos.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <Radio className="w-8 h-8 text-[#C5A36A] mx-auto mb-2" />
            <h3 className="font-serif text-base font-bold text-white">Iluminación Robótica DMX</h3>
            <p className="text-xs text-stone-400 font-light">Cabezas móviles, bañadores LED y efectos de mapping sincronizados con el ritmo.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <Flame className="w-8 h-8 text-[#C5A36A] mx-auto mb-2" />
            <h3 className="font-serif text-base font-bold text-white">Efectos Especiales Seguros</h3>
            <p className="text-xs text-stone-400 font-light">Chispas frías pirotécnicas para el primer baile, niebla baja CO2 y ventiscas de confeti.</p>
          </div>
        </div>
      </section>

    </div>
  );
};
