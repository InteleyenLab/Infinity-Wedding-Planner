import React, { useState } from 'react';
import { 
  Globe, 
  QrCode, 
  Copy, 
  Check, 
  MapPin, 
  Clock, 
  Sparkles, 
  Heart, 
  Send, 
  Music, 
  Utensils, 
  Share2,
  Calendar,
  ExternalLink,
  Sunset,
  HeartHandshake,
  Palmtree,
  UserPlus
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WeddingDetails, Guest, DietaryType, SubEventsAttendance } from '../types';
import { InfinityLogo } from './InfinityLogo';

interface GuestWebPortalProps {
  details: WeddingDetails;
  guests: Guest[];
  onGuestRsvpSubmit: (guestData: Partial<Guest> & { firstName: string; lastName: string }) => void;
}

export const GuestWebPortal: React.FC<GuestWebPortalProps> = ({
  details,
  guests,
  onGuestRsvpSubmit
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  // Form state for guest RSVP including Cartagena Multi-Event selection
  const [rsvpForm, setRsvpForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    rsvpStatus: 'confirmed' as 'confirmed' | 'declined',
    hasPlusOne: false,
    plusOneName: '',
    plusOneDietary: 'standard' as DietaryType,
    dietary: 'standard' as DietaryType,
    dietaryNotes: '',
    songSuggestion: '',
    notes: '',
    subEvents: {
      welcomeCocktail: true,
      ceremony: true,
      cocktail: true,
      dinner: true,
      party: true,
      postWeddingBrunch: true
    } as SubEventsAttendance
  });

  const portalUrl = typeof window !== 'undefined' ? `${window.location.origin}/#rsvp` : 'https://infinitywedding.app/rsvp';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(portalUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleSubmitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpForm.firstName.trim()) return;

    onGuestRsvpSubmit(rsvpForm);
    setRsvpSubmitted(true);

    // Trigger celebratory gold confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FAF9F6', '#C5A059', '#1A1A1D']
    });
  };

  return (
    <div className="space-y-8">
      {/* Header & QR Sharing Control */}
      <div className="bg-white p-6 rounded-2xl border border-[#E8E2D5] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF5EB] text-[#8C6621] text-xs font-semibold border border-[#DDCDB4]">
            <Globe className="w-3.5 h-3.5" />
            Portal Web para Invitados & RSVP Digital
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#2A241C]">
            Tu Web de Boda Interactiva
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7061] max-w-xl">
            Comparte este enlace o imprime el código QR en tus invitaciones físicas para que los invitados confirmen su asistencia y elijan su menú en segundos.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2">
            <div className="px-3 py-2 bg-[#FAF8F5] border border-[#DDCDB4] rounded-lg text-xs font-mono text-[#5C5449] max-w-xs truncate">
              {portalUrl}
            </div>
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B88E3E] text-white hover:bg-[#A37B30] text-xs font-semibold transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedLink ? '¡Enlace Copiado!' : 'Copiar Enlace'}
            </button>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="p-4 bg-[#FAF8F5] rounded-2xl border-2 border-dashed border-[#DDCDB4] flex flex-col items-center justify-center text-center shrink-0">
          <div className="w-36 h-36 bg-white p-2 rounded-xl shadow-xs border border-[#E8E2D5] flex items-center justify-center">
            {/* Clean SVG visual QR generator representation */}
            <svg viewBox="0 0 100 100" className="w-32 h-32 text-[#2A241C]">
              <rect width="100" height="100" fill="#ffffff" />
              {/* Corner 1 */}
              <rect x="5" y="5" width="26" height="26" fill="#1C1814" rx="3" />
              <rect x="9" y="9" width="18" height="18" fill="#ffffff" rx="2" />
              <rect x="13" y="13" width="10" height="10" fill="#B88E3E" rx="1" />
              {/* Corner 2 */}
              <rect x="69" y="5" width="26" height="26" fill="#1C1814" rx="3" />
              <rect x="73" y="9" width="18" height="18" fill="#ffffff" rx="2" />
              <rect x="77" y="13" width="10" height="10" fill="#B88E3E" rx="1" />
              {/* Corner 3 */}
              <rect x="5" y="69" width="26" height="26" fill="#1C1814" rx="3" />
              <rect x="9" y="73" width="18" height="18" fill="#ffffff" rx="2" />
              <rect x="13" y="77" width="10" height="10" fill="#B88E3E" rx="1" />
              {/* Decorative data dots */}
              <rect x="36" y="8" width="6" height="6" fill="#1C1814" />
              <rect x="46" y="8" width="6" height="6" fill="#B88E3E" />
              <rect x="56" y="8" width="6" height="6" fill="#1C1814" />
              <rect x="36" y="18" width="6" height="6" fill="#1C1814" />
              <rect x="46" y="24" width="6" height="6" fill="#B88E3E" />
              <rect x="36" y="36" width="6" height="6" fill="#1C1814" />
              <rect x="46" y="36" width="6" height="6" fill="#1C1814" />
              <rect x="56" y="36" width="6" height="6" fill="#B88E3E" />
              <rect x="66" y="36" width="6" height="6" fill="#1C1814" />
              <rect x="76" y="46" width="6" height="6" fill="#1C1814" />
              <rect x="86" y="46" width="6" height="6" fill="#B88E3E" />
              <rect x="36" y="56" width="6" height="6" fill="#1C1814" />
              <rect x="46" y="56" width="6" height="6" fill="#B88E3E" />
              <rect x="56" y="56" width="6" height="6" fill="#1C1814" />
              <rect x="66" y="56" width="6" height="6" fill="#1C1814" />
              <rect x="36" y="76" width="6" height="6" fill="#B88E3E" />
              <rect x="46" y="66" width="6" height="6" fill="#1C1814" />
              <rect x="56" y="76" width="6" height="6" fill="#1C1814" />
              <rect x="66" y="86" width="6" height="6" fill="#B88E3E" />
              <rect x="86" y="86" width="6" height="6" fill="#1C1814" />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-[#8C6621] uppercase tracking-wider mt-2">
            Código QR de Confirmación
          </span>
        </div>
      </div>

      {/* LIVE GUEST PORTAL PREVIEW (Interactive Web Page) */}
      <div className="border border-[#DDCDB4] rounded-3xl overflow-hidden shadow-2xl bg-[#FAF8F5]">
        {/* Browser Mockup Top Bar */}
        <div className="bg-[#EFE9DD] px-4 py-2.5 border-b border-[#DDCDB4] flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E57373]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFB74D]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#81C784]"></span>
          </div>
          <div className="mx-auto px-6 py-0.5 rounded-md bg-white border border-[#DDCDB4] text-[11px] text-[#7A7061] font-mono flex items-center gap-1">
            <span>🔒 https://infinitywedding.app/{details.coupleName1.toLowerCase()}-y-{details.coupleName2.toLowerCase()}</span>
          </div>
        </div>

        {/* Portal Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-12 text-center">
          {/* Logo & Headline */}
          <div className="space-y-4">
            <div className="inline-block transform hover:scale-105 transition-transform">
              <InfinityLogo size="md" variant="gold" />
            </div>
            
            <p className="text-xs uppercase tracking-[0.3em] text-[#B88E3E] font-semibold">
              Nos Casamos
            </p>

            <h2 className="text-4xl sm:text-6xl font-serif-luxury font-medium text-[#2A241C] tracking-wide">
              {details.coupleName1} & {details.coupleName2}
            </h2>

            <p className="text-sm sm:text-base font-serif-luxury italic text-[#7A7061] max-w-lg mx-auto">
              "{details.welcomeMessage || 'El amor no se mira con los ojos, sino con el corazón. Queremos celebrar el comienzo de nuestra eternidad contigo.'}"
            </p>
          </div>

          {/* Event Details Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="p-5 rounded-2xl bg-white border border-[#E8E2D5] shadow-xs text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#FAF5EB] text-[#B88E3E] flex items-center justify-center mx-auto">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A241C]">La Fecha</h4>
              <p className="text-sm font-serif-luxury font-bold text-[#8C6621]">{details.weddingDate}</p>
              <p className="text-xs text-[#7A7061]">{details.weddingTime} Horas</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E8E2D5] shadow-xs text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#FAF5EB] text-[#B88E3E] flex items-center justify-center mx-auto">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A241C]">El Lugar</h4>
              <p className="text-sm font-serif-luxury font-bold text-[#8C6621]">{details.venueName}</p>
              <p className="text-xs text-[#7A7061]">{details.city}</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E8E2D5] shadow-xs text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#FAF5EB] text-[#B88E3E] flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A241C]">Código de Vestimenta</h4>
              <p className="text-sm font-serif-luxury font-bold text-[#8C6621]">{details.dressCode || 'Formal / Black Tie Optional'}</p>
              <p className="text-xs text-[#7A7061]">Elegante & Sofisticado</p>
            </div>
          </div>

          {/* 🛥️ Cartagena Weekend Experience / Multi-Event Timeline Preview */}
          <div className="bg-white/80 p-6 sm:p-8 rounded-3xl border border-[#DDCDB4] shadow-md text-left space-y-5">
            <div className="text-center space-y-1">
              <span className="text-[11px] uppercase tracking-widest text-[#B88E3E] font-bold">
                Programa de la Boda de Destino
              </span>
              <h3 className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#2A241C]">
                Itinerario de Celebraciones en Cartagena
              </h3>
              <p className="text-xs text-[#7A7061] max-w-lg mx-auto">
                Un fin de semana inolvidable junto al Mar Caribe. Puedes confirmar a cuáles de estos eventos asistirás en el formulario de abajo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {/* Day 1 */}
              <div className="p-4 rounded-2xl bg-[#FEF9EE] border border-[#FDE68A] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold uppercase tracking-wide">
                    Día 1 · Viernes
                  </span>
                  <Sunset className="w-4 h-4 text-[#D97706]" />
                </div>
                <h4 className="font-serif-luxury font-bold text-sm text-[#2A241C]">Cóctel Sunset & Rompehielos</h4>
                <p className="text-xs text-[#7A7061] leading-relaxed">
                  Atardecer cartagenero con cócteles tropicales y música en vivo para dar la bienvenida a todos los invitados.
                </p>
                <div className="text-[11px] font-medium text-[#8C6621] pt-1">📍 Terraza / Bahía de Cartagena · 17:30</div>
              </div>

              {/* Day 2 */}
              <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold uppercase tracking-wide">
                    Día 2 · Sábado
                  </span>
                  <HeartHandshake className="w-4 h-4 text-[#16A34A]" />
                </div>
                <h4 className="font-serif-luxury font-bold text-sm text-[#2A241C]">Ceremonia Gala & Gran Fiesta</h4>
                <p className="text-xs text-[#7A7061] leading-relaxed">
                  El gran enlace nupcial, banquete gastronómico de autor y fiesta de gala hasta el amanecer.
                </p>
                <div className="text-[11px] font-medium text-[#16A34A] pt-1">📍 {details.venueName} · {details.weddingTime}</div>
              </div>

              {/* Day 3 */}
              <div className="p-4 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-[10px] font-bold uppercase tracking-wide">
                    Día 3 · Domingo
                  </span>
                  <Palmtree className="w-4 h-4 text-[#0284C7]" />
                </div>
                <h4 className="font-serif-luxury font-bold text-sm text-[#2A241C]">Brunch de Despedida & Playa</h4>
                <p className="text-xs text-[#7A7061] leading-relaxed">
                  Relajación junto al mar, ceviches frescos, cócteles de despedida y desconexión total.
                </p>
                <div className="text-[11px] font-medium text-[#0369A1] pt-1">📍 Beach Club · 12:00 Mediodía</div>
              </div>
            </div>
          </div>

          {/* Interactive RSVP Form Container */}
          <div id="rsvp" className="bg-white p-6 sm:p-10 rounded-3xl border border-[#DDCDB4] shadow-xl text-left space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#B88E3E] font-bold">
                Confirmación de Asistencia
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#2A241C]">
                ¿Nos Acompañas en Este Gran Día?
              </h3>
              <p className="text-xs text-[#7A7061]">
                Por favor confirma antes del 15 de mayo para coordinar banquete, eventos y protocolo de mesas.
              </p>
            </div>

            {rsvpSubmitted ? (
              <div className="p-8 rounded-2xl bg-[#E8F4EC] border border-[#BDE0C7] text-center space-y-3 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-[#3A7D44] text-white flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-serif-luxury font-bold text-[#2F6637]">
                  ¡Muchas Gracias, {rsvpForm.firstName}!
                </h4>
                <p className="text-xs text-[#1E4D2B] max-w-md mx-auto">
                  Hemos registrado tu respuesta y selección de eventos correctamente en el sistema. ¡Estamos deseando celebrar contigo en Cartagena!
                </p>
                <button
                  onClick={() => setRsvpSubmitted(false)}
                  className="text-xs text-[#2F6637] underline font-semibold mt-2"
                >
                  Enviar otra respuesta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitRsvp} className="space-y-4">
                {/* RSVP Attendance radio buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <label 
                    className={`cursor-pointer p-4 rounded-xl border-2 text-center transition-all ${
                      rsvpForm.rsvpStatus === 'confirmed'
                        ? 'border-[#3A7D44] bg-[#E8F4EC] text-[#2F6637] font-bold'
                        : 'border-[#E8E2D5] bg-[#FAF8F5] text-[#5C5449]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="rsvpStatus"
                      value="confirmed"
                      checked={rsvpForm.rsvpStatus === 'confirmed'}
                      onChange={() => setRsvpForm({ ...rsvpForm, rsvpStatus: 'confirmed' })}
                      className="sr-only"
                    />
                    <span className="text-sm block">🎉 ¡Sí, allí estaré!</span>
                  </label>

                  <label 
                    className={`cursor-pointer p-4 rounded-xl border-2 text-center transition-all ${
                      rsvpForm.rsvpStatus === 'declined'
                        ? 'border-[#9C3D3D] bg-[#FBEAEB] text-[#9C3D3D] font-bold'
                        : 'border-[#E8E2D5] bg-[#FAF8F5] text-[#5C5449]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="rsvpStatus"
                      value="declined"
                      checked={rsvpForm.rsvpStatus === 'declined'}
                      onChange={() => setRsvpForm({ ...rsvpForm, rsvpStatus: 'declined' })}
                      className="sr-only"
                    />
                    <span className="text-sm block">😢 No podré asistir</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C5449] mb-1">Nombre *</label>
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre"
                      value={rsvpForm.firstName}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, firstName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C5449] mb-1">Apellidos</label>
                    <input
                      type="text"
                      placeholder="Tus apellidos"
                      value={rsvpForm.lastName}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, lastName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C5449] mb-1">Teléfono Móvil (WhatsApp)</label>
                    <input
                      type="text"
                      placeholder="+57 300 000 0000"
                      value={rsvpForm.phone}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C5449] mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      value={rsvpForm.email}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                    />
                  </div>
                </div>

                {rsvpForm.rsvpStatus === 'confirmed' && (
                  <div className="space-y-4 pt-2 border-t border-[#EFE9DD]">
                    {/* 🛥️ MULTI-EVENT ATTENDANCE SELECTION FOR GUEST */}
                    <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#DDCDB4] space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#2A241C] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#B88E3E]" /> Selecciona los Eventos a los que Asistirás
                        </label>
                        <span className="text-[10px] text-[#8C6621] font-semibold bg-[#FAF5EB] px-2 py-0.5 rounded-full border border-[#DDCDB4]">
                          RSVP Multi-Evento
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {/* Event 1: Sunset Cocktail */}
                        <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-start gap-2.5 transition-all ${
                          rsvpForm.subEvents?.welcomeCocktail 
                            ? 'bg-[#FEF9EE] border-[#F59E0B] text-[#92400E] shadow-2xs' 
                            : 'bg-white border-[#E8E2D5] text-[#7A7061] opacity-75'
                        }`}>
                          <input
                            type="checkbox"
                            checked={!!rsvpForm.subEvents?.welcomeCocktail}
                            onChange={(e) => setRsvpForm({
                              ...rsvpForm,
                              subEvents: { ...rsvpForm.subEvents, welcomeCocktail: e.target.checked }
                            })}
                            className="mt-0.5 rounded border-[#DDCDB4] text-[#D97706] focus:ring-[#D97706]"
                          />
                          <div>
                            <div className="text-xs font-bold flex items-center gap-1">
                              <Sunset className="w-3.5 h-3.5 text-[#D97706]" /> Día 1: Cóctel Sunset
                            </div>
                            <div className="text-[10px] text-[#8C6621] mt-0.5">Viernes · Rompehielos</div>
                          </div>
                        </label>

                        {/* Event 2: Main Gala Ceremony & Dinner */}
                        <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-start gap-2.5 transition-all ${
                          (rsvpForm.subEvents?.dinner || rsvpForm.subEvents?.ceremony) 
                            ? 'bg-[#F0FDF4] border-[#16A34A] text-[#166534] shadow-2xs' 
                            : 'bg-white border-[#E8E2D5] text-[#7A7061] opacity-75'
                        }`}>
                          <input
                            type="checkbox"
                            checked={!!(rsvpForm.subEvents?.dinner || rsvpForm.subEvents?.ceremony)}
                            onChange={(e) => setRsvpForm({
                              ...rsvpForm,
                              subEvents: { 
                                ...rsvpForm.subEvents, 
                                dinner: e.target.checked,
                                ceremony: e.target.checked,
                                cocktail: e.target.checked,
                                party: e.target.checked
                              }
                            })}
                            className="mt-0.5 rounded border-[#DDCDB4] text-[#16A34A] focus:ring-[#16A34A]"
                          />
                          <div>
                            <div className="text-xs font-bold flex items-center gap-1">
                              <HeartHandshake className="w-3.5 h-3.5 text-[#16A34A]" /> Día 2: Boda & Banquete
                            </div>
                            <div className="text-[10px] text-[#2F6637] mt-0.5">Sábado · Gala Nupcial</div>
                          </div>
                        </label>

                        {/* Event 3: Farewell Beach Brunch */}
                        <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-start gap-2.5 transition-all ${
                          rsvpForm.subEvents?.postWeddingBrunch 
                            ? 'bg-[#F0F9FF] border-[#0284C7] text-[#075985] shadow-2xs' 
                            : 'bg-white border-[#E8E2D5] text-[#7A7061] opacity-75'
                        }`}>
                          <input
                            type="checkbox"
                            checked={!!rsvpForm.subEvents?.postWeddingBrunch}
                            onChange={(e) => setRsvpForm({
                              ...rsvpForm,
                              subEvents: { ...rsvpForm.subEvents, postWeddingBrunch: e.target.checked }
                            })}
                            className="mt-0.5 rounded border-[#DDCDB4] text-[#0284C7] focus:ring-[#0284C7]"
                          />
                          <div>
                            <div className="text-xs font-bold flex items-center gap-1">
                              <Palmtree className="w-3.5 h-3.5 text-[#0284C7]" /> Día 3: Brunch Playa
                            </div>
                            <div className="text-[10px] text-[#0369A1] mt-0.5">Domingo · Beach Club</div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Plus one */}
                    <div className="p-3.5 bg-[#FAF8F5] rounded-xl border border-[#DDCDB4] space-y-3">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="portal-chk-plusone"
                          checked={rsvpForm.hasPlusOne}
                          onChange={(e) => setRsvpForm({ ...rsvpForm, hasPlusOne: e.target.checked })}
                          className="rounded border-[#DDCDB4] text-[#B88E3E] focus:ring-[#B88E3E]"
                        />
                        <label htmlFor="portal-chk-plusone" className="text-xs font-semibold text-[#2A241C] cursor-pointer flex items-center gap-1.5">
                          <UserPlus className="w-3.5 h-3.5 text-[#B88E3E]" /> Asistiré con Acompañante (+1)
                        </label>
                      </div>

                      {rsvpForm.hasPlusOne && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#5C5449] mb-1">Nombre Completo del Acompañante</label>
                            <input
                              type="text"
                              placeholder="Nombre y apellidos de tu acompañante"
                              value={rsvpForm.plusOneName}
                              onChange={(e) => setRsvpForm({ ...rsvpForm, plusOneName: e.target.value })}
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#DDCDB4] bg-white focus:outline-hidden focus:border-[#B88E3E]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#5C5449] mb-1">Menú del Acompañante</label>
                            <select
                              value={rsvpForm.plusOneDietary}
                              onChange={(e) => setRsvpForm({ ...rsvpForm, plusOneDietary: e.target.value as DietaryType })}
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#DDCDB4] bg-white focus:outline-hidden focus:border-[#B88E3E]"
                            >
                              <option value="standard">Menú Estándar</option>
                              <option value="vegetarian">Vegetariano</option>
                              <option value="vegan">Vegano</option>
                              <option value="celiac">Celíaco (Sin gluten)</option>
                              <option value="dairy_free">Sin Lactosa</option>
                              <option value="child">Menú Infantil</option>
                            </select>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Dietary / Allergies */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#5C5449] mb-1 flex items-center gap-1">
                          <Utensils className="w-3.5 h-3.5 text-[#B88E3E]" /> Preferencia de Menú (Titular)
                        </label>
                        <select
                          value={rsvpForm.dietary}
                          onChange={(e) => setRsvpForm({ ...rsvpForm, dietary: e.target.value as DietaryType })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                        >
                          <option value="standard">Menú Estándar (Carne / Pescado)</option>
                          <option value="vegetarian">Vegetariano</option>
                          <option value="vegan">Vegano</option>
                          <option value="celiac">Celíaco (Sin gluten)</option>
                          <option value="dairy_free">Sin Lactosa</option>
                          <option value="child">Menú Infantil</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#5C5449] mb-1">Alergias o Intolerancias Médicas</label>
                        <input
                          type="text"
                          placeholder="Ej. Frutos secos, marisco..."
                          value={rsvpForm.dietaryNotes}
                          onChange={(e) => setRsvpForm({ ...rsvpForm, dietaryNotes: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                        />
                      </div>
                    </div>

                    {/* Song Suggestion */}
                    <div>
                      <label className="block text-xs font-semibold text-[#5C5449] mb-1 flex items-center gap-1">
                        <Music className="w-3.5 h-3.5 text-[#B88E3E]" /> ¿Qué canción no puede faltar en la fiesta?
                      </label>
                      <input
                        type="text"
                        placeholder="Artista - Título de la canción"
                        value={rsvpForm.songSuggestion}
                        onChange={(e) => setRsvpForm({ ...rsvpForm, songSuggestion: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Mensaje para los Novios</label>
                  <textarea
                    rows={2}
                    placeholder="¡Deseándoles toda la felicidad del mundo!"
                    value={rsvpForm.notes}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, notes: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#B88E3E] hover:bg-[#A37B30] text-white font-serif-luxury font-bold text-sm tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Confirmar Asistencia
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
