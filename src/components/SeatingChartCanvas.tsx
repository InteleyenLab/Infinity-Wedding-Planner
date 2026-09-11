import React, { useState, useRef } from 'react';
import { 
  LayoutGrid, 
  Plus, 
  Trash2, 
  Users, 
  RotateCw, 
  RotateCcw,
  UserMinus, 
  CheckCircle2,
  Utensils,
  Music,
  Lightbulb,
  Cake,
  Wine,
  Camera,
  Heart,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Copy,
  Lock,
  Unlock,
  Sliders,
  Grid,
  FilePlus,
  FolderOpen,
  Printer,
  X
} from 'lucide-react';
import { TableItem, Guest, TableShape, LayoutPlan } from '../types';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

interface SeatingChartCanvasProps {
  tables: TableItem[];
  guests: Guest[];
  plans?: LayoutPlan[];
  activePlanId?: string;
  onUpdateTables: (tables: TableItem[]) => void;
  onUpdateGuest: (guest: Guest) => void;
  onUpdatePlans?: (plans: LayoutPlan[]) => void;
  onSelectPlanId?: (planId: string) => void;
}

export const SeatingChartCanvas: React.FC<SeatingChartCanvasProps> = ({
  tables,
  guests,
  plans = [],
  activePlanId,
  onUpdateTables,
  onUpdateGuest,
  onUpdatePlans,
  onSelectPlanId
}) => {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(tables[0]?.id || null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isNewPlanModalOpen, setIsNewPlanModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanType, setNewPlanType] = useState<LayoutPlan['type']>('reception');
  const [draggedGuestId, setDraggedGuestId] = useState<string | null>(null);
  
  // Canvas Zoom and Pan (Cuadrícula activa por defecto)
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [snapToGrid, setSnapToGrid] = useState<boolean>(true);

  // Dragging table state
  const [draggingTableId, setDraggingTableId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Rotating table interactive handle state
  const [rotatingTableId, setRotatingTableId] = useState<string | null>(null);
  const [rotateStartAngle, setRotateStartAngle] = useState<number>(0);
  const [initialTableRotation, setInitialTableRotation] = useState<number>(0);

  // Deletion modal state
  const [planToDelete, setPlanToDelete] = useState<LayoutPlan | null>(null);
  const [tableToDelete, setTableToDelete] = useState<TableItem | null>(null);
  
  const canvasRef = useRef<HTMLDivElement>(null);

  // New object form
  const [newObjName, setNewObjName] = useState('');
  const [newObjShape, setNewObjShape] = useState<TableShape>('round');
  const [newObjCapacity, setNewObjCapacity] = useState<number>(8);
  const [newObjCategory, setNewObjCategory] = useState<'tables' | 'production' | 'decor' | 'amenities'>('tables');

  // Selected table
  const activeTable = tables.find(t => t.id === selectedTableId);

  // Unseated guests
  const unseatedGuests = guests.filter(g => !g.tableId && g.rsvpStatus !== 'declined');

  // Active Plan Object
  const currentPlan = plans.find(p => p.id === activePlanId) || plans[0];

  // Mouse down on a table to drag
  const handleMouseDownTable = (e: React.MouseEvent, table: TableItem) => {
    if (table.isLocked) {
      setSelectedTableId(table.id);
      return;
    }
    e.stopPropagation();
    setSelectedTableId(table.id);
    setDraggingTableId(table.id);

    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setDragOffset({
        x: (e.clientX - rect.left) / zoomLevel - table.x,
        y: (e.clientY - rect.top) / zoomLevel - table.y
      });
    }
  };

  // Mouse down on rotate handle
  const handleMouseDownRotate = (e: React.MouseEvent, table: TableItem) => {
    e.stopPropagation();
    setRotatingTableId(table.id);
    setInitialTableRotation(table.rotation || 0);

    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const centerX = rect.left + (table.x + (table.width || 120) / 2) * zoomLevel;
      const centerY = rect.top + (table.y + (table.height || 120) / 2) * zoomLevel;
      const rad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      setRotateStartAngle((rad * 180) / Math.PI);
    }
  };

  // Canvas Mouse Move handler (for both dragging and 360° rotating)
  const handleMouseMoveCanvas = (e: React.MouseEvent) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();

    // 1. Handling interactive 360° rotation
    if (rotatingTableId) {
      const table = tables.find(t => t.id === rotatingTableId);
      if (!table) return;

      const centerX = rect.left + (table.x + (table.width || 120) / 2) * zoomLevel;
      const centerY = rect.top + (table.y + (table.height || 120) / 2) * zoomLevel;
      const currentRad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const currentDeg = (currentRad * 180) / Math.PI;
      const deltaAngle = currentDeg - rotateStartAngle;
      let newAngle = Math.round((initialTableRotation + deltaAngle) % 360);
      if (newAngle < 0) newAngle += 360;

      onUpdateTables(
        tables.map(t => t.id === rotatingTableId ? { ...t, rotation: newAngle } : t)
      );
      return;
    }

    // 2. Handling Dragging position
    if (draggingTableId) {
      let rawX = (e.clientX - rect.left) / zoomLevel - dragOffset.x;
      let rawY = (e.clientY - rect.top) / zoomLevel - dragOffset.y;

      if (snapToGrid) {
        rawX = Math.round(rawX / 20) * 20;
        rawY = Math.round(rawY / 20) * 20;
      }

      const clampedX = Math.max(10, Math.min(1200, rawX));
      const clampedY = Math.max(10, Math.min(900, rawY));

      onUpdateTables(
        tables.map(t => t.id === draggingTableId ? { ...t, x: clampedX, y: clampedY } : t)
      );
    }
  };

  // Canvas Mouse Up
  const handleMouseUpCanvas = () => {
    setDraggingTableId(null);
    setRotatingTableId(null);
  };

  // Rotate table by preset degrees
  const handleRotateDegrees = (tableId: string, delta: number) => {
    onUpdateTables(
      tables.map(t => {
        if (t.id === tableId) {
          const current = t.rotation || 0;
          let next = (current + delta) % 360;
          if (next < 0) next += 360;
          return { ...t, rotation: next };
        }
        return t;
      })
    );
  };

  // Toggle lock
  const handleToggleLock = (tableId: string) => {
    onUpdateTables(
      tables.map(t => t.id === tableId ? { ...t, isLocked: !t.isLocked } : t)
    );
  };

  // Duplicate Object
  const handleDuplicateTable = (table: TableItem) => {
    const newId = `t-${Date.now()}`;
    const duplicated: TableItem = {
      ...table,
      id: newId,
      name: `${table.name} (Copia)`,
      x: table.x + 40,
      y: table.y + 40,
      assignedGuestIds: []
    };
    onUpdateTables([...tables, duplicated]);
    setSelectedTableId(newId);
  };

  // Assign Guest to Table
  const handleAssignGuest = (guestId: string, tableId: string) => {
    const targetTable = tables.find(t => t.id === tableId);
    if (!targetTable) return;

    if (targetTable.capacity > 0 && targetTable.assignedGuestIds.length >= targetTable.capacity) {
      alert(`La mesa "${targetTable.name}" ha alcanzado su capacidad máxima (${targetTable.capacity} asientos).`);
      return;
    }

    // Remove from previous table if any
    const updatedTables = tables.map(t => {
      if (t.id === tableId) {
        if (!t.assignedGuestIds.includes(guestId)) {
          return { ...t, assignedGuestIds: [...t.assignedGuestIds, guestId] };
        }
      } else if (t.assignedGuestIds.includes(guestId)) {
        return { ...t, assignedGuestIds: t.assignedGuestIds.filter(id => id !== guestId) };
      }
      return t;
    });

    onUpdateTables(updatedTables);
    const guest = guests.find(g => g.id === guestId);
    if (guest) {
      onUpdateGuest({ ...guest, tableId });
    }
  };

  // Unassign Guest
  const handleUnassignGuest = (guestId: string) => {
    onUpdateTables(
      tables.map(t => ({
        ...t,
        assignedGuestIds: t.assignedGuestIds.filter(id => id !== guestId)
      }))
    );
    const guest = guests.find(g => g.id === guestId);
    if (guest) {
      onUpdateGuest({ ...guest, tableId: undefined });
    }
  };

  // Add new Object/Table
  const handleCreateObject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newObjName.trim()) return;

    let width = 120;
    let height = 120;

    if (newObjShape === 'imperial' || newObjShape === 'rectangular') {
      width = 220;
      height = 90;
    } else if (newObjShape === 'stage' || newObjShape === 'dance_floor') {
      width = 200;
      height = 130;
    } else if (newObjShape === 'dj_sound' || newObjShape === 'lighting_truss') {
      width = 130;
      height = 55;
    } else if (newObjShape === 'dessert_table' || newObjShape === 'bar') {
      width = 150;
      height = 60;
    } else if (newObjShape === 'floral_arch' || newObjShape === 'welcome_table') {
      width = 140;
      height = 50;
    }

    const newObj: TableItem = {
      id: `obj-${Date.now()}`,
      name: newObjName.trim(),
      shape: newObjShape,
      capacity: ['stage', 'dance_floor', 'dj_sound', 'lighting_truss', 'dessert_table', 'bar', 'floral_arch', 'photobooth', 'welcome_table'].includes(newObjShape) ? 0 : newObjCapacity,
      x: 350,
      y: 250,
      width,
      height,
      rotation: 0,
      assignedGuestIds: [],
      category: newObjCategory
    };

    onUpdateTables([...tables, newObj]);
    setSelectedTableId(newObj.id);
    setIsAddModalOpen(false);
    setNewObjName('');
  };

  // Plan Management
  const handleSwitchPlan = (planId: string) => {
    if (onSelectPlanId) {
      onSelectPlanId(planId);
    }
  };

  const handleCreateNewPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanName.trim()) return;

    const newPlanId = `plan-${Date.now()}`;
    const newPlan: LayoutPlan = {
      id: newPlanId,
      name: newPlanName.trim(),
      type: newPlanType,
      tables: [],
      createdAt: new Date().toISOString()
    };

    if (onUpdatePlans) {
      onUpdatePlans([...plans, newPlan]);
    }
    if (onSelectPlanId) {
      onSelectPlanId(newPlanId);
    }
    setIsNewPlanModalOpen(false);
    setNewPlanName('');
  };

  const handleDuplicateCurrentPlan = () => {
    if (!currentPlan) return;
    const newPlanId = `plan-${Date.now()}`;
    const duplicatedPlan: LayoutPlan = {
      ...currentPlan,
      id: newPlanId,
      name: `${currentPlan.name} (Copia)`,
      tables: JSON.parse(JSON.stringify(tables)),
      createdAt: new Date().toISOString()
    };

    if (onUpdatePlans) {
      onUpdatePlans([...plans, duplicatedPlan]);
    }
    if (onSelectPlanId) {
      onSelectPlanId(newPlanId);
    }
  };

  const handleDeleteCurrentPlan = () => {
    if (plans.length <= 1) {
      alert('Debe existir al menos un plano en la boda.');
      return;
    }
    const currentActiveId = activePlanId || currentPlan?.id;
    const targetPlan = plans.find(p => p.id === currentActiveId) || currentPlan;
    if (targetPlan) {
      setPlanToDelete(targetPlan);
    }
  };

  const confirmDeletePlan = () => {
    if (!planToDelete) return;
    const remainingPlans = plans.filter(p => p.id !== planToDelete.id);
    if (onUpdatePlans) {
      onUpdatePlans(remainingPlans);
    }
    const nextPlan = remainingPlans[0];
    if (nextPlan) {
      if (onSelectPlanId) {
        onSelectPlanId(nextPlan.id);
      }
      if (onUpdateTables && nextPlan.tables) {
        onUpdateTables(nextPlan.tables);
      }
    }
    setPlanToDelete(null);
  };

  // Delete Object
  const handleDeleteTable = (tableId: string) => {
    const target = tables.find(t => t.id === tableId);
    if (target) {
      setTableToDelete(target);
    }
  };

  const confirmDeleteTable = () => {
    if (!tableToDelete) return;
    tableToDelete.assignedGuestIds.forEach(gId => {
      const g = guests.find(guest => guest.id === gId);
      if (g) onUpdateGuest({ ...g, tableId: undefined });
    });
    onUpdateTables(tables.filter(t => t.id !== tableToDelete.id));
    if (selectedTableId === tableToDelete.id) {
      setSelectedTableId(null);
    }
    setTableToDelete(null);
  };

  // Render object visually on the canvas
  const renderObjectShape = (table: TableItem) => {
    const isSelected = selectedTableId === table.id;
    const isSpecialCategory = ['dj_sound', 'lighting_truss', 'stage', 'dance_floor', 'bar', 'dessert_table', 'floral_arch', 'photobooth', 'welcome_table', 'lounge'].includes(table.shape);
    const rotation = table.rotation || 0;

    return (
      <div
        key={table.id}
        onMouseDown={(e) => handleMouseDownTable(e, table)}
        style={{
          transform: `translate(${table.x}px, ${table.y}px) rotate(${rotation}deg)`,
          width: `${table.width || (table.shape === 'round' || table.shape === 'square' ? 120 : 180)}px`,
          height: `${table.height || (table.shape === 'round' || table.shape === 'square' ? 120 : 80)}px`,
          transformOrigin: 'center center'
        }}
        className={`absolute cursor-move select-none transition-shadow ${
          isSelected ? 'ring-2 ring-[#A07038] ring-offset-2 z-30 shadow-lg' : 'z-10 hover:shadow-md'
        } ${table.isLocked ? 'cursor-not-allowed opacity-90' : ''}`}
      >
        {/* Visual object rendering */}
        <div className={`w-full h-full flex flex-col items-center justify-center text-center p-2 transition-all ${
          table.shape === 'round'
            ? 'rounded-full bg-[#FAF6F0] border-2 border-[#A07038]'
            : table.shape === 'dessert_table'
            ? 'rounded-2xl bg-[#FFF6E9] border-2 border-[#D9A86C]'
            : table.shape === 'dj_sound'
            ? 'rounded-xl bg-[#241C16] text-[#FAF6F0] border-2 border-[#A07038]'
            : table.shape === 'lighting_truss'
            ? 'rounded-lg bg-[#2E241E] text-[#D9A86C] border-2 border-[#D9A86C]'
            : table.shape === 'stage'
            ? 'rounded-2xl bg-[#3D2E22] text-[#FAF6F0] border-2 border-[#8C6621]'
            : table.shape === 'dance_floor'
            ? 'rounded-2xl bg-[#EFE8DE] border-2 border-dashed border-[#A07038]'
            : table.shape === 'bar'
            ? 'rounded-2xl bg-[#EBE0D0] border-2 border-[#8C5E2E]'
            : table.shape === 'floral_arch'
            ? 'rounded-full bg-[#FAF0E6] border-2 border-[#3A7D44]'
            : table.shape === 'lounge'
            ? 'rounded-2xl bg-[#FAF6F0] border-2 border-[#C2AD96]'
            : 'rounded-2xl bg-[#FAF6F0] border-2 border-[#A07038]'
        }`}>
          {/* Object Icon or Badge */}
          {table.shape === 'dessert_table' && <Cake className="w-4 h-4 text-[#A07038] mb-0.5" />}
          {table.shape === 'dj_sound' && <Music className="w-4 h-4 text-[#D9A86C] mb-0.5" />}
          {table.shape === 'lighting_truss' && <Lightbulb className="w-4 h-4 text-[#D9A86C] mb-0.5" />}
          {table.shape === 'stage' && <Music className="w-4 h-4 text-[#FAF6F0] mb-0.5" />}
          {table.shape === 'bar' && <Wine className="w-4 h-4 text-[#8C5E2E] mb-0.5" />}
          {table.shape === 'floral_arch' && <Heart className="w-4 h-4 text-[#3A7D44] mb-0.5" />}

          <span className={`text-[11px] font-bold leading-tight line-clamp-2 px-1 ${
            ['dj_sound', 'stage', 'lighting_truss'].includes(table.shape) ? 'text-[#FAF6F0]' : 'text-[#2E241E]'
          }`}>
            {table.name}
          </span>

          {!isSpecialCategory && (
            <span className="text-[10px] font-semibold text-[#8C5E2E] mt-0.5">
              {table.assignedGuestIds.length}/{table.capacity} pax
            </span>
          )}

          {/* Locked Badge */}
          {table.isLocked && (
            <div className="absolute top-1 right-1 p-0.5 rounded-full bg-black/40 text-white">
              <Lock className="w-2.5 h-2.5" />
            </div>
          )}

          {/* 360° Rotation Angle Visual Badge */}
          {rotation > 0 && (
            <div className="absolute bottom-1 right-1 text-[8px] font-mono px-1 py-0.2 rounded-xs bg-black/20 text-[#2E241E]">
              {rotation}°
            </div>
          )}
        </div>

        {/* Interactive 360° Rotate Handle on Selection */}
        {isSelected && !table.isLocked && (
          <div
            onMouseDown={(e) => handleMouseDownRotate(e, table)}
            title="Arrastra para rotar 360°"
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#A07038] text-white flex items-center justify-center cursor-grab active:cursor-grabbing shadow-md border-2 border-white z-40 hover:scale-110 transition-transform"
          >
            <RotateCw className="w-3 h-3" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Multi-Plan Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-natural-title font-bold text-[#2E241E] flex items-center gap-2">
            <LayoutGrid className="w-6 h-6 text-[#A07038]" />
            Diseñador de Planos 2D & Producción
          </h1>
          <p className="text-xs sm:text-sm text-[#7D6B5E] mt-0.5">
            Crea y gestiona múltiples planos de la boda con rotación interactiva 360° y equipamiento de producción.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Plan Selector Dropdown / Pills */}
          <div className="flex items-center bg-[#FAF6F0] border border-[#D6C4B0] rounded-2xl p-1.5 shadow-2xs gap-1.5">
            <FolderOpen className="w-3.5 h-3.5 text-[#A07038] ml-1" />
            <select
              value={activePlanId || currentPlan?.id}
              onChange={(e) => handleSwitchPlan(e.target.value)}
              className="bg-transparent text-xs font-bold text-[#2E241E] focus:outline-hidden pr-2 cursor-pointer"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>

            <button
              onClick={() => setIsNewPlanModalOpen(true)}
              className="p-1 rounded-lg text-[#5C4838] hover:text-[#A07038] hover:bg-[#EADFCF] transition-colors"
              title="Crear Nuevo Plano"
            >
              <FilePlus className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleDuplicateCurrentPlan}
              className="p-1 rounded-lg text-[#5C4838] hover:text-[#A07038] hover:bg-[#EADFCF] transition-colors"
              title="Duplicar Plano Actual"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>

            {plans.length > 1 && (
              <button
                onClick={handleDeleteCurrentPlan}
                className="p-1 rounded-lg text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors"
                title="Eliminar Plano Actual"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            id="btn-print-seating-plan"
            type="button"
            onClick={() => setIsPrintModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#F2E8DC] border border-[#D6C4B0] text-xs font-semibold text-[#5C4838] shadow-2xs transition-colors cursor-pointer"
            title="Imprimir Plano y Distribución para el montaje físico"
          >
            <Printer className="w-3.5 h-3.5 text-[#A07038]" />
            <span>Imprimir Plano</span>
          </button>

          <button
            id="btn-add-table-object"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Añadir Mesa / Elemento
          </button>
        </div>
      </div>

      {/* Main Canvas + Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Interactive 2D Canvas */}
        <div className="lg:col-span-8 space-y-2">
          {/* Canvas Controls Bar */}
          <div className="flex items-center justify-between px-2 text-xs text-[#7D6B5E]">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#2E241E]">
                {currentPlan?.name || 'Plano de Montaje'}
              </span>
              <button
                onClick={() => setSnapToGrid(!snapToGrid)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] transition-colors cursor-pointer ${
                  snapToGrid ? 'bg-[#EADFCF] border-[#A07038] text-[#5C4028] font-bold' : 'border-[#D6C4B0] text-[#7D6B5E]'
                }`}
              >
                <Grid className="w-3 h-3" />
                Cuadrícula {snapToGrid ? '(Activa)' : '(Inactiva)'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel(Math.max(0.5, Number((zoomLevel - 0.1).toFixed(1))))}
                className="p-1.5 rounded-lg border border-[#D6C4B0] bg-[#FAF6F0] hover:bg-[#EADFCF] text-[#5C4838] transition-colors cursor-pointer"
                title="Alejar"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-xs font-semibold w-12 text-center text-[#2E241E]">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={() => setZoomLevel(Math.min(1.8, Number((zoomLevel + 0.1).toFixed(1))))}
                className="p-1.5 rounded-lg border border-[#D6C4B0] bg-[#FAF6F0] hover:bg-[#EADFCF] text-[#5C4838] transition-colors cursor-pointer"
                title="Acercar"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[#D6C4B0] bg-[#FAF6F0] hover:bg-[#EADFCF] text-[#5C4838] text-[11px] font-semibold transition-colors cursor-pointer"
                title="Restablecer a 100% / Maximizar vista"
              >
                <Maximize2 className="w-3 h-3" />
                <span>100%</span>
              </button>
            </div>
          </div>

          {/* Interactive Canvas Board */}
          <div
            className="relative w-full h-[600px] bg-[#FAF6F0] rounded-3xl border-2 border-[#D6C4B0] overflow-auto shadow-inner select-none"
          >
            <div
              ref={canvasRef}
              onMouseMove={handleMouseMoveCanvas}
              onMouseUp={handleMouseUpCanvas}
              onMouseLeave={handleMouseUpCanvas}
              className="relative min-w-[1300px] min-h-[900px] w-full h-full cursor-crosshair origin-top-left transition-transform duration-100"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'top left',
                backgroundImage: snapToGrid 
                  ? 'radial-gradient(#C2AD96 1.5px, transparent 1.5px), linear-gradient(to right, #EFE8DE 1px, transparent 1px), linear-gradient(to bottom, #EFE8DE 1px, transparent 1px)' 
                  : 'none',
                backgroundSize: '20px 20px, 100px 100px, 100px 100px'
              }}
            >
              {/* Background Venue Orientation Hint */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-[#EADFCF]/80 border border-[#D6C4B0] text-[11px] uppercase tracking-widest text-[#7D6B5E] font-bold pointer-events-none shadow-2xs">
                FRENTE AL MAR CARIBE • ATARDECER • HOTEL LAS AMÉRICAS
              </div>

              {/* Rendered Tables and Equipment */}
              {tables.map(renderObjectShape)}
            </div>
          </div>
        </div>

        {/* Right Side: Object Inspector & Guests Assignment */}
        <div className="lg:col-span-4 space-y-4">
          {/* Active Table Details Inspector */}
          {activeTable ? (
            <div className="bg-[#FAF6F0] p-5 rounded-3xl border border-[#D6C4B0] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
                <div>
                  <h3 className="font-natural-title font-bold text-base text-[#2E241E]">
                    {activeTable.name}
                  </h3>
                  <span className="text-[11px] text-[#7D6B5E]">
                    {activeTable.capacity > 0 ? `Capacidad: ${activeTable.assignedGuestIds.length} de ${activeTable.capacity} puestos` : 'Elemento de Producción / Decoración'}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleToggleLock(activeTable.id)}
                    className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                      activeTable.isLocked ? 'bg-[#2E241E] text-white border-black' : 'border-[#D6C4B0] text-[#7D6B5E] hover:bg-[#EADFCF]'
                    }`}
                    title={activeTable.isLocked ? 'Desbloquear posición' : 'Bloquear posición'}
                  >
                    {activeTable.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => handleDuplicateTable(activeTable)}
                    className="p-1.5 rounded-lg border border-[#D6C4B0] text-[#7D6B5E] hover:text-[#A07038] hover:bg-[#EADFCF] cursor-pointer"
                    title="Duplicar elemento"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDeleteTable(activeTable.id)}
                    className="p-1.5 rounded-lg border border-[#D6C4B0] text-[#9C3D3D] hover:bg-[#FBEAEB] cursor-pointer"
                    title="Eliminar elemento"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Element Dimensions Resizer */}
              <div className="p-3.5 bg-white rounded-2xl border border-[#E6DCce] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#5C4838]">
                  <span className="flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-[#A07038]" />
                    Dimensiones & Tamaño:
                  </span>
                  <span className="font-mono font-bold text-[#A07038] text-xs">
                    {activeTable.width || 120}px × {activeTable.height || 120}px
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-[#7D6B5E] mb-1">Ancho (px):</label>
                    <input
                      type="number"
                      min="50"
                      max="600"
                      step="10"
                      value={activeTable.width || (activeTable.shape === 'round' || activeTable.shape === 'square' ? 120 : 180)}
                      onChange={(e) => {
                        const w = Math.max(50, Number(e.target.value));
                        onUpdateTables(
                          tables.map(t => t.id === activeTable.id ? { ...t, width: w } : t)
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#7D6B5E] mb-1">Largo / Alto (px):</label>
                    <input
                      type="number"
                      min="40"
                      max="600"
                      step="10"
                      value={activeTable.height || (activeTable.shape === 'round' || activeTable.shape === 'square' ? 120 : 80)}
                      onChange={(e) => {
                        const h = Math.max(40, Number(e.target.value));
                        onUpdateTables(
                          tables.map(t => t.id === activeTable.id ? { ...t, height: h } : t)
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                    />
                  </div>
                </div>

                {/* Quick Size Presets */}
                <div className="flex items-center justify-between gap-1 pt-1">
                  {[
                    { label: 'Compacto', w: 90, h: 90 },
                    { label: 'Estándar', w: 130, h: 130 },
                    { label: 'Amplio', w: 200, h: 90 },
                    { label: 'Grande', w: 280, h: 140 }
                  ].map((preset, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => {
                        onUpdateTables(
                          tables.map(t => t.id === activeTable.id ? { ...t, width: preset.w, height: preset.h } : t)
                        );
                      }}
                      className="flex-1 py-1 text-[10px] font-bold rounded-lg bg-[#FAF6F0] border border-[#D6C4B0] hover:bg-[#EADFCF] text-[#5C4838] transition-colors cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 360° Quick Rotation Slider / Buttons */}
              <div className="p-3 bg-white rounded-2xl border border-[#E6DCce] space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#5C4838]">
                  <span>Rotación 360°:</span>
                  <span className="font-mono text-[#A07038]">{activeTable.rotation || 0}°</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="360"
                  value={activeTable.rotation || 0}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateTables(
                      tables.map(t => t.id === activeTable.id ? { ...t, rotation: val } : t)
                    );
                  }}
                  className="w-full accent-[#A07038] cursor-pointer"
                />

                <div className="flex justify-between gap-1 pt-1">
                  {[0, 45, 90, 180, 270].map(deg => (
                    <button
                      key={deg}
                      onClick={() => handleRotateDegrees(activeTable.id, deg - (activeTable.rotation || 0))}
                      className="px-2 py-0.5 text-[10px] rounded-md bg-[#FAF6F0] border border-[#D6C4B0] hover:bg-[#EADFCF] text-[#5C4838]"
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              {/* Seated Guests in this Table */}
              {activeTable.capacity > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#5C4838] block">
                    Invitados en esta mesa ({activeTable.assignedGuestIds.length}):
                  </span>

                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {activeTable.assignedGuestIds.length === 0 ? (
                      <p className="text-xs text-[#7D6B5E] italic bg-white p-3 rounded-xl border border-[#E6DCce] text-center">
                        Mesa vacía. Asigna invitados desde la lista inferior.
                      </p>
                    ) : (
                      activeTable.assignedGuestIds.map(gId => {
                        const g = guests.find(guest => guest.id === gId);
                        if (!g) return null;

                        return (
                          <div
                            key={g.id}
                            className="flex items-center justify-between p-2 rounded-xl bg-white border border-[#E6DCce] text-xs"
                          >
                            <div>
                              <span className="font-semibold text-[#2E241E]">{g.firstName} {g.lastName}</span>
                              <span className="text-[10px] text-[#7D6B5E] block">{g.group}</span>
                            </div>
                            <button
                              onClick={() => handleUnassignGuest(g.id)}
                              className="p-1 rounded-md text-[#9C3D3D] hover:bg-[#FBEAEB]"
                              title="Desasignar asiento"
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#D6C4B0] text-center text-xs text-[#7D6B5E]">
              Selecciona una mesa o elemento del plano para ver sus detalles.
            </div>
          )}

          {/* Unseated Guests Pool */}
          <div className="bg-[#FAF6F0] p-5 rounded-3xl border border-[#D6C4B0] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-natural-title font-bold text-sm text-[#2E241E] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#A07038]" />
                Invitados Sin Asiento ({unseatedGuests.length})
              </h3>
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {unseatedGuests.length === 0 ? (
                <p className="text-xs text-[#3A7D44] bg-[#E8F4EC] p-3 rounded-xl border border-[#BDE0C7] text-center font-medium">
                  ✓ ¡Todos los invitados han sido ubicados en las mesas!
                </p>
              ) : (
                unseatedGuests.map(g => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between p-2 rounded-xl bg-white border border-[#E6DCce] text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[#2E241E]">{g.firstName} {g.lastName}</div>
                      <div className="text-[10px] text-[#7D6B5E]">{g.group}</div>
                    </div>

                    {activeTable && activeTable.capacity > 0 && (
                      <button
                        onClick={() => handleAssignGuest(g.id, activeTable.id)}
                        disabled={activeTable.assignedGuestIds.length >= activeTable.capacity}
                        className="px-2.5 py-1 rounded-lg bg-[#A07038] hover:bg-[#8C5E2E] disabled:bg-[#D6C4B0] text-white text-[11px] font-semibold transition-colors"
                      >
                        Sentar aquí
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Add New Table or Production Equipment */}
      {isAddModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-md rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
              <h3 className="text-lg font-natural-title font-bold text-[#2E241E]">
                Añadir Mesa o Equipamiento
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateObject} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Nombre o Identificador *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Mesa 5 - Atardecer Caribeño"
                  value={newObjName}
                  onChange={(e) => setNewObjName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Tipo de Elemento / Mobiliario</label>
                <select
                  value={newObjShape}
                  onChange={(e) => setNewObjShape(e.target.value as TableShape)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                >
                  <optgroup label="Mesas de Banquete">
                    <option value="round">Mesa Redonda (6 a 10 pax)</option>
                    <option value="imperial">Mesa Imperial / Presidencial (8 a 16 pax)</option>
                    <option value="rectangular">Mesa Rectangular Familiar</option>
                    <option value="square">Mesa Cuadrada</option>
                    <option value="sweetheart">Mesa Romántica de Novios (2 pax)</option>
                  </optgroup>
                  <optgroup label="Producción & Sonido">
                    <option value="dj_sound">Cabina DJ & Sonido Line Array</option>
                    <option value="lighting_truss">Truss de Iluminación Robótica</option>
                    <option value="stage">Tarima Orquesta & Músicos</option>
                    <option value="dance_floor">Pista de Baile Central</option>
                  </optgroup>
                  <optgroup label="Zonas de Experiencia">
                    <option value="dessert_table">Mesa de Postres & Torta Nupcial</option>
                    <option value="bar">Barra Premium de Coctelería</option>
                    <option value="lounge">Salas Lounge & Mobiliario Rattan</option>
                    <option value="floral_arch">Arco Floral / Altar en Playa</option>
                    <option value="photobooth">Photocall & Set de Fotos</option>
                    <option value="welcome_table">Estación de Coco & Bienvenida</option>
                  </optgroup>
                </select>
              </div>

              {!['dj_sound', 'lighting_truss', 'stage', 'dance_floor', 'dessert_table', 'bar', 'floral_arch', 'photobooth', 'welcome_table'].includes(newObjShape) && (
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Capacidad de Comensales</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={newObjCapacity}
                    onChange={(e) => setNewObjCapacity(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D6C4B0]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] text-white hover:bg-[#8C5E2E] cursor-pointer shadow-xs"
                >
                  Añadir al Plano
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create New Plan */}
      {isNewPlanModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsNewPlanModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-md rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
              <h3 className="text-lg font-natural-title font-bold text-[#2E241E]">
                Crear Nuevo Plano de Distribución
              </h3>
              <button
                type="button"
                onClick={() => setIsNewPlanModalOpen(false)}
                className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewPlan} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Nombre del Plano *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Ceremonia en Jardines Coloniales"
                  value={newPlanName}
                  onChange={(e) => setNewPlanName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Tipo de Ambiente</label>
                <select
                  value={newPlanType}
                  onChange={(e) => setNewPlanType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                >
                  <option value="ceremony">Ceremonia (Altar y Silletería)</option>
                  <option value="reception">Banquete & Salón Principal</option>
                  <option value="cocktail">Cóctel & Lounge Exterior</option>
                  <option value="party">Fiesta & Pista de Baile</option>
                  <option value="custom">Distribución Personalizada</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D6C4B0]">
                <button
                  type="button"
                  onClick={() => setIsNewPlanModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] text-white hover:bg-[#8C5E2E] cursor-pointer shadow-xs"
                >
                  Crear Plano
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Print Plano 2D & Seating Chart Breakdown */}
      {isPrintModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 print:p-0 print:bg-white print:static"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsPrintModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-4xl rounded-3xl border border-[#D6C4B0] p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto print:max-h-none print:border-none print:shadow-none print:p-4 text-[#2E241E] animate-in zoom-in-95 duration-150"
          >
            {/* Header / Actions */}
            <div className="flex items-center justify-between border-b border-[#E6DCce] pb-4 print:pb-2">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#A07038] block">
                  Infinity Wedding Planner • Hoja de Montaje & Distribución
                </span>
                <h2 className="text-xl font-bold text-[#2E241E]">
                  {currentPlan?.name || 'Plano de Montaje General'}
                </h2>
                <p className="text-xs text-[#7D6B5E]">
                  Hotel Las Américas Resort • Cartagena de Indias
                </p>
              </div>

              <div className="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir Documento</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPrintModalOpen(false)}
                  className="p-2 rounded-xl text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Print Summary Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0]">
                <span className="text-[10px] text-[#7D6B5E] block font-medium">Total Elementos:</span>
                <span className="text-base font-bold text-[#2E241E]">{tables.length}</span>
              </div>
              <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0]">
                <span className="text-[10px] text-[#7D6B5E] block font-medium">Mesas de Banquete:</span>
                <span className="text-base font-bold text-[#2E241E]">
                  {tables.filter(t => t.capacity > 0).length}
                </span>
              </div>
              <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0]">
                <span className="text-[10px] text-[#7D6B5E] block font-medium">Invitados Ubicados:</span>
                <span className="text-base font-bold text-[#3A7D44]">
                  {guests.filter(g => g.tableId).length} / {guests.length}
                </span>
              </div>
              <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0]">
                <span className="text-[10px] text-[#7D6B5E] block font-medium">Equipos de Producción:</span>
                <span className="text-base font-bold text-[#8C5E2E]">
                  {tables.filter(t => t.capacity === 0).length}
                </span>
              </div>
            </div>

            {/* Tables & Seated Guests Breakdown */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#2E241E] border-b border-[#E6DCce] pb-2">
                Desglose de Mesas & Lista de Asignación de Comensales
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tables.filter(t => t.capacity > 0).map((tbl) => {
                  const seated = tbl.assignedGuestIds.map(gId => guests.find(g => g.id === gId)).filter(Boolean);
                  return (
                    <div key={tbl.id} className="p-3.5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] text-xs space-y-2">
                      <div className="flex items-center justify-between font-bold text-[#2E241E] border-b border-[#E6DCce] pb-1.5">
                        <span>{tbl.name}</span>
                        <span className="text-[#A07038] font-mono">
                          {tbl.assignedGuestIds.length} / {tbl.capacity} Pax
                        </span>
                      </div>

                      {seated.length === 0 ? (
                        <p className="text-[11px] text-[#7D6B5E] italic">Sin invitados asignados</p>
                      ) : (
                        <ul className="space-y-1 text-[11px]">
                          {seated.map((g, idx) => (
                            <li key={g!.id} className="flex items-center justify-between text-[#4A3B2C]">
                              <span>{idx + 1}. {g!.firstName} {g!.lastName}</span>
                              {g!.dietaryRequirements && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-900 font-semibold">
                                  {g!.dietaryRequirements}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Production & Amenities Equipment */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-[#2E241E] border-b border-[#E6DCce] pb-2">
                Equipamiento de Producción, Música & Puntos Clave
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {tables.filter(t => t.capacity === 0).map((prod) => (
                  <div key={prod.id} className="p-2.5 bg-stone-100 rounded-xl border border-stone-300 flex items-center justify-between">
                    <span className="font-semibold text-stone-800">{prod.name}</span>
                    <span className="text-[10px] text-stone-500">{prod.width || 120}×{prod.height || 80}px</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Signatures for Captains */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#E6DCce] text-center text-xs text-[#7D6B5E]">
              <div>
                <div className="border-b border-stone-400 w-48 mx-auto mb-1"></div>
                <span>Firma Wedding Planner / Producción</span>
              </div>
              <div>
                <div className="border-b border-stone-400 w-48 mx-auto mb-1"></div>
                <span>Firma Capitán de Banquetes / Hotel</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plan Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!planToDelete}
        onClose={() => setPlanToDelete(null)}
        onConfirm={confirmDeletePlan}
        title="¿Eliminar este plano de montaje?"
        message="Se eliminará la distribución configurada en este plano. Esta acción no se puede deshacer."
        itemName={planToDelete ? `Plano: ${planToDelete.name}` : undefined}
        confirmButtonText="Eliminar Plano"
      />

      {/* Table / Object Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!tableToDelete}
        onClose={() => setTableToDelete(null)}
        onConfirm={confirmDeleteTable}
        title="¿Eliminar este elemento del plano?"
        message="Los invitados asignados a esta mesa quedarán en estado 'Sin Asignar'."
        itemName={tableToDelete ? `Elemento: ${tableToDelete.name} (${tableToDelete.capacity} puestos)` : undefined}
        confirmButtonText="Eliminar Elemento"
      />
    </div>
  );
};
