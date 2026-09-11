import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Plus, 
  CheckCircle2, 
  Radio, 
  Sparkles, 
  MapPin, 
  User, 
  Trash2, 
  Edit3, 
  Printer, 
  Phone, 
  X,
  AlertCircle,
  Play
} from 'lucide-react';
import { TimelineEvent, Vendor, WeddingDetails } from '../types';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

interface TimelineManagerProps {
  timeline: TimelineEvent[];
  onAddEvent: (event: TimelineEvent) => void;
  onUpdateEvent: (event: TimelineEvent) => void;
  onDeleteEvent: (id: string) => void;
  vendors: Vendor[];
  details: WeddingDetails;
  isLiveDayOpen: boolean;
  onCloseLiveDay: () => void;
  onOpenLiveDay: () => void;
  onOpenAI: () => void;
}

export const TimelineManager: React.FC<TimelineManagerProps> = ({
  timeline,
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
  vendors,
  details,
  isLiveDayOpen,
  onCloseLiveDay,
  onOpenLiveDay,
  onOpenAI
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TimelineEvent | null>(null);
  const [eventToDelete, setEventToDelete] = useState<TimelineEvent | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');

  const defaultEvent: Omit<TimelineEvent, 'id'> = {
    time: '18:00',
    endTime: '19:00',
    title: '',
    description: '',
    category: 'ceremony',
    location: details.venueName || 'Lugar Principal',
    responsiblePerson: 'Wedding Planner',
    isCompleted: false
  };

  const [formData, setFormData] = useState<Omit<TimelineEvent, 'id'>>(defaultEvent);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Keep digital clock updated
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const completedCount = timeline.filter(e => e.isCompleted).length;
  const pendingCount = timeline.filter(e => !e.isCompleted).length;

  // Sort and filter timeline chronologically
  const sortedTimeline = [...timeline]
    .filter(e => (statusFilter === 'all' ? true : statusFilter === 'pending' ? !e.isCompleted : e.isCompleted))
    .sort((a, b) => a.time.localeCompare(b.time));

  const handleOpenAdd = () => {
    setEditingEvent(null);
    setFormData(defaultEvent);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (event: TimelineEvent) => {
    setEditingEvent(event);
    setFormData({
      time: event.time,
      endTime: event.endTime || '',
      title: event.title,
      description: event.description,
      category: event.category,
      location: event.location,
      responsiblePerson: event.responsiblePerson,
      isCompleted: event.isCompleted
    });
    setIsModalOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingEvent) {
      onUpdateEvent({
        ...editingEvent,
        ...formData
      });
    } else {
      const newEvent: TimelineEvent = {
        id: `time-${Date.now()}`,
        ...formData
      };
      onAddEvent(newEvent);
    }
    setIsModalOpen(false);
  };

  const toggleComplete = (event: TimelineEvent) => {
    onUpdateEvent({
      ...event,
      isCompleted: !event.isCompleted
    });
  };

  const getCategoryBadge = (category: TimelineEvent['category']) => {
    switch (category) {
      case 'ceremony':
        return { label: 'Ceremonia', bg: 'bg-[#FEF7EC]', text: 'text-[#8C6621]', border: 'border-[#D4AF37]' };
      case 'prep':
        return { label: 'Preparativos', bg: 'bg-[#FAF8F5]', text: 'text-[#5C5449]', border: 'border-[#DDCDB4]' };
      case 'cocktail':
        return { label: 'Cóctel', bg: 'bg-[#FAF5EB]', text: 'text-[#B88E3E]', border: 'border-[#DDCDB4]' };
      case 'dinner':
        return { label: 'Banquete', bg: 'bg-[#E8F4EC]', text: 'text-[#2F6637]', border: 'border-[#BDE0C7]' };
      case 'party':
        return { label: 'Fiesta & Baile', bg: 'bg-[#F3EDE2]', text: 'text-[#8C6621]', border: 'border-[#C5A059]' };
      default:
        return { label: 'Logística', bg: 'bg-[#FAF8F5]', text: 'text-[#5C5449]', border: 'border-[#E8E2D5]' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Live Day mode trigger & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#2A241C] flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#B88E3E]" />
            Cronograma del Día de la Boda (Run of Show)
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7061] mt-0.5">
            Minutero detallado con asignación de responsables, lugares y seguimiento de hitos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenLiveDay}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1C1814] text-[#DFBF7A] border border-[#B88E3E]/50 hover:bg-[#2C261E] text-xs font-semibold shadow-md transition-all"
          >
            <Radio className="w-4 h-4 text-[#DFBF7A] animate-pulse" />
            Lanzar Modo Día D en Vivo
          </button>

          <button
            onClick={onOpenAI}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-linear-to-r from-[#FAF5EB] to-[#F2E5D0] border border-[#DDCDB4] hover:bg-[#EFE9DD] text-xs font-semibold text-[#8C6621] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Optimizar con IA
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF8F5] border border-[#DDCDB4] hover:bg-[#EFE9DD] text-xs font-semibold text-[#2A241C] transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-[#B88E3E]" />
            Imprimir Pauta
          </button>

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B88E3E] hover:bg-[#A37B30] text-xs font-semibold text-white shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Añadir Momento
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto text-xs pb-1">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all ${
            statusFilter === 'all'
              ? 'bg-[#1C1814] text-white shadow-xs'
              : 'bg-white text-[#7A7061] hover:bg-[#FAF8F5] border border-[#DDCDB4]'
          }`}
        >
          Todos los Momentos ({timeline.length})
        </button>

        <button
          onClick={() => setStatusFilter('pending')}
          className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            statusFilter === 'pending'
              ? 'bg-[#B88E3E] text-white shadow-xs'
              : 'bg-white text-[#8C6621] hover:bg-[#FAF5EB] border border-[#DDCDB4]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          Por Ocurrir / Pendientes ({pendingCount})
        </button>

        <button
          onClick={() => setStatusFilter('completed')}
          className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            statusFilter === 'completed'
              ? 'bg-[#3A7D44] text-white shadow-xs'
              : 'bg-white text-[#2F6637] hover:bg-[#E8F4EC] border border-[#BDE0C7]'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          Ejecutados ({completedCount})
        </button>
      </div>

      {/* Timeline List */}
      <div className="bg-white rounded-2xl border border-[#E8E2D5] p-6 shadow-xs space-y-4">
        {sortedTimeline.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#7A7061] space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#3A7D44] mx-auto animate-bounce" />
            <p className="font-semibold text-sm text-[#2A241C]">
              {statusFilter === 'pending'
                ? '✨ ¡Todos los momentos han sido completados!'
                : statusFilter === 'completed'
                ? 'Aún no hay momentos marcados como completados.'
                : 'No hay momentos en el cronograma.'}
            </p>
          </div>
        ) : (
          <div className="relative pl-6 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E8E2D5]">
            <div className="space-y-4">
              {sortedTimeline.map((event) => {
              const badge = getCategoryBadge(event.category);

              return (
                <div
                  key={event.id}
                  className={`relative flex items-start justify-between gap-4 p-4 rounded-xl border transition-all ${
                    event.isCompleted 
                      ? 'bg-[#FAF8F5] border-[#E8E2D5] opacity-75' 
                      : 'bg-white hover:bg-[#FAF8F5] border-[#DDCDB4] shadow-xs'
                  }`}
                >
                  {/* Timeline bullet dot */}
                  <button
                    onClick={() => toggleComplete(event)}
                    className={`absolute -left-9 top-4 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
                      event.isCompleted
                        ? 'bg-[#3A7D44] border-[#3A7D44] text-white'
                        : 'bg-white border-[#B88E3E] text-transparent hover:border-[#3A7D44]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 fill-current" />
                  </button>

                  {/* Main Event Info */}
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#1C1814] text-[#DFBF7A] font-mono text-xs font-bold">
                        {event.time} {event.endTime ? `— ${event.endTime}` : ''}
                      </span>

                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
                        {badge.label}
                      </span>

                      <h3 className={`text-base font-serif-luxury font-bold ${
                        event.isCompleted ? 'line-through text-[#7A7061]' : 'text-[#2A241C]'
                      }`}>
                        {event.title}
                      </h3>
                    </div>

                    {event.description && (
                      <p className="text-xs text-[#5C5449] pt-1">
                        {event.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#7A7061] pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#B88E3E]" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-[#B88E3E]" />
                        Responsable: <strong>{event.responsiblePerson}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleOpenEdit(event)}
                      className="p-1.5 rounded-md text-[#7A7061] hover:text-[#B88E3E] hover:bg-[#FAF5EB] transition-colors"
                      title="Editar"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setEventToDelete(event)}
                      className="p-1.5 rounded-md text-[#7A7061] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      </div>

      {/* Add / Edit Event Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-lg rounded-2xl border border-[#E8E2D5] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-3">
              <h3 className="text-xl font-natural-title font-bold text-[#2A241C]">
                {editingEvent ? 'Editar Momento del Cronograma' : 'Añadir Nuevo Hito / Momento'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Hora Inicio (HH:MM) *</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Hora Fin Estimada</label>
                  <input
                    type="time"
                    value={formData.endTime || ''}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C5449] mb-1">Título del Momento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Entrada de la Novia & Saludo"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Categoría</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  >
                    <option value="prep">Preparativos & Getting Ready</option>
                    <option value="ceremony">Ceremonia</option>
                    <option value="cocktail">Cóctel de Bienvenida</option>
                    <option value="dinner">Banquete & Brindis</option>
                    <option value="party">Fiesta, Baile & Barra Libre</option>
                    <option value="logistics">Logística & Proveedores</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Responsable Principal</label>
                  <input
                    type="text"
                    value={formData.responsiblePerson}
                    onChange={(e) => setFormData({ ...formData, responsiblePerson: e.target.value })}
                    placeholder="Ej. Wedding Planner / Padrino Carlos"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C5449] mb-1">Ubicación / Espacio</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Ej. Arco Floral - Jardines"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C5449] mb-1">Descripción / Instrucciones Clave</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Música que suena, aviso a fotógrafo, distribución de pétalos..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8E2D5]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-lg border border-[#DDCDB4] text-[#5C5449] hover:bg-[#FAF8F5]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#B88E3E] text-white hover:bg-[#A37B30]"
                >
                  Guardar Hito
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FULLSCREEN LIVE DAY-OF COORDINATOR MODE */}
      {isLiveDayOpen && (
        <div className="fixed inset-0 z-50 bg-[#120F0C] text-[#FAF8F5] p-4 sm:p-8 overflow-y-auto flex flex-col justify-between animate-in fade-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#3E3425] pb-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#DFBF7A] font-bold block">
                  MODO DÍA D EN VIVO — VISTA COORDINADOR
                </span>
                <h2 className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#F5EEDF]">
                  {details.coupleName1} & {details.coupleName2}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-xs text-[#A89C8D] block">Hora Actual</span>
                <span className="text-xl sm:text-2xl font-mono font-bold text-[#DFBF7A]">
                  {currentTime}
                </span>
              </div>

              <button
                onClick={onCloseLiveDay}
                className="p-2 rounded-full bg-[#241E17] hover:bg-[#3E3425] text-white transition-colors"
                title="Cerrar vista en vivo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Content: Current / Next & Live Events */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
            {/* Timeline Live Status */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#DFBF7A]">
                Minutero en Tiempo Real (Toca para marcar completado)
              </h3>

              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {sortedTimeline.map((event) => (
                  <div
                    key={event.id}
                    onClick={() => toggleComplete(event)}
                    className={`cursor-pointer p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                      event.isCompleted
                        ? 'bg-[#1C1814] border-[#2E2820] opacity-50'
                        : 'bg-[#241E17] border-[#4A3E2D] hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 ${
                        event.isCompleted
                          ? 'bg-[#3A7D44] border-[#3A7D44] text-white'
                          : 'border-[#DFBF7A] text-transparent'
                      }`}>
                        <CheckCircle2 className="w-4 h-4 fill-current" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-[#DFBF7A]">
                            {event.time}
                          </span>
                          <span className="text-base font-serif-luxury font-bold text-white">
                            {event.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#C7BDB1]">
                          📍 {event.location} • 👤 {event.responsiblePerson}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Contacts of Booked Vendors */}
            <div className="bg-[#1C1814] border border-[#3E3425] p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#DFBF7A] flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                Contactos Directos de Proveedores
              </h3>

              <div className="space-y-2.5 max-h-[55vh] overflow-y-auto">
                {vendors.map((vendor) => (
                  <div
                    key={vendor.id}
                    className="p-3 rounded-xl bg-[#241E17] border border-[#3E3425] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">{vendor.name}</div>
                      <div className="text-[11px] text-[#A89C8D]">{vendor.contactName} ({vendor.category})</div>
                    </div>
                    <a
                      href={`tel:${vendor.phone}`}
                      className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#120F0C] font-bold hover:bg-[#C29E2F] transition-colors flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" /> Llamar
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer banner */}
          <div className="text-center text-xs text-[#8E7E6B] pt-4 border-t border-[#3E3425]">
            INFINITY Wedding Planner • Modo de Ejecución en Directo
          </div>
        </div>
      )}

      {/* Timeline Event Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!eventToDelete}
        onClose={() => setEventToDelete(null)}
        onConfirm={() => {
          if (eventToDelete) {
            onDeleteEvent(eventToDelete.id);
            setEventToDelete(null);
          }
        }}
        title="¿Eliminar este momento del minutero?"
        message="Se eliminará la actividad y hora programada del minuto a minuto."
        itemName={eventToDelete ? `${eventToDelete.time} - ${eventToDelete.title}` : undefined}
        confirmButtonText="Eliminar Momento"
      />
    </div>
  );
};
