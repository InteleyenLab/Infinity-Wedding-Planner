import React, { useState } from 'react';
import { 
  Crown, 
  Sparkles, 
  Check, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Users, 
  ShieldCheck, 
  MapPin, 
  Smartphone, 
  Music, 
  Utensils, 
  Layers 
} from 'lucide-react';
import { collectionsTiers, CollectionTier } from '../data/websiteData';

interface ColeccionesPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const ColeccionesPage: React.FC<ColeccionesPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const [selectedTier, setSelectedTier] = useState<string>('atelier-signature');

  // Matrix Comparison Features
  const comparisonMatrix = [
    {
      category: 'Dirección & Planificación',
      features: [
        { name: 'Wedding Planner Senior Dedicado', esencia: true, atelier: true, grandeur: true },
        { name: 'App Móvil & Portal Web de Bodas Exclusivo', esencia: true, atelier: true, grandeur: true },
        { name: 'Control Presupuestal Multidivisa en Vivo', esencia: true, atelier: true, grandeur: true },
        { name: 'Plano 2D Interactivo & Asignación de Mesas', esencia: true, atelier: true, grandeur: true },
        { name: 'RSVP de Invitados con Código QR & Dietas', esencia: true, atelier: true, grandeur: true },
        { name: 'Bridal Concierge VIP exclusiva para la novia', esencia: false, atelier: true, grandeur: true },
        { name: 'Asesoría y Trámites Legales / Religiosos', esencia: true, atelier: true, grandeur: true },
        { name: 'Concierge VIP para todos los invitados (vuelos/hoteles)', esencia: false, atelier: false, grandeur: true },
      ]
    },
    {
      category: 'Locación & Escenografía',
      features: [
        { name: 'Scouting y Negociación de Locación Emblemática', esencia: true, atelier: true, grandeur: true },
        { name: 'Diseño Floral Botánico & Velas Aromáticas', esencia: 'Estándar Boutique', atelier: 'Gran Formato Aéreo', grandeur: 'Monumental Alta Costura' },
        { name: 'Techos Suspendidos de Orquídeas & Candelabros', esencia: false, atelier: true, grandeur: true },
        { name: 'Pasarelas de Cristal / Muelles Flotantes', esencia: false, atelier: 'Opcional', grandeur: true },
        { name: 'Mobiliario de Autor & Sillas Chanel', esencia: 'Selección Clásica', atelier: 'Colección Privada', grandeur: 'Piezas a la Medida' },
      ]
    },
    {
      category: 'Experiencia & Gastronomía',
      features: [
        { name: 'Degustación de Menú para Novios', esencia: '2 Personas', atelier: '4 Personas', grandeur: '6 Personas + Sommelier' },
        { name: 'Banquete de Alta Gastronomía', esencia: '3 Tiempos', atelier: '4 Tiempos', grandeur: '5 Tiempos Chef Autor' },
        { name: 'Mixología de Autor & Barra Libre Prémium', esencia: '5 Horas', atelier: '8 Horas', grandeur: 'Ilimitada 3 Días' },
        { name: 'Sunset Boat Party en Yate (Islas del Rosario)', esencia: false, atelier: true, grandeur: true },
        { name: 'Pool Brunch VIP Post-Boda', esencia: false, atelier: false, grandeur: true },
      ]
    },
    {
      category: 'Producción Musical & Operativo Día D',
      features: [
        { name: 'Música en Vivo para Ceremonia', esencia: 'Dúo / Solista', atelier: 'Cuarteto Clásico', grandeur: 'Ensamble de Cuerdas' },
        { name: 'Orquesta en Vivo para Recepción', esencia: false, atelier: 'Orquesta Completa', grandeur: 'Artistas Internacionales' },
        { name: 'Show de Hora Loca Folclórica Cartagenera', esencia: true, atelier: true, grandeur: 'Show Monumental' },
        { name: 'Equipo de Coordinación en Sitio (Día D)', esencia: '4 Coordinadores (12h)', atelier: '8 Coordinadores (16h)', grandeur: '12+ Coordinadores (Multi-Día)' },
        { name: 'Pirotecnia & Mapping sobre Murallas', esencia: false, atelier: 'Opcional', grandeur: true },
      ]
    }
  ];

  return (
    <div className="bg-[#FCFAF7] text-[#181818]">
      
      {/* HERO BANNER */}
      <section className="bg-[#181818] text-white py-20 relative overflow-hidden border-b border-[#C9B896]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1600&q=80" 
            alt="Colecciones nupciales" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9B896]/20 border border-[#C9B896]/40 text-[#C9B896] text-xs font-bold uppercase tracking-widest mb-4">
            <Crown className="w-3.5 h-3.5" />
            <span>Propuestas Exclusivas &bull; Presupuesto Transparente</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C9B896]">
            colecciones de autor
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mt-1">
            Diseñadas para Cada Dimensión de Amor
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Desde bodas íntimas en casonas coloniales hasta grandes celebraciones de tres días en islas privadas. Conoce el detalle y solicita tu propuesta privada.
          </p>
        </div>
      </section>

      {/* 3 TIERS CARDS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {collectionsTiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl overflow-hidden flex flex-col justify-between border transition-all duration-300 ${
                tier.isPopular
                  ? 'bg-[#F4EDE4] border-[#C9B896] shadow-2xl scale-102 ring-1 ring-[#C9B896]/60 relative'
                  : 'bg-white border-[#EFE6DA] shadow-lg hover:border-[#C9B896]/60'
              }`}
            >
              {tier.badge && (
                <div className="bg-[#181818] text-[#C9B896] text-center text-[10.5px] uppercase font-bold tracking-widest py-2.5">
                  {tier.badge}
                </div>
              )}

              <div className="p-8 space-y-6">
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-inner">
                  <img 
                    src={tier.heroImage} 
                    alt={tier.name}
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9B896] block">
                      {tier.guestRange}
                    </span>
                    <h3 className="font-serif text-xl font-bold">{tier.name}</h3>
                  </div>
                </div>

                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-[#8B7E74]">
                    Inversión Estimada
                  </span>
                  <div className="font-serif text-3xl font-bold text-[#181818] mt-0.5">
                    {tier.investmentDisplay}
                  </div>
                  <p className="text-xs text-[#8B7E74] font-light mt-2 leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-[#EFE6DA] text-xs text-[#181818]">
                  <strong className="block font-bold text-[#8B7E74] mb-1">Ideal para:</strong>
                  {tier.idealFor}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#EFE6DA]">
                  <span className="text-[11px] uppercase font-bold tracking-wider text-[#8B7E74] block">
                    Servicios Destacados
                  </span>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-[#181818]">
                      <CheckCircle2 className="w-4 h-4 text-[#C9B896] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenPlanModal(tier.budgetValue, tier.name)}
                  className={`w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg ${
                    tier.isPopular
                      ? 'bg-[#181818] hover:bg-[#2C241D] text-[#C9B896]'
                      : 'bg-[#C9B896] hover:bg-[#A89269] text-[#181818]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Solicitar Propuesta Privada</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPREHENSIVE LUXURY COMPARISON TABLE */}
      <section className="py-20 bg-white border-y border-[#EFE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="font-script text-3xl sm:text-5xl text-[#C9B896] mb-1">
              transparencia y detalle
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
              Tabla Comparativa de Colecciones
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#8B7E74] font-light">
              Compara detalladamente los entregables, capacidades y coberturas de cada colección.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b-2 border-[#181818]">
                  <th className="py-4 px-4 font-serif text-sm font-bold text-[#181818] w-2/5">
                    Servicio / Entregable
                  </th>
                  <th className="py-4 px-4 font-serif text-sm font-bold text-[#181818] text-center w-1/5">
                    Esencia
                    <span className="block text-[10px] font-normal text-stone-500 font-sans">Desde $60M COP</span>
                  </th>
                  <th className="py-4 px-4 font-serif text-sm font-bold text-[#8B7E74] text-center w-1/5 bg-[#F4EDE4]/60 rounded-t-xl">
                    Atelier Signature
                    <span className="block text-[10px] font-normal text-stone-600 font-sans">$100M - $180M COP</span>
                  </th>
                  <th className="py-4 px-4 font-serif text-sm font-bold text-[#181818] text-center w-1/5">
                    Grandeur Privé
                    <span className="block text-[10px] font-normal text-stone-500 font-sans">Desde $200M COP</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonMatrix.map((cat, cIdx) => (
                  <React.Fragment key={cIdx}>
                    <tr className="bg-[#FAF7F2]">
                      <td colSpan={4} className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#8B7E74] border-y border-[#EFE6DA]">
                        {cat.category}
                      </td>
                    </tr>
                    {cat.features.map((item, fIdx) => (
                      <tr key={fIdx} className="border-b border-[#EFE6DA]/80 hover:bg-[#FAF7F2]/50 transition-colors">
                        <td className="py-3.5 px-4 text-xs font-medium text-[#181818]">
                          {item.name}
                        </td>
                        
                        {/* Esencia */}
                        <td className="py-3.5 px-4 text-xs text-center">
                          {typeof item.esencia === 'boolean' ? (
                            item.esencia ? (
                              <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                            ) : (
                              <X className="w-4 h-4 text-stone-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-[11px] text-stone-600 font-medium">{item.esencia}</span>
                          )}
                        </td>

                        {/* Atelier Signature */}
                        <td className="py-3.5 px-4 text-xs text-center bg-[#F4EDE4]/40 font-semibold text-[#181818]">
                          {typeof item.atelier === 'boolean' ? (
                            item.atelier ? (
                              <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                            ) : (
                              <X className="w-4 h-4 text-stone-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-[11px] text-[#8B7E74] font-bold">{item.atelier}</span>
                          )}
                        </td>

                        {/* Grandeur Privé */}
                        <td className="py-3.5 px-4 text-xs text-center">
                          {typeof item.grandeur === 'boolean' ? (
                            item.grandeur ? (
                              <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                            ) : (
                              <X className="w-4 h-4 text-stone-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-[11px] text-[#181818] font-bold">{item.grandeur}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* CTA BOTTOM BANNER */}
      <section className="py-20 bg-[#F4EDE4] border-t border-[#EFE6DA] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="font-script text-4xl sm:text-5xl text-[#C9B896]">
            propuestas a la medida
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818]">
            Agendemos una llamada privada de descubrimiento
          </h2>
          <p className="text-xs sm:text-sm text-[#8B7E74] font-light max-w-xl mx-auto">
            Analizamos su número de invitados, fechas deseadas y estilo para estructurar un presupuesto transparente sin compromisos.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => onOpenPlanModal('Entre 100 y 180 Millones COP', 'Colecciones CTA Final')}
              className="px-8 py-4 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold uppercase tracking-widest shadow-xl transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Solicitar Propuesta Privada</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
