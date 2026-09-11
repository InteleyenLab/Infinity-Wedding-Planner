import React, { useState, useEffect } from 'react';
import { Settings, X, Save, MapPin, Calendar, CircleDollarSign, Heart, Mail } from 'lucide-react';
import { WeddingDetails, CurrencyCode } from '../types';
import { initialWeddingDetails } from '../data/initialData';

interface WeddingConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  details?: WeddingDetails;
  onSave?: (details: WeddingDetails) => void;
  onUpdateDetails?: (details: WeddingDetails) => void;
  onUpdateCurrency?: (currency: CurrencyCode) => void;
}

export const WeddingConfigModal: React.FC<WeddingConfigModalProps> = ({
  isOpen,
  onClose,
  details: propDetails,
  onSave,
  onUpdateDetails,
  onUpdateCurrency
}) => {
  const safeDetails = propDetails || initialWeddingDetails;
  const [form, setForm] = useState<WeddingDetails>(safeDetails);

  useEffect(() => {
    if (propDetails) {
      setForm(propDetails);
    }
  }, [propDetails, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateDetails) {
      onUpdateDetails(form);
    }
    if (onSave) {
      onSave(form);
    }
    if (onUpdateCurrency && form.currency) {
      onUpdateCurrency(form.currency);
    }
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF6F0] w-full max-w-lg rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto text-[#2E241E] animate-in zoom-in-95 duration-150"
      >
        <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#A07038] text-white flex items-center justify-center">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#2E241E]">
                Configurar Boda
              </h3>
              <p className="text-[11px] text-[#7D6B5E]">
                Información general del evento y sede
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#5C4838] mb-1">Nombre Novia / Pareja 1</label>
              <input
                type="text"
                required
                value={form.coupleName1}
                onChange={(e) => setForm({ ...form, coupleName1: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#5C4838] mb-1">Nombre Novio / Pareja 2</label>
              <input
                type="text"
                required
                value={form.coupleName2}
                onChange={(e) => setForm({ ...form, coupleName2: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#5C4838] mb-1">Fecha de la Boda</label>
              <input
                type="date"
                required
                value={form.weddingDate}
                onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#5C4838] mb-1">Hora de Inicio</label>
              <input
                type="time"
                value={form.ceremonyTime || '17:30'}
                onChange={(e) => setForm({ ...form, ceremonyTime: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#5C4838] mb-1">Lugar / Venue</label>
              <input
                type="text"
                required
                value={form.venueName}
                onChange={(e) => setForm({ ...form, venueName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#5C4838] mb-1">Ciudad / Destino</label>
              <input
                type="text"
                value={form.city || 'Cartagena de Indias, Colombia'}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#5C4838] mb-1">Presupuesto Global Estimado (COP)</label>
            <input
              type="number"
              min="0"
              value={form.totalBudgetGoal}
              onChange={(e) => setForm({ ...form, totalBudgetGoal: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#5C4838] mb-1">Email Corporativo de Vinculación Google Drive</label>
            <input
              type="email"
              value={form.corporateDriveEmail || ''}
              onChange={(e) => setForm({ ...form, corporateDriveEmail: e.target.value })}
              placeholder="gerencia@infinityweddingcartagena.com"
              className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#E6DCce]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#D6C4B0] text-[#5C4838] hover:bg-[#EADFCF] transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] text-white font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
