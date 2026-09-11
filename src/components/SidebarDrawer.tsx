import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Grid3X3, 
  CircleDollarSign, 
  Clock, 
  CheckSquare, 
  Store, 
  Globe, 
  FileText, 
  Settings, 
  Coins, 
  X, 
  Sparkles,
  Calendar,
  MapPin,
  Heart,
  Save,
  RotateCcw,
  Download,
  Flame,
  Radio,
  ArrowLeft,
  FolderKanban
} from 'lucide-react';
import { WeddingDetails, CurrencyCode } from '../types';
import { CURRENCIES } from '../utils/currency';
import { initialWeddingDetails } from '../data/initialData';

export type NavTab = 
  | 'dashboard' 
  | 'guests' 
  | 'seating' 
  | 'budget' 
  | 'timeline' 
  | 'checklist' 
  | 'vendors' 
  | 'portal';

interface SidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  details?: WeddingDetails;
  onUpdateDetails: (details: WeddingDetails) => void;
  onUpdateCurrency: (currency: CurrencyCode) => void;
  onOpenLiveDay: () => void;
  onOpenAI: () => void;
  onResetData: () => void;
  onExportBackup: () => void;
  onBackToProjects?: () => void;
  projectsCount?: number;
}

export const SidebarDrawer: React.FC<SidebarDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  details: propDetails,
  onUpdateDetails,
  onUpdateCurrency,
  onOpenLiveDay,
  onOpenAI,
  onResetData,
  onExportBackup,
  onBackToProjects,
  projectsCount = 0
}) => {
  const details = propDetails || initialWeddingDetails;
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [configForm, setConfigForm] = useState<WeddingDetails>(details);

  React.useEffect(() => {
    if (propDetails) {
      setConfigForm(propDetails);
    }
  }, [propDetails]);

  const navItems: { id: NavTab; label: string; icon: React.FC<{ className?: string }>; description: string }[] = [
    { 
      id: 'dashboard', 
      label: 'Resumen General', 
      icon: LayoutDashboard,
      description: 'Vista ejecutiva y métricas de la boda'
    },
    { 
      id: 'guests', 
      label: 'Lista de Invitados & RSVP', 
      icon: Users,
      description: 'Confirmaciones, dietas y WhatsApp'
    },
    { 
      id: 'seating', 
      label: 'Planos 2D & Producción', 
      icon: Grid3X3,
      description: 'Ceremonia, banquete y pista 360°'
    },
    { 
      id: 'budget', 
      label: 'Presupuesto & Pagos', 
      icon: CircleDollarSign,
      description: 'Control de partidas, abonos y saldos'
    },
    { 
      id: 'timeline', 
      label: 'Minutero del Día D', 
      icon: Clock,
      description: 'Cronograma y modo director en vivo'
    },
    { 
      id: 'checklist', 
      label: 'Tareas & Checklist', 
      icon: CheckSquare,
      description: 'Planificación mes a mes'
    },
    { 
      id: 'vendors', 
      label: 'Proveedores y Contratos', 
      icon: Store,
      description: 'Gestión contractual, catálogo y recibos'
    },
    { 
      id: 'portal', 
      label: 'Portal Web de Invitados', 
      icon: Globe,
      description: 'Página web pública y confirmaciones'
    }
  ];

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateDetails(configForm);
    setIsConfigOpen(false);
  };

  const handleNavClick = (tabId: NavTab) => {
    onSelectTab(tabId);
    onClose();
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer Container (Sliding from Left) */}
      <aside
        id="sidebar-navigation-drawer"
        className={`fixed top-0 left-0 z-50 h-full w-full max-w-sm sm:max-w-md bg-[#241C16] text-[#FAF6F0] shadow-2xl border-r border-[#4A3B2C] transform transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#3D2E20] flex items-center justify-between bg-[#1D1611]">
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#D9A86C] font-semibold block">
              Menú de Módulos
            </span>
            <h2 className="text-base font-natural-title font-bold text-[#FAF6F0] leading-tight">
              {details.coupleName1} & {details.coupleName2}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#B3A090] hover:text-white hover:bg-[#3D2E20] transition-colors cursor-pointer"
            title="Cerrar Menú"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 px-4 py-4 space-y-3">
          
          {/* TAREA 2: Botón Reubicado "Volver a Mis Proyectos" */}
          {onBackToProjects && (
            <div className="pb-3 border-b border-[#3D2E20]">
              <button
                id="drawer-btn-back-to-projects"
                type="button"
                onClick={() => {
                  onClose();
                  onBackToProjects();
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#2E2218] hover:bg-[#3D2E22] text-[#FAF6F0] border border-[#5C4533] shadow-xs transition-all duration-200 group active:scale-98 cursor-pointer"
                title="Regresar al Selector de Bodas & Proyectos"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#A07038]/20 text-[#D9A86C] group-hover:bg-[#A07038] group-hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-bold text-[#FAF6F0] block leading-tight">
                      Volver a Mis Proyectos
                    </span>
                    <span className="text-[10px] text-[#A39080] block">
                      Selector y lista de bodas
                    </span>
                  </div>
                </div>

                {projectsCount > 0 && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#A07038]/30 text-[#D9A86C] font-mono font-bold border border-[#A07038]/40">
                    {projectsCount} {projectsCount === 1 ? 'boda' : 'bodas'}
                  </span>
                )}
              </button>
            </div>
          )}

          <div>
            <span className="px-3 text-[10px] uppercase font-bold tracking-wider text-[#A39080] block mb-2">
              Módulos de Planificación
            </span>

            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-left transition-all group ${
                      isActive 
                        ? 'bg-[#A07038] text-white shadow-md font-semibold' 
                        : 'text-[#D6C7B8] hover:bg-[#33261B] hover:text-[#FAF6F0]'
                    }`}
                  >
                    <div className={`p-2 rounded-xl transition-colors ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-[#2E2218] text-[#D9A86C] group-hover:bg-[#A07038]/20 group-hover:text-[#D9A86C]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-sm truncate font-medium">{item.label}</div>
                      <div className={`text-[10px] truncate ${isActive ? 'text-white/80' : 'text-[#8E7E70]'}`}>
                        {item.description}
                      </div>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Special Action: Modo Día D Live */}
          <div className="pt-3 pb-1">
            <button
              onClick={() => {
                onOpenLiveDay();
                onClose();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-[#A07038]/30 to-[#8C5E2E]/20 border border-[#A07038]/40 text-[#D9A86C] hover:bg-[#A07038]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Radio className="w-4 h-4 text-[#D9A86C] animate-pulse" />
                <span className="text-xs font-semibold">Modo Minutero Día D en Vivo</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#A07038] text-white font-bold">
                DIRECTOR
              </span>
            </button>
          </div>
        </div>

        {/* Footer note */}
        <div className="p-4 border-t border-[#3D2E20] bg-[#1D1611] text-center">
          <p className="text-[11px] text-[#A39080] font-medium">
            Infinity Wedding Planner • Cartagena de Indias
          </p>
          <p className="text-[9px] text-[#6E5D50] mt-0.5">
            Las opciones de moneda, configuración y respaldo se gestionan en la barra superior.
          </p>
        </div>
      </aside>

      {/* Wedding Configuration Modal */}
      {isConfigOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsConfigOpen(false);
            }
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-lg rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto text-[#2E241E] animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#A07038]" />
                <h3 className="text-lg font-natural-title font-bold text-[#2E241E]">
                  Configuración de la Boda en Cartagena
                </h3>
              </div>
              <button
                onClick={() => setIsConfigOpen(false)}
                className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveConfig} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#5C4838] mb-1">Nombre Novia / Pareja 1</label>
                  <input
                    type="text"
                    required
                    value={configForm.coupleName1}
                    onChange={(e) => setConfigForm({ ...configForm, coupleName1: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#5C4838] mb-1">Nombre Novio / Pareja 2</label>
                  <input
                    type="text"
                    required
                    value={configForm.coupleName2}
                    onChange={(e) => setConfigForm({ ...configForm, coupleName2: e.target.value })}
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
                    value={configForm.weddingDate}
                    onChange={(e) => setConfigForm({ ...configForm, weddingDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#5C4838] mb-1">Hora de Inicio</label>
                  <input
                    type="time"
                    required
                    value={configForm.weddingTime}
                    onChange={(e) => setConfigForm({ ...configForm, weddingTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#5C4838] mb-1">Locación / Resort Principal</label>
                <input
                  type="text"
                  required
                  value={configForm.venueName}
                  onChange={(e) => setConfigForm({ ...configForm, venueName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#5C4838] mb-1">Dirección y Ciudad</label>
                <input
                  type="text"
                  value={configForm.venueAddress}
                  onChange={(e) => setConfigForm({ ...configForm, venueAddress: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#5C4838] mb-1">Meta de Presupuesto ({configForm.currency})</label>
                  <input
                    type="number"
                    min={0}
                    value={configForm.totalBudgetGoal}
                    onChange={(e) => setConfigForm({ ...configForm, totalBudgetGoal: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038] font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#5C4838] mb-1">Código de Vestimenta (Dress Code)</label>
                  <input
                    type="text"
                    value={configForm.dressCode}
                    onChange={(e) => setConfigForm({ ...configForm, dressCode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-[#E6DCce]">
                <button
                  type="button"
                  onClick={onResetData}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D6C4B0] text-[#9C3D3D] hover:bg-[#FBEAEB] text-xs font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restablecer Demo
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConfigOpen(false)}
                    className="px-4 py-2 rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A07038] text-white hover:bg-[#8C5E2E] font-semibold"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Guardar Cambios
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
