import React, { useState } from 'react';
import { 
  Sparkles, 
  Heart, 
  Camera, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Calendar,
  Layers,
  Palette
} from 'lucide-react';

interface InspiracionPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const InspiracionPage: React.FC<InspiracionPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const [selectedStyle, setSelectedStyle] = useState<string>('all');

  const weddingStyles = [
    {
      id: 'colonial-glam',
      title: 'Colonial Glam & Barroco',
      tag: 'CENTRO HISTÓRICO',
      tagline: 'Arcos de piedra coralina, cientos de velas flotantes y lámparas de cristal de Bohemia.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
      palette: ['#1A1A1A', '#C5A36A', '#E2CAB0', '#FFFFFF'],
      location: 'Sofitel Santa Clara / Casa 1537',
      desc: 'Una atmósfera dramática inspirada en la nobleza colonial con detalles contemporáneos en dorado y terciopelo.'
    },
    {
      id: 'tropical-modern',
      title: 'Tropical Modern & Sunset Lounge',
      tag: 'PLAYA & RESORT',
      tagline: 'Follaje de costillas de Adán, madera teca, linos crudos y un atardecer sobre el mar Caribe.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      palette: ['#2D4A3E', '#C5A36A', '#E2CAB0', '#EAE6DF'],
      location: 'Hotel Las Américas / Islas del Rosario',
      desc: 'Frescura, elegancia orgánica y sofisticación marina para parejas que buscan una celebración frente a las olas.'
    },
    {
      id: 'classic-romance',
      title: 'Classic Romance & White Floral',
      tag: 'GRAN GALA',
      tagline: 'Cascadas de rosas blancas importadas, hortensias, orquídeas phalaenopsis y vajilla de plata.',
      image: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1000&q=80',
      palette: ['#FFFFFF', '#C5A36A', '#DECBB7', '#25201B'],
      location: 'Teatro Heredia / Salón Imperial',
      desc: 'El arquetipo de la elegancia atemporal. Blancos puros, iluminación cálida y música sinfónica en vivo.'
    },
    {
      id: 'bohemian-luxury',
      title: 'Bohemian Luxury & Velas de Época',
      tag: 'MURALLAS & JARDINES',
      tagline: 'Pampas grass, fibras naturales de la Guajira, tapetes persas y fogatas bajo las estrellas.',
      image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80',
      palette: ['#B8860B', '#E2CAB0', '#8B4513', '#F9F5F0'],
      location: 'Baluartes de San Ignacio / Jardines Secretos',
      desc: 'Libre, vanguardista y sumamente chic. Una oda a la artesanía de lujo y la mística nocturna de Cartagena.'
    }
  ];

  const filteredStyles = selectedStyle === 'all' 
    ? weddingStyles 
    : weddingStyles.filter(s => s.id === selectedStyle);

  return (
    <div className="bg-[#F9F5F0] text-[#1A1A1A]">
      
      {/* HERO BANNER */}
      <section className="bg-[#1A1A1A] text-white py-20 relative overflow-hidden border-b border-[#C5A36A]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80" 
            alt="Inspiración nupcial" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A36A]/20 border border-[#C5A36A]/40 text-[#C5A36A] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Storytelling & Dirección de Arte</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C5A36A]">
            Inspiración & Estilos Reales
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mt-1">
            Diseñamos la Atmósfera de su Boda
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Descubran cómo fusionamos la arquitectura patrimonial de Cartagena con las tendencias estéticas más vanguardistas del diseño global.
          </p>
        </div>
      </section>

      {/* STYLES SHOWCASE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {filteredStyles.map((st, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div 
              key={st.id}
              className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-14 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Photo Box */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C5A36A]/30 group">
                  <img 
                    src={st.image} 
                    alt={st.title} 
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-[#1A1A1A]/90 text-[#E2CAB0] text-[10.5px] uppercase font-bold tracking-wider border border-[#C5A36A]/30">
                      {st.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-[#E2CAB0]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate">{st.location}</span>
                    </div>
                    
                    {/* Palette Dots */}
                    <div className="flex items-center gap-1.5">
                      {st.palette.map((color, cIdx) => (
                        <span 
                          key={cIdx} 
                          className="w-4 h-4 rounded-full border border-white/30 shadow-xs" 
                          style={{ backgroundColor: color }}
                          title={`Color ${color}`}
                        ></span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Card */}
              <div className="w-full lg:w-1/2">
                <div className={`p-8 sm:p-10 rounded-3xl border ${
                  isEven ? 'bg-[#E2CAB0] border-[#C5A36A]/50 shadow-lg' : 'bg-white border-[#DECBB7] shadow-md'
                }`}>
                  <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#A68A5B] block mb-1">
                    Estilo Visual & Concepto
                  </span>
                  
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-3">
                    {st.title}
                  </h2>

                  <p className="text-xs sm:text-sm font-medium text-[#1A1A1A] mb-4 italic">
                    "{st.tagline}"
                  </p>

                  <p className="text-xs sm:text-sm text-[#1A1A1A]/85 font-light leading-relaxed mb-6">
                    {st.desc}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenPlanModal('Entre 100 y 180 Millones COP', `Estilo: ${st.title}`)}
                    className="px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#2C241D] text-[#E2CAB0] text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A36A]" />
                    <span>Diseñar mi Boda con este Estilo</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </section>

      {/* BOTTOM BANNER */}
      <section className="py-16 bg-[#1A1A1A] text-white text-center border-t border-[#C5A36A]/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="font-script text-3xl sm:text-5xl text-[#C5A36A]">
            Creemos un Moodboard único para ti
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Tu historia merece una identidad visual irrepetible
          </h2>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Inspiracion Moodboard')}
              className="px-7 py-3.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-wider shadow-lg"
            >
              Solicitar Sesión de Moodboard
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
