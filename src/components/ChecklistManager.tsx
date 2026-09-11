import React, { useState } from 'react';
import { 
  CheckSquare, 
  Plus, 
  Search, 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Edit3, 
  Clock, 
  User, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { ChecklistTask, TaskTimeframe, TaskPriority } from '../types';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

interface ChecklistManagerProps {
  tasks: ChecklistTask[];
  onAddTask: (task: ChecklistTask) => void;
  onUpdateTask: (task: ChecklistTask) => void;
  onDeleteTask: (id: string) => void;
  onOpenAI: () => void;
}

export const ChecklistManager: React.FC<ChecklistManagerProps> = ({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onOpenAI
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('all');
  const [selectedAssignee, setSelectedAssignee] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<ChecklistTask | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<ChecklistTask | null>(null);

  const defaultTask: Omit<ChecklistTask, 'id'> = {
    title: '',
    description: '',
    timeframe: '3-5_months',
    priority: 'medium',
    assignedTo: 'Ambos',
    dueDate: new Date().toISOString().slice(0, 10),
    isCompleted: false,
    category: 'Logística'
  };

  const [formData, setFormData] = useState<Omit<ChecklistTask, 'id'>>(defaultTask);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const timeframeLabels: Record<TaskTimeframe, string> = {
    '12+_months': '12+ Meses Antes',
    '9-11_months': '9 a 11 Meses Antes',
    '6-8_months': '6 a 8 Meses Antes',
    '3-5_months': '3 a 5 Meses Antes',
    '1-2_months': '1 a 2 Meses Antes',
    'last_week': 'Última Semana',
    'wedding_day': 'El Gran Día',
    'post_wedding': 'Post-Boda & Luna de Miel'
  };

  // Calculations
  const completedCount = tasks.filter(t => t.isCompleted).length;
  const pendingCount = tasks.filter(t => !t.isCompleted).length;
  const progressPercentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  // Filtering
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTimeframe = selectedTimeframe === 'all' || task.timeframe === selectedTimeframe;
    const matchesAssignee = selectedAssignee === 'all' || task.assignedTo === selectedAssignee;
    const matchesStatus = statusFilter === 'all' ? true : statusFilter === 'pending' ? !task.isCompleted : task.isCompleted;
    return matchesSearch && matchesTimeframe && matchesAssignee && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingTask(null);
    setFormData(defaultTask);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task: ChecklistTask) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      timeframe: task.timeframe,
      priority: task.priority,
      assignedTo: task.assignedTo,
      dueDate: task.dueDate,
      isCompleted: task.isCompleted,
      category: task.category
    });
    setIsModalOpen(true);
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingTask) {
      onUpdateTask({
        ...editingTask,
        ...formData
      });
    } else {
      const newTask: ChecklistTask = {
        id: `task-${Date.now()}`,
        ...formData
      };
      onAddTask(newTask);
    }
    setIsModalOpen(false);
  };

  const toggleComplete = (task: ChecklistTask) => {
    onUpdateTask({
      ...task,
      isCompleted: !task.isCompleted
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#2A241C] flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-[#B88E3E]" />
            Checklist & Tareas Paso a Paso
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7061] mt-0.5">
            Organiza cada etapa de la boda sin olvidar ningún detalle crítico.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenAI}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-linear-to-r from-[#FAF5EB] to-[#F2E5D0] border border-[#DDCDB4] hover:bg-[#EFE9DD] text-xs font-semibold text-[#8C6621] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Sugerir Tareas con IA
          </button>

          <button
            id="btn-add-checklist-task"
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B88E3E] hover:bg-[#A37B30] text-xs font-semibold text-white shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nueva Tarea
          </button>
        </div>
      </div>

      {/* Progress Bar Card */}
      <div className="bg-white p-5 rounded-2xl border border-[#E8E2D5] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 w-full sm:w-2/3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#2A241C]">Progreso Global de Planificación</span>
            <span className="font-bold text-[#3A7D44]">{completedCount} de {tasks.length} ({progressPercentage}%)</span>
          </div>
          <div className="w-full bg-[#EFE9DD] h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#3A7D44] h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#7A7061]">
          <span className="px-3 py-1 rounded-full bg-[#FAF5EB] border border-[#DDCDB4] text-[#8C6621] font-semibold">
            {tasks.length - completedCount} tareas pendientes
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-xl border border-[#E8E2D5] shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-[#8E7E6B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar tarea o checklist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
            >
              <option value="all">Todas las etapas temporales</option>
              {Object.entries(timeframeLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
            >
              <option value="all">Todos los responsables</option>
              <option value="Novia">Novia</option>
              <option value="Novio">Novio</option>
              <option value="Ambos">Ambos</option>
              <option value="Wedding Planner">Wedding Planner</option>
              <option value="Familia">Familia</option>
            </select>
          </div>
        </div>

        {/* Quick Status View Tabs */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#EFE9DD] overflow-x-auto text-xs">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all ${
              statusFilter === 'all'
                ? 'bg-[#2A241C] text-white'
                : 'bg-[#FAF8F5] text-[#7A7061] hover:bg-[#EFE9DD] border border-[#DDCDB4]'
            }`}
          >
            Todas ({tasks.length})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all ${
              statusFilter === 'pending'
                ? 'bg-[#B88E3E] text-white'
                : 'bg-[#FAF8F5] text-[#8C6621] hover:bg-[#FAF5EB] border border-[#DDCDB4]'
            }`}
          >
            Pendientes Activas ({pendingCount})
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all ${
              statusFilter === 'completed'
                ? 'bg-[#3A7D44] text-white'
                : 'bg-[#FAF8F5] text-[#2F6637] hover:bg-[#E8F4EC] border border-[#BDE0C7]'
            }`}
          >
            Completadas ({completedCount})
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="bg-white rounded-2xl border border-[#E8E2D5] p-5 shadow-xs divide-y divide-[#EFE9DD]">
        {filteredTasks.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#7A7061]">
            No hay tareas en esta categoría.
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`py-3.5 flex items-start justify-between gap-3 transition-colors ${
                task.isCompleted ? 'opacity-60' : 'hover:bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  onClick={() => toggleComplete(task)}
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                    task.isCompleted
                      ? 'bg-[#3A7D44] border-[#3A7D44] text-white'
                      : 'border-[#DDCDB4] text-transparent hover:border-[#B88E3E]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 fill-current" />
                </button>

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-semibold ${
                      task.isCompleted ? 'line-through text-[#7A7061]' : 'text-[#2A241C]'
                    }`}>
                      {task.title}
                    </span>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      task.priority === 'high' ? 'bg-[#FBEAEB] text-[#9C3D3D] border border-[#F2C2C2]' :
                      task.priority === 'medium' ? 'bg-[#FEF7EC] text-[#8C6621] border border-[#EEDBBA]' :
                      'bg-[#FAF8F5] text-[#7A7061] border border-[#E8E2D5]'
                    }`}>
                      {task.priority === 'high' ? 'Alta Prioridad' : task.priority === 'medium' ? 'Media' : 'Baja'}
                    </span>

                    <span className="text-[10px] text-[#8C6621] bg-[#FAF5EB] px-2 py-0.5 rounded-md border border-[#DDCDB4]">
                      {timeframeLabels[task.timeframe]}
                    </span>
                  </div>

                  {task.description && (
                    <p className="text-[11px] text-[#7A7061]">
                      {task.description}
                    </p>
                  )}

                  <div className="flex items-center gap-3 text-[10px] text-[#7A7061] pt-0.5">
                    <span>📅 Vence: {task.dueDate}</span>
                    <span>👤 Asignado a: <strong>{task.assignedTo}</strong></span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleOpenEdit(task)}
                  className="p-1 rounded-md text-[#7A7061] hover:text-[#B88E3E] hover:bg-[#FAF8F5] transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setTaskToDelete(task)}
                  className="p-1 rounded-md text-[#7A7061] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                  title="Eliminar tarea"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Task Modal */}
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
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-natural-title font-bold text-[#2A241C]">
                {editingTask ? 'Editar Tarea' : 'Añadir Nueva Tarea a la Lista'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-[#7A7061] hover:text-[#2A241C] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C5449] mb-1">Título de la Tarea *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Realizar prueba final de menú con catering"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Etapa Temporal</label>
                  <select
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value as TaskTimeframe })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  >
                    {Object.entries(timeframeLabels).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Prioridad</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  >
                    <option value="high">Alta (Crítica)</option>
                    <option value="medium">Media</option>
                    <option value="low">Baja</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Fecha Límite</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C5449] mb-1">Asignado a</label>
                  <select
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
                  >
                    <option value="Ambos">Ambos (Conjunto)</option>
                    <option value="Novia">Novia</option>
                    <option value="Novio">Novio</option>
                    <option value="Wedding Planner">Wedding Planner</option>
                    <option value="Familia">Familia</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C5449] mb-1">Detalles / Instrucciones Adicionales</label>
                <textarea
                  rows={2}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                  Guardar Tarea
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => {
          if (taskToDelete) {
            onDeleteTask(taskToDelete.id);
            setTaskToDelete(null);
          }
        }}
        title="¿Eliminar esta tarea del checklist?"
        message="Esta tarea se removerá de tu lista de pendientes y cronograma general."
        itemName={taskToDelete ? taskToDelete.title : undefined}
        confirmButtonText="Eliminar Tarea"
      />
    </div>
  );
};
