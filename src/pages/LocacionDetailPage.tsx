import React, { useState } from 'react';
import { 
  MapPin, 
  Users, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar, 
  Share2, 
  Maximize2,
  Building,
  Info,
  Clock,
  Compass,
  ExternalLink
} from 'lucide-react';
import { locationsData } from '../data/websiteData';

interface LocacionDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const LocacionDetailPage: React.FC<LocacionDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenPlanModal
}) => {
  const location = locationsData.find(loc => loc.slug === slug) || locationsData[0];
  const [selectedPhoto, setSelectedPhoto] = useState<string>(location.mainImage);

  // Google Maps embed URL using coordinates
  const mapEmbedUrl = `https://maps.google.com/maps?q=${location.mapCoordinates.lat},${location.mapCoordinates.lng}&hl=es&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${location.mapCoordinates.lat},${location.mapCoordinates.lng}`;

  return (
    <div className="bg-[#F9F5F0] text-[#1A1A1A] min-h-screen">
      
      {/* TOP BREADCRUMB & BACK BUTTON */}
      <div className="bg-[#1A1A1A] text-white py-3 border-b border-[#C5A36A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => onNavigate('/locaciones')}
            className="inline-flex items-center gap-2 text-stone-300 hover:text-[#C5A36A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Catálogo de Locaciones</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-stone-400 text-[11px]">
            <span>Cartagena</span>
            <span>&bull;</span>
            <span className="text-[#C5A36A] font-semibold">{location.name}</span>
          </div>
        </div>
      </div>

      {/* HERO GALLERY & TITLE */}
      <section className="bg-[#141210] text-white py-12 border-b border-[#C5A36A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A36A]/20 border border-[#C5A36A]/40 text-[#C5A36A] text-[11px] font-bold tracking-widest uppercase mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>{location.area}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {location.name}
              </h1>
              <p className="text-xs sm:text-sm text-stone-300 font-light mt-2 max-w-2xl">
                {location.tag} &bull; {location.address}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', `Locación: ${location.name}`)}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-widest shadow-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Cotizar Boda en este Recinto</span>
            </button>
          </div>

          {/* PHOTO SHOWCASE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            
            {/* Main Featured Photo */}
            <div className="lg:col-span-8 h-80 sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-[#C5A36A]/30 relative">
              <img 
                src={selectedPhoto} 
                alt={location.name} 
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-[#E2CAB0] text-[11px] uppercase font-bold tracking-wider border border-white/20">
                  Capacidad: {location.capacity}
                </span>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3.5">
              {[location.mainImage, ...location.gallery].slice(0, 3).map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedPhoto(img)}
                  className={`h-24 sm:h-34 lg:h-[135px] rounded-2xl overflow-hidden cursor-pointer border-2 transition-all relative ${
                    selectedPhoto === img ? 'border-[#C5A36A] ring-2 ring-[#C5A36A]/50 scale-98' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* DETAILED CONTENT & GOOGLE MAPS SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: DESCRIPTIVE & TECHNICAL SPECIFICATIONS */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Story & Description */}
            <div className="bg-white p-8 rounded-3xl border border-[#DECBB7] shadow-sm space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                Historia & Descripción del Recinto
              </h2>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-light">
                {location.longDescription}
              </p>
              {location.historyNote && (
                <div className="p-4 rounded-2xl bg-[#E2CAB0]/40 border border-[#C5A36A]/40 text-xs italic text-[#1A1A1A]">
                  "{location.historyNote}"
                </div>
              )}
            </div>

            {/* Available Spaces */}
            <div className="bg-[#E2CAB0] p-8 rounded-3xl border border-[#C5A36A]/50 shadow-md space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-[#A68A5B]">
                <Building className="w-4 h-4 text-[#C5A36A]" />
                <span>Espacios Disponibles para Eventos</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                Áreas Interiores & Al Aire Libre
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {location.spaces.map((sp, idx) => (
                  <div key={idx} className="bg-white/80 p-3.5 rounded-2xl border border-black/5 flex items-start gap-2.5 text-xs text-[#1A1A1A]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A36A] shrink-0 mt-0.5" />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Included Services by Infinity */}
            <div className="bg-white p-8 rounded-3xl border border-[#DECBB7] shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-[#A68A5B]">
                <ShieldCheck className="w-4 h-4 text-[#C5A36A]" />
                <span>Ventajas de la Alianza Oficial Infinity</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                Beneficios Incluidos al Contratar con Nosotros
              </h3>
              <div className="space-y-2.5">
                {location.includedServices.map((srv, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: INTERACTIVE GOOGLE MAPS & DIRECT QUOTE CARD */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* GOOGLE MAPS INTERACTIVE CARD (TAREA 1: Mapa Google Maps) */}
            <div className="bg-white rounded-3xl border border-[#DECBB7] shadow-lg overflow-hidden">
              <div className="p-5 bg-[#1A1A1A] text-white flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <MapPin className="w-4 h-4 text-[#C5A36A]" />
                  <span>Ubicación Georreferenciada</span>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-[#E2CAB0] hover:underline flex items-center gap-1"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Responsive Google Maps iFrame */}
              <div className="w-full h-72 relative bg-stone-100">
                <iframe
                  title={`Mapa de ${location.name}`}
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              <div className="p-4 bg-[#F9F5F0] text-xs text-stone-600 space-y-1">
                <div className="font-bold text-[#1A1A1A]">{location.name}</div>
                <div className="text-[11.5px] font-light">{location.address}</div>
                <div className="text-[10px] font-mono text-stone-400">
                  Lat: {location.mapCoordinates.lat} | Lng: {location.mapCoordinates.lng}
                </div>
              </div>
            </div>

            {/* FAST RESERVATION PROMPT */}
            <div className="bg-[#E2CAB0] p-7 rounded-3xl border border-[#C5A36A] shadow-md space-y-4">
              <div className="font-script text-3xl text-[#A68A5B]">
                Reserva tu fecha
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                ¿Deseas verificar disponibilidad en {location.name}?
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 font-light leading-relaxed">
                Nuestra gerencia contactará de inmediato con la administración del recinto para asegurar su fecha preferida con condiciones exclusivas.
              </p>
              
              <button
                type="button"
                onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', `Consulta Directa: ${location.name}`)}
                className="w-full py-3.5 rounded-2xl bg-[#1A1A1A] hover:bg-[#2C241D] text-[#E2CAB0] text-xs font-bold uppercase tracking-wider shadow-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#C5A36A]" />
                <span>Solicitar Disponibilidad de Fecha</span>
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
