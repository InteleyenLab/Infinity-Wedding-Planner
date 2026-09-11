import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  Award, 
  Users, 
  Compass, 
  Palmtree, 
  Target, 
  Eye, 
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

interface AboutInfinityModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'about' | 'mission' | 'vision' | 'team';
  onPlanWedding: () => void;
}

export const AboutInfinityModal: React.FC<AboutInfinityModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'about',
  onPlanWedding
}) => {
  const [activeTab, setActiveTab] = useState<'about' | 'mission' | 'vision' | 'team'>(initialTab);

  React.useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  if (!isOpen) return null;

  const teamMembers = [
    {
      name: 'Carolina Restrepo',
      role: 'Directora Ejecutiva & Master Wedding Planner',
      cert: 'Certificación IADWP & ABC Wedding Planners',
      bio: 'Más de 12 años liderando las bodas de destino más prestigiosas en Cartagena. Especialista en protocolo colonial, alta etiqueta y dirección de grandes producciones.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Andrés Morales',
      role: 'Director de Montaje, Escenografía & Planos 2D',
      cert: 'Arquitectura Efímera & Producción Técnica',
      bio: 'Arquitecto y diseñador espacial. Responsable de convertir claustros y playas en universos sensoriales con iluminación arquitectónica y distribución 2D milimétrica.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Valeria Gómez',
      role: 'Head of Concierge & Experiencia de Invitados',
      cert: 'Hospitality & Luxury Tourism Specialist',
      bio: 'Coordina la logística de traslados, yates privados a islas, hospedajes en hoteles boutique y asistencia VIP 24/7 para todos los invitados del evento.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Chef Santiago Vega',
      role: 'Asesor Gastronómico & Maridaje Nupcial',
      cert: 'Alta Cocina Caribeña & Sommelier',
      bio: 'Cura la propuesta de banquetes gourmet, degustaciones privadas y estaciones en vivo de mariscos y ceviches para deleitar el paladar más exigente.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#F9F5F0] rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-[#E2CAB0] max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200 text-[#1A1A1A]"
      >
        
        {/* Header */}
        <div className="bg-[#1A1A1A] text-[#F9F5F0] p-6 sm:p-8 relative shrink-0 border-b border-[#C5A36A]/30">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A36A] block mb-1">
            Infinity Wedding Planner &bull; Cartagena de Indias
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Acerca de Infinity
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl leading-relaxed">
            Excelencia, pasión y vanguardia tecnológica al servicio de las bodas más memorables de Colombia.
          </p>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-[#C5A36A] text-white shadow-md'
                  : 'bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              Quiénes Somos
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mission')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'mission'
                  ? 'bg-[#C5A36A] text-white shadow-md'
                  : 'bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              Nuestra Misión
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('vision')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'vision'
                  ? 'bg-[#C5A36A] text-white shadow-md'
                  : 'bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              Nuestra Visión
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'team'
                  ? 'bg-[#C5A36A] text-white shadow-md'
                  : 'bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              Equipo de Planners
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {/* TAB 1: Quiénes Somos */}
          {activeTab === 'about' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-[11px] uppercase tracking-widest text-[#A68A5B] font-bold block">
                    Nuestra Historia & Trayectoria
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                    Más de una década creando magia en el Caribe
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                    Infinity Wedding Planner nació con el firme propósito de redefinir el concepto de bodas de destino en Cartagena de Indias. Combinamos la calidez y el encanto patrimonial de la ciudad amurallada con una rigurosa metodología de producción europea y herramientas digitales de última generación.
                  </p>
                  <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                    Hemos acompañado a más de 350 parejas de Colombia, Estados Unidos, Europa y Latinoamérica en la creación de celebraciones que desafían lo convencional.
                  </p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E2CAB0] h-72">
                  <img 
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" 
                    alt="Boda en Cartagena"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#DECBB7]">
                <div className="p-4 rounded-2xl bg-[#E2CAB0] border border-[#C5A36A]/30 text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#F9F5F0] text-[#A68A5B] flex items-center justify-center mx-auto font-bold text-sm">
                    12+
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Años de Experiencia</h4>
                  <p className="text-[11px] text-[#1A1A1A]/70">Curaduría de locaciones y proveedores exclusivos.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#E2CAB0] border border-[#C5A36A]/30 text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#F9F5F0] text-[#A68A5B] flex items-center justify-center mx-auto font-bold text-sm">
                    350+
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Bodas Exitosas</h4>
                  <p className="text-[11px] text-[#1A1A1A]/70">100% de parejas satisfechas y recomendadas.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#E2CAB0] border border-[#C5A36A]/30 text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#F9F5F0] text-[#A68A5B] flex items-center justify-center mx-auto font-bold text-sm">
                    100%
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Tecnología en la Nube</h4>
                  <p className="text-[11px] text-[#1A1A1A]/70">Nuestra app para novios con planos 2D y RSVP.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Misión */}
          {activeTab === 'mission' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-8 rounded-3xl bg-[#E2CAB0] border-2 border-[#C5A36A] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A36A] text-white flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  Nuestra Misión
                </h3>
                <p className="text-sm sm:text-base text-[#1A1A1A]/90 leading-relaxed font-light">
                  "Diseñar, coordinar y materializar bodas y eventos de lujo en Cartagena de Indias que trasciendan en la memoria de las parejas y sus invitados. Nos comprometemos a entregar una experiencia libre de estrés mediante una planificación impecable, transparencia financiera absoluta y una dirección artística de clase mundial."
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E2CAB0] space-y-2">
                  <CheckCircle className="w-5 h-5 text-[#C5A36A]" />
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Cero Estrés para los Novios</h4>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                    Nos encargamos de cada trámite legal, contrato, prueba de menú, cronograma técnico y eventualidad climática.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-[#E2CAB0] space-y-2">
                  <CheckCircle className="w-5 h-5 text-[#C5A36A]" />
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Transparencia Presupuestal</h4>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                    Sin costos ocultos. Negociamos directamente con proveedores en favor de los presupuestos de nuestros clientes.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Visión */}
          {activeTab === 'vision' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-8 rounded-3xl bg-[#1A1A1A] text-[#FAF6F0] border border-[#C5A36A]/50 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A36A] text-white flex items-center justify-center font-bold">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Nuestra Visión
                </h3>
                <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-light">
                  "Consolidarnos para el 2030 como la firma de Wedding Planning & Destination Weddings más influyente, innovadora y admirada de Latinoamérica y el Caribe, siendo el estándar de oro en sostenibilidad, sofisticación escenográfica e integración de software para bodas."
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E2CAB0] space-y-2">
                  <Award className="w-5 h-5 text-[#C5A36A]" />
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Liderazgo Internacional</h4>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                    Atracción de parejas internacionales y posicionamiento de Cartagena como capital nupcial del mundo.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-[#E2CAB0] space-y-2">
                  <Sparkles className="w-5 h-5 text-[#C5A36A]" />
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">Innovación Continua</h4>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                    Evolución constante de nuestras tecnologías propietarias de diseño 2D y atención al cliente.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Equipo de Planners */}
          {activeTab === 'team' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#A68A5B] font-bold block mb-1">
                  Talento Humano Certificado
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  Las mentes y corazones detrás de tu gran día
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teamMembers.map((member, mIdx) => (
                  <div 
                    key={mIdx}
                    className="p-5 rounded-3xl bg-[#E2CAB0] border border-[#C5A36A]/30 flex gap-4 items-start hover:shadow-md transition-all"
                  >
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-[#C5A36A] shrink-0"
                    />
                    <div className="space-y-1 min-w-0">
                      <h4 className="font-serif font-bold text-base text-[#1A1A1A]">
                        {member.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#A68A5B]">
                        {member.role}
                      </p>
                      <p className="text-[10px] text-[#1A1A1A]/60 font-medium">
                        {member.cert}
                      </p>
                      <p className="text-xs text-[#1A1A1A]/80 leading-relaxed pt-1 font-light">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-[#E2CAB0] border-t border-[#C5A36A]/30 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <span className="text-xs text-[#1A1A1A]/80 text-center sm:text-left">
            ¿Quieres agendar una reunión con nuestro equipo de planners?
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#1A1A1A]/20 bg-white/60 text-xs font-bold text-[#1A1A1A] hover:bg-white transition-colors cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onPlanWedding();
              }}
              className="px-6 py-2.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Solicitar Asesoría Gratuita</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
