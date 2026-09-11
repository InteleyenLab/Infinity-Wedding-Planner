import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Trash2, 
  ArrowRight, 
  LogOut, 
  User, 
  Sparkles, 
  Palmtree, 
  Users, 
  Clock, 
  CheckCircle2, 
  Layers, 
  FolderPlus,
  ChevronRight,
  Filter,
  Copy,
  Heart,
  LayoutGrid,
  List,
  Eye
} from 'lucide-react';
import { WeddingProject, CurrencyCode, WeddingFullData } from '../types';
import { AdminUser } from '../lib/firebase';
import { formatCurrency } from '../utils/currency';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';
import { initialWeddingData } from '../data/initialProjects';

interface ProjectSelectorProps {
  projects: WeddingProject[];
  currentUser: AdminUser | null;
  onSelectProject: (projectId: string) => void;
  onCreateProject: (project: WeddingProject) => void;
  onDeleteProject: (projectId: string) => void;
  onLogout: () => void;
  onGoToLanding: () => void;
}

export const ProjectSelector: React.FC<ProjectSelectorProps> = ({
  projects,
  currentUser,
  onSelectProject,
  onCreateProject,
  onDeleteProject,
  onLogout,
  onGoToLanding
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'planning' | 'in_progress' | 'completed'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<WeddingProject | null>(null);

  // Form for new project creation
  const [newProject, setNewProject] = useState({
    coupleName1: '',
    coupleName2: '',
    weddingDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    weddingTime: '17:30',
    venueName: 'Hotel Las Américas Resort - Cartagena',
    city: 'Cartagena de Indias, Colombia',
    totalBudgetGoal: 90000000,
    currency: 'COP' as CurrencyCode,
    style: 'Boda Destino & Sunset Beach',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'
  });

  const venueOptions = [
    { name: 'Hotel Las Américas Resort & Casa de Playa', city: 'Cartagena de Indias', style: 'Boda Destino & Sunset Beach', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Sofitel Legend Santa Clara (Claustro & Capilla)', city: 'Cartagena de Indias', style: 'Colonial Luxury & Grand Gala', img: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Casa 1537 (Centro Amurallado)', city: 'Cartagena de Indias', style: 'Tropical Chic & Arquitectura Colonial', img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Teatro Heredia Adolfo Mejía', city: 'Cartagena de Indias', style: 'Boda Monumental & Clasicismo', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Islas del Rosario & San Pedro de Majagua', city: 'Islas del Rosario, Cartagena', style: 'Experiencia Insular Privada', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Baluarte San Francisco Javier & Murallas', city: 'Cartagena de Indias', style: 'Sunset Colonial sobre el Mar', img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80' }
  ];

  const handleVenueChange = (venueName: string) => {
    const matched = venueOptions.find(v => v.name === venueName);
    if (matched) {
      setNewProject(prev => ({
        ...prev,
        venueName: matched.name,
        city: matched.city,
        style: matched.style,
        coverImage: matched.img
      }));
    } else {
      setNewProject(prev => ({ ...prev, venueName }));
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.coupleName1.trim() || !newProject.coupleName2.trim()) return;

    const projectId = `proj-${Date.now()}`;
    const projectTitle = `Boda ${newProject.coupleName1} & ${newProject.coupleName2}`;

    const newWeddingData: WeddingFullData = {
      ...initialWeddingData,
      details: {
        ...initialWeddingData.details,
        coupleName1: newProject.coupleName1,
        coupleName2: newProject.coupleName2,
        weddingDate: newProject.weddingDate,
        weddingTime: newProject.weddingTime,
        venueName: newProject.venueName,
        city: newProject.city,
        totalBudgetGoal: Number(newProject.totalBudgetGoal),
        currency: newProject.currency,
        welcomeTitle: `Nuestra Boda en ${newProject.venueName.split('(')[0].trim()}`,
        welcomeMessage: `¡Estamos inmensamente felices de celebrar nuestro amor junto a ustedes en Cartagena de Indias!`
      }
    };

    const createdProject: WeddingProject = {
      id: projectId,
      name: projectTitle,
      coupleName1: newProject.coupleName1,
      coupleName2: newProject.coupleName2,
      weddingDate: newProject.weddingDate,
      weddingTime: newProject.weddingTime,
      venueName: newProject.venueName,
      city: newProject.city,
      style: newProject.style,
      totalBudgetGoal: Number(newProject.totalBudgetGoal),
      currency: newProject.currency,
      guestCount: 0,
      status: 'planning',
      coverImage: newProject.coverImage,
      createdAt: new Date().toISOString(),
      ownerEmail: currentUser?.email || 'gerencia@infinityweddingcartagena.com',
      data: newWeddingData
    };

    onCreateProject(createdProject);
    setIsCreateModalOpen(false);
  };

  const filteredProjects = projects.filter(p => {
    const matchesSearch = 
      (p?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p?.coupleName1 || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p?.coupleName2 || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p?.venueName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p?.city || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || p?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getDaysUntilWedding = (dateStr: string) => {
    try {
      const target = new Date(dateStr);
      const now = new Date();
      const diffTime = target.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch {
      return 0;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C241D] font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-[#2C241D]">
         {/* 🌟 TOP BAR (TAREA 14: Horizontal Logo, TAREA 15: Removed Ver Landing Page button) */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E8E1D5] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* TAREA 14 & TAREA 11: Logo Horizontal linking to Home */}
          <div 
            onClick={onGoToLanding}
            className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
            title="Ir a Página Principal Infinity"
          >
            <div className="w-9 h-9 rounded-xl bg-[#2C241D] text-[#E8C574] flex items-center justify-center font-serif font-bold text-lg shadow-xs border border-[#A67C2E]/40">
              &infin;
            </div>
            <div>
              <span className="font-serif text-base font-bold tracking-wider text-[#2C241D] block leading-none">
                INFINITY
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#A67C2E] font-bold block mt-0.5">
                Wedding Planner
              </span>
            </div>
          </div>

          {/* User Controls (TAREA 15: Removed Ver Landing Page button) */}
          <div className="flex items-center gap-3">
            {currentUser && (
              <div className="flex items-center gap-3">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'Usuario'}
                    className="w-8 h-8 rounded-full object-cover border-2 border-[#D4AF37]"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#2C241D] text-[#D4AF37] font-bold flex items-center justify-center text-xs border border-[#D4AF37]">
                    {(currentUser.displayName || 'U').charAt(0)}
                  </div>
                )}
                
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-[#2C241D] leading-tight">
                    {currentUser.displayName || 'Usuario Infinity'}
                  </div>
                  <div className="text-[10px] text-[#A67C2E] font-medium leading-tight">
                    {currentUser.email || 'Acceso Corporativo'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  title="Cerrar Sesión"
                  className="p-2 rounded-xl text-[#8E7E6B] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* 🚀 MAIN SELECTOR HERO & METRICS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Banner Title & Create CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#2C241D] to-[#43372C] p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none bg-radial from-white to-transparent"></div>
          
          <div className="space-y-2 relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E8C574] text-[11px] font-bold uppercase tracking-wider border border-[#D4AF37]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#E8C574]" />
              <span>Infinity Multi-Project Workspace</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-normal text-white">
              Mis Bodas & Proyectos Activos
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 font-light">
              Selecciona una boda para acceder a su plano 2D, lista de invitados, control presupuestal, minutero y contratos.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="self-start md:self-center flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#A67C2E] hover:bg-[#8F6922] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-lg hover:shadow-[#A67C2E]/30 active:scale-95 cursor-pointer relative z-10"
          >
            <FolderPlus className="w-4 h-4 text-amber-200" />
            <span>+ Crear Nueva Boda</span>
          </button>
        </div>

        {/* Search, Status Filter & TAREA 16: View Mode Toggle */}
        <div className="bg-white p-4 rounded-2xl border border-[#E8E1D5] shadow-xs flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E7E6B]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombres de novios, hotel o locación..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-[#FAF7F2] focus:outline-hidden focus:border-[#A67C2E] text-[#2C241D]"
            />
          </div>

          <div className="flex items-center gap-3 justify-between sm:justify-start">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-[#2C241D] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#6E6254] hover:bg-[#EFE9DF]'
                }`}
              >
                Todas ({projects.length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('planning')}
                className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'planning'
                    ? 'bg-[#A67C2E] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#6E6254] hover:bg-[#EFE9DF]'
                }`}
              >
                En Planificación ({projects.filter(p => p.status === 'planning').length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('in_progress')}
                className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'in_progress'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#6E6254] hover:bg-[#EFE9DF]'
                }`}
              >
                En Ejecución ({projects.filter(p => p.status === 'in_progress').length})
              </button>
            </div>

            {/* TAREA 16: Vista Cuadrícula / Lista Toggle */}
            <div className="flex items-center gap-1 p-1 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5] shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#2C241D] text-white shadow-2xs'
                    : 'text-[#8E7E6B] hover:text-[#2C241D]'
                }`}
                title="Vista Cuadrícula"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#2C241D] text-white shadow-2xs'
                    : 'text-[#8E7E6B] hover:text-[#2C241D]'
                }`}
                title="Vista Lista / Tabla"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* 🗂️ PROJECTS DISPLAY: GRID OR LIST (TAREA 16) */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E8E1D5] p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-[#FAF7F2] border border-[#E8E1D5] text-[#A67C2E] mx-auto flex items-center justify-center">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#2C241D]">
              No se encontraron proyectos con ese criterio
            </h3>
            <p className="text-xs text-[#6E6254] max-w-md mx-auto">
              Intenta con otro término de búsqueda o crea una nueva boda para comenzar la planeación.
            </p>
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#A67C2E] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              + Crear Nueva Boda
            </button>
          </div>
        ) : viewMode === 'list' ? (
          /* TAREA 16: LIST / TABLE VIEW */
          <div className="bg-white rounded-3xl border border-[#E8E1D5] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#2C241D]">
                <thead className="bg-[#FAF7F2] border-b border-[#E8E1D5] text-[11px] uppercase tracking-wider text-[#8E7E6B] font-bold">
                  <tr>
                    <th className="py-3.5 px-6">Boda & Novios</th>
                    <th className="py-3.5 px-4">Fecha & Hora</th>
                    <th className="py-3.5 px-4">Locación & Estilo</th>
                    <th className="py-3.5 px-4">Presupuesto</th>
                    <th className="py-3.5 px-4">Invitados</th>
                    <th className="py-3.5 px-4">Estado</th>
                    <th className="py-3.5 px-6 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE1]">
                  {filteredProjects.map((project) => {
                    const daysRemaining = getDaysUntilWedding(project.weddingDate);
                    const isPast = daysRemaining < 0;

                    return (
                      <tr key={project.id} className="hover:bg-[#FAF7F2]/60 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {project.coverImage ? (
                              <img
                                src={project.coverImage}
                                alt={project.name}
                                className="w-10 h-10 rounded-xl object-cover border border-[#E8E1D5] shrink-0"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-xl bg-[#2C241D] text-[#E8C574] flex items-center justify-center shrink-0">
                                <Heart className="w-4 h-4" />
                              </div>
                            )}
                            <div>
                              <div className="font-serif font-bold text-sm text-[#2C241D]">
                                {project.coupleName1} & {project.coupleName2}
                              </div>
                              <div className="text-[11px] text-[#8E7E6B] font-medium">
                                {project.name}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-1.5 font-medium">
                            <Calendar className="w-3.5 h-3.5 text-[#A67C2E]" />
                            <span>{project.weddingDate}</span>
                          </div>
                          {project.weddingTime && (
                            <div className="text-[11px] text-[#8E7E6B] mt-0.5">
                              {project.weddingTime}
                            </div>
                          )}
                        </td>

                        <td className="py-4 px-4">
                          <div className="font-medium text-[#2C241D] line-clamp-1">
                            {project.venueName}
                          </div>
                          <div className="text-[11px] text-[#8E7E6B]">
                            {project.city} &bull; {project.style || 'Boda Destino'}
                          </div>
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap font-mono font-bold text-[#2C241D]">
                          {formatCurrency(project.totalBudgetGoal, project.currency)}
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 font-medium">
                            <Users className="w-3.5 h-3.5 text-[#8E7E6B]" />
                            <span>{project.data?.guests?.length || project.guestCount || 0}</span>
                          </div>
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                            isPast
                              ? 'bg-stone-100 text-stone-600 border-stone-300'
                              : daysRemaining <= 30
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            {isPast ? 'Finalizada' : `Faltan ${daysRemaining}d`}
                          </span>
                        </td>

                        <td className="py-4 px-6 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setProjectToDelete(project)}
                              className="p-2 rounded-xl text-[#8E7E6B] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                              title="Eliminar Boda"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectProject(project.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2C241D] hover:bg-[#A67C2E] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                            >
                              <span>Abrir</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#E8C574]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Create Project Quick Card */}
            <div 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-white rounded-3xl border-2 border-dashed border-[#D4AF37]/60 p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[360px] hover:border-[#A67C2E] hover:bg-[#FAF7F2]/50 transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] group-hover:bg-[#A67C2E] group-hover:text-white text-[#A67C2E] flex items-center justify-center transition-colors shadow-xs">
                <Plus className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#2C241D] group-hover:text-[#A67C2E] transition-colors">
                Crear Nuevo Proyecto de Boda
              </h3>
              <p className="text-xs text-[#6E6254] max-w-xs">
                Configura los novios, fecha, locación en Cartagena y presupuesto inicial.
              </p>
              <span className="text-[11px] font-bold text-[#A67C2E] bg-[#FAF7F2] px-3 py-1 rounded-full border border-[#E8E1D5]">
                + Iniciar Wizard
              </span>
            </div>

            {/* Existing Project Cards */}
            {filteredProjects.map((project) => {
              const daysRemaining = getDaysUntilWedding(project.weddingDate);
              const isPast = daysRemaining < 0;

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-3xl border border-[#E8E1D5] shadow-xs hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
                >
                  
                  {/* Card Cover Image */}
                  <div className="relative h-48 overflow-hidden bg-stone-900">
                    {project.coverImage ? (
                      <img
                        src={project.coverImage}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#2C241D] to-[#8F6922] flex items-center justify-center text-white">
                        <Heart className="w-12 h-12 text-[#E8C574]" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                    {/* Status & Days Left Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-black/60 text-[#E8C574] px-2.5 py-1 rounded-full backdrop-blur-md border border-white/20">
                        {project.style || 'Boda de Destino'}
                      </span>

                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border ${
                        isPast
                          ? 'bg-stone-800/80 text-stone-300 border-stone-600'
                          : daysRemaining <= 30
                          ? 'bg-rose-900/80 text-rose-200 border-rose-500'
                          : 'bg-emerald-900/80 text-emerald-200 border-emerald-500'
                      }`}>
                        {isPast ? 'Finalizada' : `Faltan ${daysRemaining} días`}
                      </span>
                    </div>

                    {/* Couple Names on Image */}
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <h3 className="font-serif text-xl font-bold leading-tight">
                        {project.coupleName1} & {project.coupleName2}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-stone-300 mt-1">
                        <Calendar className="w-3.5 h-3.5 text-[#E8C574]" />
                        <span>{project.weddingDate} {project.weddingTime ? `&bull; ${project.weddingTime}` : ''}</span>
                      </div>
                    </div>

                  </div>

                  {/* Card Details Body */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    
                    <div className="space-y-3">
                      {/* Venue */}
                      <div className="flex items-start gap-2 text-xs text-[#6E6254]">
                        <MapPin className="w-4 h-4 text-[#A67C2E] shrink-0 mt-0.5" />
                        <span className="font-medium text-[#2C241D] line-clamp-1">
                          {project.venueName} &bull; {project.city}
                        </span>
                      </div>

                      {/* Quick Metrics (Budget & Guests) */}
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F2ECE1] text-xs">
                        <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8E1D5]">
                          <span className="text-[10px] text-[#8E7E6B] block uppercase tracking-wider font-semibold">Presupuesto</span>
                          <span className="font-bold text-[#2C241D] text-xs">
                            {formatCurrency(project.totalBudgetGoal, project.currency)}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8E1D5]">
                          <span className="text-[10px] text-[#8E7E6B] block uppercase tracking-wider font-semibold">Invitados</span>
                          <span className="font-bold text-[#2C241D] text-xs">
                            {project.data?.guests?.length || project.guestCount || 0} registrados
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="pt-4 border-t border-[#F2ECE1] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setProjectToDelete(project)}
                        className="p-2 rounded-xl text-[#8E7E6B] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                        title="Eliminar Proyecto de Boda"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#2C241D] hover:bg-[#A67C2E] text-white text-xs font-bold tracking-wide transition-all shadow-xs active:scale-95 cursor-pointer"
                      >
                        <span>Abrir Proyecto</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E8C574]" />
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </main>

      {/* 📝 MODAL: CREAR NUEVO PROYECTO DE BODA */}
      {isCreateModalOpen && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCreateModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7F2] w-full max-w-xl rounded-3xl border-2 border-[#D4AF37]/50 p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-150 text-[#2C241D]"
          >
            <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#2C241D] text-[#E8C574] flex items-center justify-center">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#2C241D]">
                    Configurar Nuevo Proyecto de Boda
                  </h3>
                  <p className="text-xs text-[#6E6254]">
                    Registra los detalles iniciales para generar el workspace completo.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              
              {/* Couple Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#6E6254] mb-1">
                    Nombre de la Novia *
                  </label>
                  <input
                    type="text"
                    required
                    value={newProject.coupleName1}
                    onChange={(e) => setNewProject({ ...newProject, coupleName1: e.target.value })}
                    placeholder="Ej. Valentina"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6E6254] mb-1">
                    Nombre del Novio *
                  </label>
                  <input
                    type="text"
                    required
                    value={newProject.coupleName2}
                    onChange={(e) => setNewProject({ ...newProject, coupleName2: e.target.value })}
                    placeholder="Ej. Alejandro"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#6E6254] mb-1">
                    Fecha de la Boda *
                  </label>
                  <input
                    type="date"
                    required
                    value={newProject.weddingDate}
                    onChange={(e) => setNewProject({ ...newProject, weddingDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6E6254] mb-1">
                    Hora de Ceremonia
                  </label>
                  <input
                    type="time"
                    value={newProject.weddingTime}
                    onChange={(e) => setNewProject({ ...newProject, weddingTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                  />
                </div>
              </div>

              {/* Venue Selector */}
              <div>
                <label className="block text-xs font-bold text-[#6E6254] mb-1">
                  Locación / Hotel en Cartagena *
                </label>
                <select
                  value={newProject.venueName}
                  onChange={(e) => handleVenueChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                >
                  {venueOptions.map((v, i) => (
                    <option key={i} value={v.name}>{v.name} ({v.city})</option>
                  ))}
                </select>
              </div>

              {/* Budget & Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#6E6254] mb-1">
                    Presupuesto Global Estimado
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newProject.totalBudgetGoal}
                    onChange={(e) => setNewProject({ ...newProject, totalBudgetGoal: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6E6254] mb-1">
                    Moneda
                  </label>
                  <select
                    value={newProject.currency}
                    onChange={(e) => setNewProject({ ...newProject, currency: e.target.value as CurrencyCode })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                  >
                    <option value="COP">COP ($)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
              </div>

              {/* Style / Theme */}
              <div>
                <label className="block text-xs font-bold text-[#6E6254] mb-1">
                  Estilo / Concepto de la Boda
                </label>
                <input
                  type="text"
                  value={newProject.style}
                  onChange={(e) => setNewProject({ ...newProject, style: e.target.value })}
                  placeholder="Ej. Colonial Luxury, Boda Destino, Playa & Sunset..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D9CEBF] bg-white focus:outline-hidden focus:border-[#A67C2E]"
                />
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E8E1D5]">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-[#D9CEBF] text-[#6E6254] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold rounded-xl bg-[#A67C2E] hover:bg-[#8F6922] text-white shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Crear Boda & Abrir Dashboard</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* 🗑️ PROJECT DELETE CONFIRMATION MODAL */}
      <ConfirmDeleteModal
        isOpen={!!projectToDelete}
        onClose={() => setProjectToDelete(null)}
        onConfirm={() => {
          if (projectToDelete) {
            onDeleteProject(projectToDelete.id);
            setProjectToDelete(null);
          }
        }}
        title="¿Eliminar este proyecto de boda?"
        message="Se eliminarán todos los datos vinculados a este evento: plano 2D, invitados, partidas presupuestales y minutero."
        itemName={projectToDelete ? `${projectToDelete.name} (${projectToDelete.weddingDate})` : undefined}
        confirmButtonText="Eliminar Boda"
      />

    </div>
  );
};
