import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  itemName?: string;
  confirmButtonText?: string;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = '¿Estás seguro de eliminar este registro?',
  message = 'Esta acción eliminará el elemento seleccionado de forma inmediata.',
  itemName,
  confirmButtonText = 'Eliminar Definitivamente'
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF6F0] w-full max-w-md rounded-3xl border-2 border-[#D6C4B0] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 text-[#2E241E]"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FBEAEB] border border-[#F2C2C2] flex items-center justify-center text-[#9C3D3D] shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#9C3D3D]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#2E241E] leading-snug">
                {title}
              </h3>
              <p className="text-xs text-[#7D6B5E] mt-0.5">
                Confirmación de seguridad
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {itemName && (
          <div className="p-3 bg-white rounded-2xl border border-[#D6C4B0] text-xs font-semibold text-[#5C4838] flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-[#9C3D3D] shrink-0" />
            <span className="truncate">{itemName}</span>
          </div>
        )}

        <p className="text-xs text-[#5C4838] leading-relaxed">
          {message}
        </p>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#E6DCce]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-[#9C3D3D] hover:bg-[#802F2F] text-white shadow-xs transition-colors cursor-pointer active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};
