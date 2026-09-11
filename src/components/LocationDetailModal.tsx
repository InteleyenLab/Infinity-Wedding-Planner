import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Users, 
  CheckCircle, 
  Sparkles, 
  Palmtree, 
  ShieldCheck, 
  Music, 
  Camera, 
  Wine, 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  ArrowRight,
  Clock,
  Layers
} from 'lucide-react';

export interface LocationItem {
  id: string;
  name: string;
  tag: string;
  area: string;
  capacity: string;
  maxGuests: number;
  description: string;
  longDescription: string;
  mainImage: string;
  gallery: string[];
  spaces: string[];
  includedServices: string[];
  highlights: string[];
  historyNote: string;
}

interface LocationDetailModalProps {
  location: LocationItem | null;
  isOpen: boolean;
  onClose: () => void;
  onPlanWedding: (locationName: string) => void;
}

export const LocationDetailModal: React.FC<LocationDetailModalProps> = ({
  location,
  isOpen,
  onClose,
  onPlanWedding
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!isOpen || !location) return null;

  const images = [location.mainImage, ...(location.gallery || [])];

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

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
        
        {/* Modal Sticky Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#E2CAB0] border-b border-[#C5A36A]/30 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] bg-[#F9F5F0] border border-[#C5A36A]/40 px-2.5 py-1 rounded-md">
              {location.area}
            </span>
            <span className="text-xs text-[#1A1A1A]/40">&bull;</span>
            <span className="text-xs font-semibold text-[#1A1A1A] flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#A68A5B]" />
              {location.capacity}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Main Title & Hero Media */}
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A36A] font-bold block mb-1">
              {location.tag}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
              {location.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/80 mt-2 font-light leading-relaxed max-w-2xl">
              {location.description}
            </p>
          </div>

          {/* Interactive Photo Gallery Carousel */}
          <div className="space-y-3">
            <div className="relative h-64 sm:h-96 w-full rounded-3xl overflow-hidden shadow-md bg-stone-900 group">
              <img 
                src={images[activeImageIndex]} 
                alt={location.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Badge Counter */}
              <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold">
                Foto {activeImageIndex + 1} de {images.length}
              </div>
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 transition-all cursor-pointer ${
                    activeImageIndex === idx 
                      ? 'ring-2 ring-[#C5A36A] scale-105 opacity-100' 
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#E2CAB0] p-4 sm:p-5 rounded-3xl border border-[#C5A36A]/30">
            <div className="text-center p-2">
              <span className="text-[10px] uppercase font-bold text-[#1A1A1A]/70 tracking-wider block">Capacidad</span>
              <span className="font-serif text-lg sm:text-xl font-bold text-[#A68A5B] block mt-0.5">{location.capacity}</span>
            </div>
            <div className="text-center p-2 border-l border-[#C5A36A]/30">
              <span className="text-[10px] uppercase font-bold text-[#1A1A1A]/70 tracking-wider block">Zona</span>
              <span className="font-serif text-xs sm:text-sm font-bold text-[#1A1A1A] block mt-1">{location.area}</span>
            </div>
            <div className="text-center p-2 border-l border-[#C5A36A]/30">
              <span className="text-[10px] uppercase font-bold text-[#1A1A1A]/70 tracking-wider block">Ambientes</span>
              <span className="font-serif text-xs sm:text-sm font-bold text-[#1A1A1A] block mt-1">{location.spaces.length} Espacios</span>
            </div>
            <div className="text-center p-2 border-l border-[#C5A36A]/30">
              <span className="text-[10px] uppercase font-bold text-[#1A1A1A]/70 tracking-wider block">Plano 2D Infinity</span>
              <span className="font-serif text-xs sm:text-sm font-bold text-emerald-800 block mt-1">Habilitado</span>
            </div>
          </div>

          {/* Long Description & Historical Charm */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
              Sobre esta Locación
            </h3>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
              {location.longDescription}
            </p>
            {location.historyNote && (
              <div className="p-4 rounded-2xl bg-[#E2CAB0] border-l-4 border-[#C5A36A] text-xs text-[#1A1A1A] italic">
                "{location.historyNote}"
              </div>
            )}
          </div>

          {/* Available Spaces */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#C5A36A]" />
              <span>Espacios y Ambientes Disponibles</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {location.spaces.map((space, sIdx) => (
                <div key={sIdx} className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-[#E2CAB0] text-xs">
                  <CheckCircle className="w-4 h-4 text-[#C5A36A] shrink-0" />
                  <span className="font-medium text-[#1A1A1A]">{space}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TAREA 10: Ubicación Geográfica & Google Maps de la Locación */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C5A36A]" />
                <span>Ubicación Geográfica & Acceso en Cartagena</span>
              </h3>
              <span className="text-[11px] text-[#A68A5B] font-semibold">
                {location.area}
              </span>
            </div>

            <div className="rounded-3xl overflow-hidden border border-[#E2CAB0] shadow-xs bg-[#E2CAB0]/30">
              <div className="relative w-full h-56 sm:h-64">
                <iframe
                  title={`Mapa de ${location.name}`}
                  width="100%"
                  height="100%"
                  className="border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(`${location.name}, ${location.area}, Cartagena, Colombia`)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                ></iframe>
              </div>
              <div className="p-3 bg-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[#1A1A1A]/80">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A36A] shrink-0" />
                  <span className="font-medium truncate">{location.name} &bull; {location.area}, Cartagena de Indias</span>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.name}, ${location.area}, Cartagena`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-[#C5A36A] hover:text-[#A68A5B] hover:underline shrink-0 ml-2"
                >
                  Abrir en Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Included Services with Infinity */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C5A36A]" />
              <span>Servicios y Beneficios Exclusivos con Infinity</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {location.includedServices.map((svc, svcIdx) => (
                <div key={svcIdx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-[#E2CAB0] text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="text-[#1A1A1A]">{svc}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Sticky Footer with CTA */}
        <div className="p-4 sm:p-6 bg-[#E2CAB0] border-t border-[#C5A36A]/30 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-[10px] text-[#1A1A1A]/70 uppercase font-bold tracking-wider block">
              ¿Te enamoraste de {location.name}?
            </span>
            <span className="text-xs font-semibold text-[#1A1A1A]">
              Consultemos disponibilidad y creemos tu propuesta a la medida
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full border border-[#1A1A1A]/20 bg-white/60 text-xs font-bold text-[#1A1A1A] hover:bg-white transition-colors cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onPlanWedding(location.name);
              }}
              className="flex-1 sm:flex-initial px-7 py-3.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-100" />
              <span>Cotizar Boda en esta Locación</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
