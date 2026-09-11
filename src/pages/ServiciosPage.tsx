import React from 'react';
import { 
  Compass, 
  Smartphone, 
  Layers, 
  Clock, 
  Utensils, 
  Music, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  ChevronRight,
  Crown,
  HeartHandshake,
  Palette,
  CalendarCheck
} from 'lucide-react';
import { componentsList, ComponentItem } from '../data/websiteData';

interface ServiciosPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const ServiciosPage: React.FC<ServiciosPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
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

  const serviceModels = [
    {
      id: 'full-planning',
      title: 'Planificación Integral 360°',
      tagline: 'Full Wedding Planning & Production',
      icon: HeartHandshake,
      badge: 'EXPERIENCIA COMPLETA',
      desc: 'Nuestro servicio más solicitado por parejas internacionales. Nos encargamos de la dirección absoluta desde el día uno: selección de recinto histórico, curaduría de proveedores de élite, control de presupuesto multidivisa, diseño escenográfico y coordinación del día de la boda con equipo completo.',
      deliverables: [
        'Curaduría y reserva de locaciones patrimoniales y hoteles 5 estrellas',
        'Contratación legal, negociación y control de pagos a proveedores',
        'Acceso exclusivo a la App Privada de Novios (Planos 2D, RSVP, Cronograma)',
        'Dirección escenográfica, diseño floral de autor e iluminación sensorial',
        'Coordinación presencial durante todo el fin de semana del evento'
      ],
      idealFor: 'Parejas que residen fuera de Cartagena o buscan delegar con total tranquilidad en manos expertas.'
    },
    {
      id: 'design-styling',
      title: 'Dirección Artística & Puesta en Escena',
      tagline: 'Wedding Design, Floral Styling & Scenography',
      icon: Palette,
      badge: 'DISEÑO & ALTA COSTURA',
      desc: 'Para parejas que ya cuentan con locación o logística base y desean transformar los espacios con una estética editorial inigualable. Diseñamos universos visuales con techos florales suspendidos, pasarelas de cristal, iluminación arquitectónica cálida y mobiliario de autor.',
      deliverables: [
        'Moodboard conceptual y paleta cromática personalizada',
        'Diseño floral botánico de alta selección y estructuras aéreas',
        'Alquiler curado de mobiliario de lujo, menaje y candelabros',
        'Ingeniería de iluminación escenográfica y mapping decorativo',
        'Supervisión directa del montaje y estilismo visual'
      ],
      idealFor: 'Parejas que priorizan el impacto visual, la fotografía de autor y una atmósfera inolvidable.'
    },
    {
      id: 'day-coordination',
      title: 'Coordinación & Logística del Día D',
      tagline: 'Month-Of Coordination & Master Direction',
      icon: CalendarCheck,
      badge: 'PRECISIÓN LOGÍSTICA',
      desc: 'Para novios que han planificado su boda de forma independiente pero requieren que el día del evento sea ejecutado con rigor milimétrico. Tomamos el control 6 semanas antes, auditamos contratos, construimos el minutero maestro y desplegamos nuestro equipo en terreno.',
      deliverables: [
        'Auditoría y contacto con todos los proveedores contratados',
        'Construcción del cronograma minuto a minuto coordinado por radio',
        'Dirección de ensayos previos con novios y cortejo nupcial',
        'Equipo de coordinadores en sitio y Bridal Concierge para la novia',
        'Resolución discreta de contingencias y supervisión de desmontaje'
      ],
      idealFor: 'Parejas que desean disfrutar de su gran día libres de estrés y llamadas de proveedores.'
    }
  ];

  return (
    <div className="bg-[#FCFAF7] text-[#181818]">
      
      {/* HERO BANNER */}
      <section className="bg-[#181818] text-white py-20 relative overflow-hidden border-b border-[#C9B896]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80" 
            alt="Servicios Infinity" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9B896]/20 border border-[#C9B896]/40 text-[#C9B896] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nuestros Servicios & Metodología</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C9B896]">
            experiencia, arte y rigor logístico
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mt-1">
            Servicios Nupciales de Autor
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Combinamos una visión editorial contemporánea con la más alta rigurosidad organizativa. Conoce nuestros modelos de servicio y los 7 componentes metodológicos que garantizan una celebración impecable en Cartagena.
          </p>
        </div>
      </section>

      {/* SECCIÓN 1: MODELOS DE SERVICIO */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B7E74]">
            Propuestas a la Medida
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
            Nuestros 3 Modelos de Servicio
          </h2>
          <p className="text-xs sm:text-sm text-[#8B7E74] font-light">
            Estructuras flexibles diseñadas para adaptarse al nivel de acompañamiento que tu boda de destino requiere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceModels.map((srv) => {
            const SrvIcon = srv.icon;
            return (
              <div 
                key={srv.id}
                className="bg-white rounded-3xl border border-[#EFE6DA] p-8 shadow-sm hover:shadow-xl hover:border-[#C9B896]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#181818] text-[#C9B896] flex items-center justify-center shadow-xs">
                      <SrvIcon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F4EDE4] text-[#8B7E74] text-[10px] font-bold uppercase tracking-wider border border-[#EFE6DA]">
                      {srv.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#181818]">
                      {srv.title}
                    </h3>
                    <div className="text-xs text-[#8B7E74] font-medium mt-0.5">
                      {srv.tagline}
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    {srv.desc}
                  </p>

                  <div className="pt-4 border-t border-[#EFE6DA] space-y-2">
                    <div className="text-[10.5px] uppercase tracking-wider font-bold text-[#8B7E74]">
                      Entregables Principales:
                    </div>
                    <ul className="space-y-1.5">
                      {srv.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-[11.5px] text-[#181818]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C9B896] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F4EDE4]/60 border border-[#EFE6DA] text-[11px] text-[#8B7E74]">
                    <span className="font-bold text-[#181818]">Ideal para:</span> {srv.idealFor}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EFE6DA]">
                  <button
                    type="button"
                    onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', srv.title)}
                    className="w-full py-3 rounded-2xl bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Cotizar este Servicio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECCIÓN 2: LOS 7 COMPONENTES DE EXCELENCIA */}
      <section className="py-20 bg-[#F4EDE4]/50 border-t border-b border-[#EFE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B7E74]">
              Metodología Infinity
            </span>
            <div className="font-script text-3xl sm:text-5xl text-[#C9B896]">
              ingeniería de eventos & arte efímero
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
              Los 7 Componentes de Excelencia
            </h2>
            <p className="text-xs sm:text-sm text-[#8B7E74] font-light">
              Los pilares operativos con los que estructuramos cada producción para alcanzar un nivel impecable en cada dimensión de la boda.
            </p>
          </div>

          <div className="space-y-16">
            {componentsList.map((comp, idx) => {
              const Icon = getIcon(comp.iconName);
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={comp.id}
                  id={comp.id}
                  className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-14 ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* IMAGE */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#C9B896]/30 group">
                      <img 
                        src={comp.image} 
                        alt={comp.title} 
                        className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 rounded-full bg-[#181818]/90 text-[#C9B896] border border-[#C9B896]/40 text-[10.5px] uppercase font-bold tracking-wider">
                          {comp.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                        {comp.stats.map((st, sIdx) => (
                          <div key={sIdx} className="p-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-[#C9B896]/40 text-center">
                            <div className="text-xs sm:text-sm font-bold text-[#C9B896] font-mono">{st.value}</div>
                            <div className="text-[9.5px] text-stone-300 truncate">{st.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="w-full lg:w-1/2">
                    <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#EFE6DA] shadow-md">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#181818] text-[#C9B896] flex items-center justify-center font-bold">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B7E74]">
                            Componente 0{idx + 1} &bull; {comp.tag}
                          </span>
                          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818]">
                            {comp.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm font-medium text-[#8B7E74] mb-3 italic">
                        "{comp.subtitle}"
                      </p>

                      <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed mb-6">
                        {comp.fullDesc}
                      </p>

                      <div className="space-y-2.5 mb-6 pt-4 border-t border-[#EFE6DA]">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#8B7E74]">
                          Entregables & Beneficios Clave
                        </h4>
                        {comp.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#181818]">
                            <CheckCircle2 className="w-4 h-4 text-[#C9B896] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', comp.title)}
                        className="px-5 py-2.5 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#C9B896]" />
                        <span>Consultar este Componente</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* BOTTOM INVITATION BANNER */}
      <section className="py-16 bg-[#181818] text-white text-center border-t border-[#C9B896]/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="font-script text-3xl sm:text-5xl text-[#C9B896]">
            la boda que siempre imaginaron
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Integra estos componentes en tu colección favorita
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 font-light">
            Conoce nuestras colecciones nupciales estructuradas o solicita un presupuesto a la medida.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/colecciones')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#C9B896] hover:bg-[#A89269] text-[#181818] text-xs font-bold uppercase tracking-wider shadow-lg cursor-pointer"
            >
              Ver Colecciones & Inversión
            </button>
            <button
              type="button"
              onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Footer Servicios')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider border border-white/20 cursor-pointer"
            >
              Hablar con un Wedding Planner
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
