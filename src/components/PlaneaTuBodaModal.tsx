import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Calendar, 
  Users, 
  DollarSign, 
  Phone, 
  Mail, 
  CheckCircle, 
  Send, 
  Heart,
  MessageCircle,
  ShieldCheck,
  Palmtree
} from 'lucide-react';

interface PlaneaTuBodaModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBudget?: string;
  sourceTitle?: string;
}

export const PlaneaTuBodaModal: React.FC<PlaneaTuBodaModalProps> = ({
  isOpen,
  onClose,
  initialBudget = 'Desde 60 Millones COP en adelante',
  sourceTitle
}) => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    whatsapp: '',
    fechaEstimada: '',
    presupuestoEstimado: initialBudget || 'Desde 60 Millones COP en adelante',
    cantidadInvitados: '100'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sync initialBudget if prop changes
  React.useEffect(() => {
    if (initialBudget) {
      setFormData(prev => ({ ...prev, presupuestoEstimado: initialBudget }));
    }
  }, [initialBudget]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  const whatsappMessage = encodeURIComponent(
    `¡Hola Infinity Wedding Planner! Mi nombre es ${formData.nombre || 'Interesado'}. Quiero planear mi boda en Cartagena. Fecha estimada: ${formData.fechaEstimada || 'Por definir'}, Invitados: ${formData.cantidadInvitados}, Presupuesto: ${formData.presupuestoEstimado}.`
  );

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleResetAndClose();
        }
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#F9F5F0] rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-[#E2CAB0] animate-in zoom-in-95 duration-200"
      >
        
        {/* Header with Luxury Visuals */}
        <div className="bg-[#1A1A1A] text-[#F9F5F0] p-6 text-center relative overflow-hidden border-b border-[#C5A36A]/30">
          {/* Subtle gold glow */}
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#C5A36A]/20 rounded-full blur-2xl pointer-events-none"></div>
          
          <button
            type="button"
            onClick={handleResetAndClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-2xl bg-[#C5A36A]/20 border border-[#C5A36A]/40 text-[#C5A36A] mx-auto flex items-center justify-center mb-2.5">
            <Sparkles className="w-6 h-6" />
          </div>

          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C5A36A] block mb-1">
            Infinity Wedding Planner &bull; Cartagena
          </span>

          <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
            Planear mi Boda Soñada
          </h3>
          <p className="text-xs text-stone-300 mt-1 max-w-sm mx-auto leading-relaxed">
            {sourceTitle 
              ? `Personalicemos tu experiencia: ${sourceTitle}` 
              : 'Déjanos tus datos y un Wedding Planner certificado se comunicará contigo para una sesión de asesoría sin costo.'}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-5 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-inner">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div>
                <h4 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  ¡Solicitud Enviada con Éxito!
                </h4>
                <p className="text-xs text-[#1A1A1A]/80 mt-2 max-w-sm mx-auto leading-relaxed">
                  Gracias <strong>{formData.nombre}</strong>. Hemos recibido los detalles de tu boda para <strong>{formData.cantidadInvitados} invitados</strong> con rango <strong>{formData.presupuestoEstimado}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#E2CAB0] border border-[#C5A36A]/40 text-left text-xs space-y-2 text-[#1A1A1A]">
                <div className="flex items-center gap-2 text-emerald-900 font-semibold">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Un Planner Senior revisará disponibilidad en Cartagena</span>
                </div>
                <div className="flex items-center gap-2 text-[#1A1A1A]/90">
                  <ShieldCheck className="w-4 h-4 text-[#A68A5B] shrink-0" />
                  <span>Te responderemos en menos de 24 horas hábiles</span>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="space-y-3 pt-2">
                <a
                  href={`https://wa.me/573008899122?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chatear por WhatsApp Ahora Mismo</span>
                </a>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full py-2.5 text-xs text-stone-500 hover:text-stone-800 font-semibold transition-colors cursor-pointer"
                >
                  Cerrar Ventana
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Field 1: Nombre Completo */}
              <div>
                <label className="block text-[11px] font-bold text-[#1A1A1A] mb-1">
                  Nombre Completo (Pareja / Novios) <span className="text-[#C5A36A]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej. Valentina & Alejandro"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#E2CAB0] bg-white focus:outline-hidden focus:border-[#C5A36A] focus:ring-1 focus:ring-[#C5A36A]"
                />
              </div>

              {/* Field 2 & 3: Teléfono y WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#1A1A1A] mb-1">
                    Teléfono Móvil <span className="text-[#C5A36A]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A68A5B]" />
                    <input
                      type="tel"
                      required
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="+57 300 123 4567"
                      className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#E2CAB0] bg-white focus:outline-hidden focus:border-[#C5A36A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#1A1A1A] mb-1">
                    WhatsApp <span className="text-[#C5A36A]">*</span>
                  </label>
                  <div className="relative">
                    <MessageCircle className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600" />
                    <input
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="+57 300 123 4567"
                      className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#E2CAB0] bg-white focus:outline-hidden focus:border-[#C5A36A]"
                    />
                  </div>
                </div>
              </div>

              {/* Field 4: Fecha Estimada */}
              <div>
                <label className="block text-[11px] font-bold text-[#1A1A1A] mb-1">
                  Fecha Estimada de la Boda <span className="text-[#C5A36A]">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={formData.fechaEstimada}
                    onChange={(e) => setFormData({ ...formData, fechaEstimada: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#E2CAB0] bg-white focus:outline-hidden focus:border-[#C5A36A]"
                  />
                </div>
              </div>

              {/* Field 5: Presupuesto Estimado */}
              <div>
                <label className="block text-[11px] font-bold text-[#1A1A1A] mb-1">
                  Presupuesto Estimado para la Boda <span className="text-[#C5A36A]">*</span>
                </label>
                <select
                  value={formData.presupuestoEstimado}
                  onChange={(e) => setFormData({ ...formData, presupuestoEstimado: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#E2CAB0] bg-white focus:outline-hidden focus:border-[#C5A36A] font-medium"
                >
                  <option value="Desde 60 Millones COP en adelante">
                    Desde 60 Millones COP en adelante (Paquete Esencial)
                  </option>
                  <option value="Entre 100 y 180 Millones COP">
                    Entre 100 y 180 Millones COP (Paquete Más Elegido)
                  </option>
                  <option value="Desde 200 Millones COP">
                    Desde 200 Millones COP (Paquete Exclusivo / Monumental)
                  </option>
                  <option value="Más de 350 Millones COP (Gran Gala VIP)">
                    Más de 350 Millones COP (Gran Gala VIP / 3 Días)
                  </option>
                  <option value="Por definir con mi Asesor">
                    Por definir / Deseo asesoría personalizada
                  </option>
                </select>
                <p className="text-[10.5px] text-[#6B5E51] mt-1">
                  Trabajamos con producciones de alto nivel a partir de 60 Millones COP.
                </p>
              </div>

              {/* Field 6: Cantidad de Invitados */}
              <div>
                <label className="block text-[11px] font-bold text-[#1A1A1A] mb-1">
                  ¿Aproximadamente cuántos invitados son? <span className="text-[#C5A36A]">*</span>
                </label>
                <div className="relative">
                  <Users className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A68A5B]" />
                  <input
                    type="number"
                    min="10"
                    max="1000"
                    required
                    value={formData.cantidadInvitados}
                    onChange={(e) => setFormData({ ...formData, cantidadInvitados: e.target.value })}
                    placeholder="Ej. 120"
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#E2CAB0] bg-white focus:outline-hidden focus:border-[#C5A36A]"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-2xl bg-[#C5A36A] hover:bg-[#A68A5B] text-white font-bold text-xs uppercase tracking-widest shadow-xl transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>{isLoading ? 'Enviando Solicitud...' : 'Solicitar Asesoría Gratuita'}</span>
                </button>
              </div>

              <p className="text-[10px] text-[#6B5E51] text-center">
                Tus datos están protegidos. No compartimos tu información con terceros.
              </p>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
