import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  getStoredWeddingData, 
  saveWeddingData, 
  resetToInitialData, 
  exportBackupJSON,
  getStoredProjects,
  saveStoredProjects,
  getActiveProjectId,
  saveActiveProjectId,
  normalizeWeddingData
} from './utils/storage';
import { 
  auth, 
  AdminUser, 
  getCorporateRole,
  logoutCorporateUser,
  getStoredSystemUsers
} from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { 
  WeddingDetails, 
  Guest, 
  TableItem, 
  BudgetItem, 
  TimelineEvent, 
  ChecklistTask, 
  Vendor,
  MasterVendor,
  CurrencyCode,
  LayoutPlan,
  WeddingProject,
  WeddingFullData
} from './types';
import { initialWeddingDetails } from './data/initialData';
import { convertAmount, formatCurrency } from './utils/currency';
import { SidebarDrawer, NavTab } from './components/SidebarDrawer';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { Dashboard } from './components/Dashboard';
import { GuestsManager } from './components/GuestsManager';
import { SeatingChartCanvas } from './components/SeatingChartCanvas';
import { BudgetManager } from './components/BudgetManager';
import { TimelineManager } from './components/TimelineManager';
import { ChecklistManager } from './components/ChecklistManager';
import { VendorsManager } from './components/VendorsManager';
import { GuestWebPortal } from './components/GuestWebPortal';
import { CorporateAuthModal } from './components/CorporateAuthModal';
import { WeddingConfigModal } from './components/WeddingConfigModal';
import { AdminPanel } from './components/AdminPanel';
import { ProjectSelector } from './components/ProjectSelector';
import { PlaneaTuBodaModal } from './components/PlaneaTuBodaModal';
import { AboutInfinityModal } from './components/AboutInfinityModal';
import { PublicNavbar } from './components/PublicNavbar';
import { PublicFooter } from './components/PublicFooter';
import { FloatingSocialBar } from './components/FloatingSocialBar';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ServiciosPage } from './pages/ServiciosPage';
import { ColeccionesPage } from './pages/ColeccionesPage';
import { LocacionesPage } from './pages/LocacionesPage';
import { LocacionDetailPage } from './pages/LocacionDetailPage';
import { InspiracionPage } from './pages/InspiracionPage';
import { GastronomiaPage } from './pages/GastronomiaPage';
import { MusicaPage } from './pages/MusicaPage';
import { PuestaEnEscenaPage } from './pages/PuestaEnEscenaPage';
import { JournalPage } from './pages/JournalPage';
import { BrandBookPage } from './pages/BrandBookPage';

import { 
  Menu, 
  Sparkles, 
  CreditCard,
  Bell,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  LogOut,
  FolderKanban,
  Settings,
  ShieldCheck,
  RotateCcw,
  Download,
  Calendar,
  Radio
} from 'lucide-react';

export default function App() {
  // Navigation & Route state
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [projects, setProjects] = useState<WeddingProject[]>(getStoredProjects);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    const stored = getActiveProjectId();
    return stored || (getStoredProjects()[0]?.id || 'proj-valentina-alejandro');
  });

  const [data, setData] = useState<WeddingFullData>(getStoredWeddingData);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLiveDayOpen, setIsLiveDayOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal states
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [planModalBudget, setPlanModalBudget] = useState<string>('Desde 60 Millones COP en adelante');
  const [planModalSource, setPlanModalSource] = useState<string>('');
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [aboutModalTab, setAboutModalTab] = useState<'about' | 'mission' | 'vision' | 'team'>('about');

  // Corporate Authentication State
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() => {
    return {
      uid: 'infinity-gerencia-default',
      email: 'gerencia@infinityweddingcartagena.com',
      displayName: 'Carolina Restrepo (Gerencia)',
      photoURL: null,
      role: 'super_admin',
      isCorporate: true
    };
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const notificationsDropdownRef = useRef<HTMLDivElement>(null);

  // Sync route with browser history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlanModal = (budget?: string, source?: string) => {
    if (budget) setPlanModalBudget(budget);
    if (source) setPlanModalSource(source);
    setIsPlanModalOpen(true);
  };

  // Close user & notification dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
      if (notificationsDropdownRef.current && !notificationsDropdownRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    if (isUserDropdownOpen || isNotificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserDropdownOpen, isNotificationsOpen]);

  // Payment alerts calculation for topbar notification bell
  const paymentAlerts = useMemo(() => {
    const alerts: Array<{
      id: string;
      vendorName: string;
      category: string;
      pendingAmount: number;
      dueDate: string;
      daysLeft: number;
      urgencyLevel: 'overdue' | 'critical' | 'upcoming';
    }> = [];

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const vendorList = data?.vendors || [];
    const defaultWeddingDate = data?.details?.weddingDate || '2026-11-14';

    vendorList.forEach(vendor => {
      const pending = Math.max(0, (vendor.priceQuote || 0) - (vendor.depositPaid || 0));
      if (pending > 0) {
        const targetDateStr = vendor.paymentDeadline || vendor.contractDate || defaultWeddingDate;
        const target = new Date(targetDateStr);
        target.setHours(0, 0, 0, 0);
        const diffTime = target.getTime() - now.getTime();
        const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let urgencyLevel: 'overdue' | 'critical' | 'upcoming' = 'upcoming';
        if (daysLeft < 0) urgencyLevel = 'overdue';
        else if (daysLeft <= 15) urgencyLevel = 'critical';

        alerts.push({
          id: `vendor-${vendor.id}`,
          vendorName: vendor.name,
          category: vendor.category,
          pendingAmount: pending,
          dueDate: targetDateStr,
          daysLeft,
          urgencyLevel
        });
      }
    });

    return alerts;
  }, [data?.vendors, data?.details?.weddingDate]);

  const urgentPaymentAlerts = useMemo(() => {
    return paymentAlerts.filter(a => a.urgencyLevel === 'overdue' || a.urgencyLevel === 'critical');
  }, [paymentAlerts]);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const role = getCorporateRole(firebaseUser.email);
        setCurrentUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || 'Equipo Infinity',
          photoURL: firebaseUser.photoURL,
          role,
          isCorporate: role === 'super_admin' || role === 'staff'
        });
      }
    });
    return () => unsubscribe();
  }, []);

  // Save projects to localStorage
  useEffect(() => {
    saveStoredProjects(projects);
  }, [projects]);

  // Save active project id
  useEffect(() => {
    if (activeProjectId) {
      saveActiveProjectId(activeProjectId);
    }
  }, [activeProjectId]);

  // Sync active project data
  useEffect(() => {
    if (activeProjectId && data?.details) {
      saveWeddingData(data);
      // Also update within projects collection
      setProjects(prev => prev.map(p => {
        if (p.id === activeProjectId) {
          return {
            ...p,
            name: `Boda ${data.details.coupleName1 || ''} & ${data.details.coupleName2 || ''}`,
            coupleName1: data.details.coupleName1 || '',
            coupleName2: data.details.coupleName2 || '',
            weddingDate: data.details.weddingDate || '2026-11-14',
            weddingTime: data.details.weddingTime || '17:30',
            venueName: data.details.venueName || '',
            city: data.details.city || '',
            totalBudgetGoal: data.details.totalBudgetGoal || 0,
            currency: data.details.currency || 'COP',
            guestCount: data.guests?.length || 0,
            data: data
          };
        }
        return p;
      }));
    }
  }, [data, activeProjectId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSelectProject = (projectId: string) => {
    const matched = projects.find(p => p.id === projectId);
    if (matched) {
      setActiveProjectId(matched.id);
      if (matched.data) {
        setData(normalizeWeddingData(matched.data));
      }
      setActiveTab('dashboard');
      navigateTo('/app/planner');
      showToast(`Cargado proyecto: ${matched.name}`);
    }
  };

  const handleCreateProject = (newProject: WeddingProject) => {
    const normalizedData = normalizeWeddingData(newProject.data);
    const normalizedProject: WeddingProject = {
      ...newProject,
      data: normalizedData
    };
    setProjects(prev => [normalizedProject, ...prev]);
    setActiveProjectId(normalizedProject.id);
    setData(normalizedData);
    setActiveTab('dashboard');
    navigateTo('/app/planner');
    showToast(`¡Proyecto creado con éxito para ${normalizedProject.name}!`);
  };

  const handleDeleteProject = (projectId: string) => {
    if (projects.length <= 1) {
      showToast('Debe existir al menos un proyecto activo en el sistema.');
      return;
    }
    const remaining = projects.filter(p => p.id !== projectId);
    setProjects(remaining);
    if (activeProjectId === projectId) {
      const nextActive = remaining[0];
      setActiveProjectId(nextActive.id);
      if (nextActive.data) {
        setData(normalizeWeddingData(nextActive.data));
      }
    }
    showToast('Proyecto eliminado correctamente.');
  };

  const handleLogout = async () => {
    await logoutCorporateUser();
    setCurrentUser(null);
    showToast('Sesión cerrada');
    navigateTo('/');
  };

  // State update handlers for wedding modules
  const handleUpdateDetails = (newDetails: WeddingDetails) => {
    setData(prev => ({ ...prev, details: newDetails }));
    showToast('Datos de la boda actualizados');
  };

  const handleUpdateCurrency = (newCurrency: CurrencyCode) => {
    setData(prev => ({
      ...prev,
      details: {
        ...prev.details,
        currency: newCurrency
      }
    }));
    showToast(`Moneda global configurada a ${newCurrency}`);
  };

  const handleAddGuest = (guest: Guest) => {
    setData(prev => ({ ...prev, guests: [guest, ...prev.guests] }));
    showToast('Invitado agregado');
  };

  const handleUpdateGuest = (guest: Guest) => {
    setData(prev => ({
      ...prev,
      guests: prev.guests.map(g => g.id === guest.id ? guest : g)
    }));
  };

  const handleDeleteGuest = (id: string) => {
    setData(prev => ({
      ...prev,
      guests: prev.guests.filter(g => g.id !== id)
    }));
    showToast('Invitado eliminado');
  };

  const handleSaveTables = (newTables: TableItem[]) => {
    setData(prev => ({ ...prev, tables: newTables }));
    showToast('Plano de mesas guardado');
  };

  const handleUpdatePlans = (newPlans: LayoutPlan[]) => {
    setData(prev => ({ ...prev, plans: newPlans }));
    showToast('Planos de distribución actualizados');
  };

  const handleAddBudgetItem = (item: BudgetItem) => {
    setData(prev => ({ ...prev, budget: [item, ...prev.budget] }));
    showToast('Partida presupuestal agregada');
  };

  const handleUpdateBudgetItem = (item: BudgetItem) => {
    setData(prev => ({
      ...prev,
      budget: prev.budget.map(b => b.id === item.id ? item : b)
    }));
  };

  const handleDeleteBudgetItem = (id: string) => {
    setData(prev => ({
      ...prev,
      budget: prev.budget.filter(b => b.id !== id)
    }));
    showToast('Partida eliminada');
  };

  const handleAddTimelineEvent = (event: TimelineEvent) => {
    setData(prev => ({ ...prev, timeline: [...prev.timeline, event] }));
    showToast('Evento añadido al minutero');
  };

  const handleUpdateTimelineEvent = (event: TimelineEvent) => {
    setData(prev => ({
      ...prev,
      timeline: prev.timeline.map(e => e.id === event.id ? event : e)
    }));
  };

  const handleDeleteTimelineEvent = (id: string) => {
    setData(prev => ({
      ...prev,
      timeline: prev.timeline.filter(e => e.id !== id)
    }));
    showToast('Evento eliminado del minutero');
  };

  const handleAddChecklistTask = (task: ChecklistTask) => {
    setData(prev => ({ ...prev, tasks: [...prev.tasks, task] }));
    showToast('Tarea agregada');
  };

  const handleUpdateChecklistTask = (task: ChecklistTask) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === task.id ? task : t)
    }));
  };

  const handleDeleteChecklistTask = (id: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== id)
    }));
    showToast('Tarea eliminada');
  };

  const handleAddVendor = (vendor: Vendor) => {
    setData(prev => ({ ...prev, vendors: [...prev.vendors, vendor] }));
    showToast('Proveedor vinculado al proyecto');
  };

  const handleUpdateVendor = (vendor: Vendor) => {
    setData(prev => ({
      ...prev,
      vendors: prev.vendors.map(v => v.id === vendor.id ? vendor : v)
    }));
  };

  const handleDeleteVendor = (id: string) => {
    setData(prev => ({
      ...prev,
      vendors: prev.vendors.filter(v => v.id !== id)
    }));
    showToast('Proveedor desvinculado');
  };

  const handleAddMasterVendor = (vendor: MasterVendor) => {
    setData(prev => ({
      ...prev,
      masterVendors: [...(prev.masterVendors || []), vendor]
    }));
    showToast('Proveedor guardado en catálogo');
  };

  const handleUpdateMasterVendor = (vendor: MasterVendor) => {
    setData(prev => ({
      ...prev,
      masterVendors: (prev.masterVendors || []).map(v => v.id === vendor.id ? vendor : v)
    }));
  };

  const handleDeleteMasterVendor = (id: string) => {
    setData(prev => ({
      ...prev,
      masterVendors: (prev.masterVendors || []).filter(v => v.id !== id)
    }));
    showToast('Proveedor eliminado del catálogo');
  };

  const handleGuestPortalRsvpSubmit = (guestData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    attendance: 'confirmed' | 'declined';
    companionsCount: number;
    dietaryRequirements?: string;
    hotelName?: string;
    notes?: string;
  }) => {
    const existingGuest = data.guests.find(g => 
      g.email.toLowerCase() === guestData.email.toLowerCase() ||
      `${g.firstName} ${g.lastName}`.toLowerCase() === `${guestData.firstName} ${guestData.lastName}`.toLowerCase()
    );

    if (existingGuest) {
      const updated: Guest = {
        ...existingGuest,
        rsvpStatus: guestData.attendance,
        dietaryNotes: guestData.dietaryRequirements || existingGuest.dietaryNotes,
        notes: guestData.notes ? `${existingGuest.notes ? existingGuest.notes + ' | ' : ''}${guestData.notes}` : existingGuest.notes
      };
      handleUpdateGuest(updated);
    } else {
      const newGuest: Guest = {
        id: `guest-web-${Date.now()}`,
        firstName: guestData.firstName,
        lastName: guestData.lastName,
        email: guestData.email,
        phone: guestData.phone,
        group: 'Amigos en Común',
        rsvpStatus: guestData.attendance,
        dietary: 'standard',
        dietaryNotes: guestData.dietaryRequirements || '',
        hasPlusOne: (guestData.companionsCount || 0) > 0,
        notes: guestData.notes ? `${guestData.hotelName ? 'Hotel: ' + guestData.hotelName + ' | ' : ''}${guestData.notes}` : (guestData.hotelName || ''),
        subEvents: {
          welcomeCocktail: true,
          ceremony: true,
          cocktail: true,
          dinner: true,
          party: true,
          postWeddingBrunch: true
        },
        createdAt: new Date().toISOString()
      };
      setData(prev => ({
        ...prev,
        guests: [newGuest, ...prev.guests]
      }));
    }
    showToast(`¡RSVP de ${guestData.firstName} ${guestData.lastName} registrado con éxito!`);
  };

  const handleResetData = () => {
    if (window.confirm('¿Deseas restaurar los datos iniciales de la boda en Cartagena?')) {
      const reset = resetToInitialData();
      setData(reset);
      showToast('Datos restaurados correctamente');
    }
  };

  const handleExportBackup = () => {
    exportBackupJSON(data);
    showToast('Copia de respaldo descargada en JSON');
  };

  // ----------------------------------------------------
  // ROUTING LOGIC (MULTI-PÁGINA & APP OFICIAL)
  // ----------------------------------------------------

  // 1. APP: PROJECT SELECTOR
  if (currentPath === '/app/proyectos') {
    // If client user tries to open project list, redirect to planner directly
    if (currentUser && currentUser.role === 'client') {
      navigateTo('/app/planner');
      return null;
    }

    return (
      <>
        {toastMessage && (
          <div className="fixed bottom-6 left-6 z-50 px-4 py-3 rounded-2xl bg-[#181818] text-[#FCFAF7] border border-[#C9B896] text-xs font-semibold shadow-2xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9B896] animate-pulse"></span>
            <span>{toastMessage}</span>
          </div>
        )}

        <ProjectSelector
          projects={projects}
          currentUser={currentUser}
          onSelectProject={handleSelectProject}
          onCreateProject={handleCreateProject}
          onDeleteProject={handleDeleteProject}
          onLogout={handleLogout}
          onGoToLanding={() => navigateTo('/')}
        />

        <CorporateAuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          currentUser={currentUser}
          onUserChanged={(user) => {
            setCurrentUser(user);
            if (user) {
              showToast(`Sesión corporativa: ${user.displayName}`);
              if (user.role === 'client') {
                navigateTo('/app/planner');
              }
            } else {
              handleLogout();
            }
          }}
          corporateEmail={data?.details?.corporateDriveEmail || 'gerencia@infinityweddingcartagena.com'}
        />

        {isAdminPanelOpen && currentUser && (
          <AdminPanel
            currentUser={currentUser}
            projects={projects}
            onClose={() => setIsAdminPanelOpen(false)}
          />
        )}
      </>
    );
  }

  // 2. APP: WORKSPACE PLANNING MODULES
  if (currentPath === '/app' || currentPath === '/app/' || currentPath === '/app/planner' || currentPath.startsWith('/app/')) {
    return (
      <div className="min-h-screen bg-[#FCFAF7] text-[#181818] flex flex-col font-sans selection:bg-[#C9B896]/30 selection:text-[#181818]">
        
        {toastMessage && (
          <div className="fixed bottom-6 left-6 z-50 px-4 py-3 rounded-2xl bg-[#181818] text-[#FCFAF7] border border-[#C9B896] text-xs font-semibold shadow-2xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9B896] animate-pulse"></span>
            <span>{toastMessage}</span>
          </div>
        )}

        {/* WORKSPACE TOP BAR */}
        <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EFE6DA] shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            
            {/* Left Header: Logo linking to Home + Modules Menu Drawer Trigger */}
            <div className="flex items-center gap-4">
              <div 
                onClick={() => navigateTo('/')}
                className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-opacity"
                title="Ir a Página de Inicio Infinity"
              >
                <div className="w-8 h-8 rounded-xl bg-[#181818] text-[#C9B896] flex items-center justify-center font-serif font-bold text-base shadow-xs border border-[#C9B896]/40">
                  &infin;
                </div>
                <div className="hidden sm:block">
                  <span className="font-serif text-sm font-bold tracking-wider text-[#181818] block leading-none">
                    INFINITY
                  </span>
                  <span className="text-[8px] uppercase tracking-[0.2em] text-[#8B7E74] font-bold block mt-0.5">
                    Wedding Planner
                  </span>
                </div>
              </div>

              <div className="h-5 w-px bg-[#EFE6DA] hidden sm:block"></div>

              {/* Active Wedding Indicator */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#EFE6DA]">
                <Calendar className="w-3.5 h-3.5 text-[#C9B896]" />
                <span className="text-xs font-serif font-bold text-[#181818] truncate max-w-[200px]">
                  {data?.details?.coupleName1 || 'Novia'} & {data?.details?.coupleName2 || 'Novio'}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#F4EDE4] text-[#8B7E74] font-mono font-semibold">
                  {data?.details?.weddingDate || '2026-11-14'}
                </span>
              </div>

              {/* Modules Button */}
              <button
                id="btn-open-sidebar-drawer"
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#181818] text-[#FCFAF7] hover:bg-[#2C241D] border border-[#C9B896]/40 shadow-xs transition-all cursor-pointer"
                title="Abrir Menú de Módulos & Proyectos"
              >
                <Menu className="w-4 h-4 text-[#C9B896]" />
                <span className="text-xs font-bold tracking-wide">Módulos</span>
              </button>
            </div>

            {/* Right Header: Actions, User Profile Menu & Notification Bell */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Quick Action: Live Day */}
              <button
                type="button"
                onClick={() => setIsLiveDayOpen(true)}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4EDE4] hover:bg-[#EFE6DA] text-[#181818] text-xs font-bold border border-[#C9B896]/40 transition-colors cursor-pointer"
                title="Minutero Día D en Vivo"
              >
                <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span>Minutero Live</span>
              </button>

              {/* Quick Action: Asistente IA */}
              <button
                type="button"
                onClick={() => setIsAIOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold border border-[#C9B896]/40 transition-colors cursor-pointer shadow-xs"
                title="Asistente Virtual Infinity"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Asistente IA</span>
              </button>

              {/* Admin Panel Button (For super_admin and staff) */}
              {currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'staff') && (
                <button
                  type="button"
                  onClick={() => setIsAdminPanelOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4EDE4] hover:bg-[#EFE6DA] text-[#181818] text-xs font-bold border border-[#C9B896]/60 transition-colors cursor-pointer shadow-xs"
                  title="Abrir Panel de Administración"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C9B896]" />
                  <span className="hidden md:inline">Panel Admin</span>
                </button>
              )}

              {/* User Session Dropdown */}
              <div className="relative" ref={userDropdownRef}>
                <button
                  id="btn-user-session-menu"
                  type="button"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-[#F4EDE4] border border-[#EFE6DA] text-xs transition-all shadow-xs cursor-pointer group"
                  title="Opciones de Sesión & Configuración"
                >
                  {currentUser?.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt={currentUser.displayName || 'Usuario'}
                      className="w-5 h-5 rounded-full object-cover border border-[#C9B896]"
                    />
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-[#181818] text-[#C9B896] font-bold text-[10px] flex items-center justify-center">
                      {(currentUser?.displayName || 'C').charAt(0)}
                    </div>
                  )}
                  <div className="text-left hidden sm:block">
                    <span className="text-xs font-bold text-[#181818] leading-tight">
                      {currentUser?.displayName || 'Carolina Restrepo'}
                    </span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-stone-500 transition-transform ${isUserDropdownOpen ? 'rotate-180 text-[#C9B896]' : ''}`} />
                </button>

                {/* Submenu Dropdown */}
                {isUserDropdownOpen && (
                  <div 
                    id="user-session-submenu-dropdown"
                    className="absolute right-0 mt-2 w-72 bg-[#FCFAF7] rounded-2xl border border-[#EFE6DA] shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150 text-[#181818]"
                  >
                    <div className="p-3 bg-[#181818] text-white border-b border-white/10">
                      <div className="text-xs font-bold text-white">
                        {currentUser?.displayName || 'Carolina Restrepo (Gerencia)'}
                      </div>
                      <div className="text-[10px] text-[#C9B896] truncate">
                        {currentUser?.email || 'gerencia@infinityweddingcartagena.com'}
                      </div>
                    </div>

                    <div className="p-2 space-y-1 text-xs">
                      {(currentUser?.role === 'super_admin' || currentUser?.role === 'staff') && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setIsUserDropdownOpen(false);
                              navigateTo('/app/proyectos');
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
                          >
                            <FolderKanban className="w-4 h-4 text-[#C9B896]" />
                            <span>Mis Proyectos ({projects.length})</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setIsUserDropdownOpen(false);
                              setIsAdminPanelOpen(true);
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
                          >
                            <ShieldCheck className="w-4 h-4 text-[#C9B896]" />
                            <span>Panel de Administración</span>
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          setIsConfigModalOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
                      >
                        <Settings className="w-4 h-4 text-[#C9B896]" />
                        <span>Configuración de Boda</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          handleExportBackup();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-[#C9B896]" />
                        <span>Exportar Backup JSON</span>
                      </button>

                      <div className="border-t border-[#EFE6DA] pt-1 mt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setIsUserDropdownOpen(false);
                            handleLogout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer font-medium"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Cerrar Sesión</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Notification Bell at the far right */}
              <div className="relative" ref={notificationsDropdownRef}>
                <button
                  id="btn-notifications-bell"
                  type="button"
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className={`relative p-2 rounded-xl border transition-all cursor-pointer shadow-xs ${
                    isNotificationsOpen || urgentPaymentAlerts.length > 0
                      ? 'bg-white border-[#EFE6DA] text-[#181818] hover:bg-[#F4EDE4]'
                      : 'bg-white border-[#EFE6DA] text-stone-600 hover:bg-[#F4EDE4]'
                  }`}
                  title="Notificaciones & Alertas de Vencimiento de Pagos"
                >
                  <Bell className={`w-4 h-4 ${urgentPaymentAlerts.length > 0 ? 'text-[#9B1C1C]' : 'text-stone-600'}`} />
                  
                  {urgentPaymentAlerts.length > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 rounded-full bg-[#E53E3E] text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-xs border-2 border-[#FAF7F2] animate-pulse">
                      {urgentPaymentAlerts.length}
                    </span>
                  )}
                </button>

                {/* Notification Dropdown Panel */}
                {isNotificationsOpen && (
                  <div 
                    id="dropdown-notifications-panel"
                    className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#FAF7F2] border border-[#EFE6DA] shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#EFE6DA]">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-[#C9B896]" />
                        <span className="font-serif font-bold text-sm text-[#181818]">
                          Notificaciones de Pagos
                        </span>
                      </div>

                      {urgentPaymentAlerts.length > 0 ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E53E3E] text-white">
                          {urgentPaymentAlerts.length} Urgentes
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Al día
                        </span>
                      )}
                    </div>

                    <div className="mt-3 space-y-2.5 max-h-80 overflow-y-auto pr-1">
                      {urgentPaymentAlerts.length > 0 ? (
                        urgentPaymentAlerts.map((alert) => (
                          <div 
                            key={alert.id}
                            className="p-3 rounded-xl bg-white border border-[#F5C2C7] shadow-xs hover:border-[#E53E3E] transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full ${alert.urgencyLevel === 'overdue' ? 'bg-[#E53E3E] animate-ping' : 'bg-amber-500'}`}></span>
                                <span className="text-xs font-bold text-[#181818] truncate max-w-[170px]">
                                  {alert.vendorName}
                                </span>
                              </div>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FDF2F2] text-[#9B1C1C]">
                                {alert.daysLeft < 0 ? `Vencido (${Math.abs(alert.daysLeft)}d)` : `Vence en ${alert.daysLeft}d`}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#EFE6DA] text-xs">
                              <span className="text-[11px] text-stone-500">{alert.category}</span>
                              <span className="font-mono font-bold text-[#9B1C1C]">
                                {formatCurrency(alert.pendingAmount, data?.details?.currency || 'COP')}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-6 text-xs text-stone-500">
                          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2 opacity-80" />
                          <p className="font-semibold text-[#181818]">Sin alertas pendientes</p>
                          <p className="text-[11px] mt-0.5">Todos los pagos a proveedores están al día.</p>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#EFE6DA]">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNotificationsOpen(false);
                          setActiveTab('budget');
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-[#C9B896]" />
                        <span>Gestionar en Presupuesto</span>
                        <ArrowRight className="w-3 h-3 text-[#C9B896]" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </header>

        {/* WORKSPACE CONTENT BODY */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
          {activeTab === 'dashboard' && (
            <Dashboard
              data={data}
              details={data.details}
              onUpdateDetails={handleUpdateDetails}
              guests={data.guests}
              tables={data.tables}
              budget={data.budget}
              timeline={data.timeline}
              tasks={data.tasks}
              vendors={data.vendors}
              onUpdateTimelineEvent={handleUpdateTimelineEvent}
              onUpdateTask={handleUpdateChecklistTask}
              onUpdateVendor={handleUpdateVendor}
              onUpdateBudgetItem={handleUpdateBudgetItem}
              onNavigate={(tab) => setActiveTab(tab)}
              onOpenLiveDay={() => setIsLiveDayOpen(true)}
              onOpenAI={() => setIsAIOpen(true)}
              onResetData={handleResetData}
              onExportBackup={handleExportBackup}
            />
          )}

          {activeTab === 'guests' && (
            <GuestsManager
              guests={data.guests || []}
              tables={data.tables || []}
              onAddGuest={handleAddGuest}
              onUpdateGuest={handleUpdateGuest}
              onDeleteGuest={handleDeleteGuest}
              currency={data.details?.currency || 'COP'}
              onOpenPortal={() => setActiveTab('portal')}
            />
          )}

          {activeTab === 'seating' && (
            <SeatingChartCanvas
              tables={data.tables || []}
              guests={data.guests || []}
              plans={data.plans || []}
              activePlanId={data.activePlanId || (data.plans && data.plans[0]?.id)}
              onUpdateTables={handleSaveTables}
              onUpdateGuest={handleUpdateGuest}
              onUpdatePlans={handleUpdatePlans}
              onSelectPlanId={(planId) => setData(prev => ({ ...prev, activePlanId: planId }))}
            />
          )}

          {activeTab === 'budget' && (
            <BudgetManager
              budget={data.budget || []}
              details={data.details}
              guests={data.guests || []}
              vendors={data.vendors || []}
              onAddBudgetItem={handleAddBudgetItem}
              onUpdateBudgetItem={handleUpdateBudgetItem}
              onDeleteBudgetItem={handleDeleteBudgetItem}
              onUpdateVendor={handleUpdateVendor}
              onNavigate={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'timeline' && (
            <TimelineManager
              timeline={data.timeline || []}
              details={data.details}
              vendors={data.vendors || []}
              onAddEvent={handleAddTimelineEvent}
              onUpdateEvent={handleUpdateTimelineEvent}
              onDeleteEvent={handleDeleteTimelineEvent}
              isLiveDayOpen={isLiveDayOpen}
              onCloseLiveDay={() => setIsLiveDayOpen(false)}
              onOpenLiveDay={() => setIsLiveDayOpen(true)}
              onOpenAI={() => setIsAIOpen(true)}
            />
          )}

          {activeTab === 'checklist' && (
            <ChecklistManager
              tasks={data.tasks || []}
              onAddTask={handleAddChecklistTask}
              onUpdateTask={handleUpdateChecklistTask}
              onDeleteTask={handleDeleteChecklistTask}
              onOpenAI={() => setIsAIOpen(true)}
            />
          )}

          {activeTab === 'vendors' && (
            <VendorsManager
              vendors={data.vendors || []}
              masterVendors={data.masterVendors || []}
              onAddVendor={handleAddVendor}
              onUpdateVendor={handleUpdateVendor}
              onDeleteVendor={handleDeleteVendor}
              onAddMasterVendor={handleAddMasterVendor}
              onUpdateMasterVendor={handleUpdateMasterVendor}
              onDeleteMasterVendor={handleDeleteMasterVendor}
              details={data.details}
              onUpdateDetails={handleUpdateDetails}
              currentUserEmail={currentUser?.email}
            />
          )}

          {activeTab === 'portal' && (
            <GuestWebPortal
              details={data.details}
              guests={data.guests || []}
              onGuestRsvpSubmit={handleGuestPortalRsvpSubmit}
            />
          )}
        </main>

        {/* SIDEBAR DRAWER */}
        <SidebarDrawer
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            setIsSidebarOpen(false);
          }}
          details={data.details}
          onUpdateDetails={handleUpdateDetails}
          onUpdateCurrency={handleUpdateCurrency}
          onOpenLiveDay={() => {
            setIsSidebarOpen(false);
            setIsLiveDayOpen(true);
          }}
          onOpenAI={() => {
            setIsSidebarOpen(false);
            setIsAIOpen(true);
          }}
          onResetData={handleResetData}
          onExportBackup={handleExportBackup}
          onBackToProjects={currentUser?.role !== 'client' ? () => {
            setIsSidebarOpen(false);
            navigateTo('/app/proyectos');
          } : undefined}
          projectsCount={projects.length}
        />

        {/* AI ASSISTANT */}
        <AIAssistantWidget
          isOpen={isAIOpen}
          onClose={() => setIsAIOpen(false)}
          weddingContext={data}
        />

        {/* CONFIG MODAL */}
        <WeddingConfigModal
          isOpen={isConfigModalOpen}
          onClose={() => setIsConfigModalOpen(false)}
          details={data.details}
          onUpdateDetails={handleUpdateDetails}
          onUpdateCurrency={handleUpdateCurrency}
        />

        {/* ADMIN PANEL */}
        {isAdminPanelOpen && currentUser && (
          <AdminPanel
            currentUser={currentUser}
            projects={projects}
            onClose={() => setIsAdminPanelOpen(false)}
          />
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // PUBLIC WEBSITE PAGES WITH UNIFIED NAVBAR & FOOTER
  // ----------------------------------------------------

  const handleOpenAboutModal = (tab: 'about' | 'mission' | 'vision' | 'team' = 'about') => {
    setAboutModalTab(tab);
    setIsAboutModalOpen(true);
  };

  const renderPublicPage = () => {
    // Exact matching for routes
    if (currentPath === '/journal') {
      return <JournalPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/brand') {
      return <BrandBookPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/inspiracion') {
      return <InspiracionPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/gastronomia') {
      return <GastronomiaPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/musica') {
      return <MusicaPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/puesta-en-escena') {
      return <PuestaEnEscenaPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/colecciones') {
      return <ColeccionesPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/servicios') {
      return <ServiciosPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath === '/locaciones') {
      return <LocacionesPage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }
    if (currentPath.startsWith('/locaciones/')) {
      const slug = currentPath.replace('/locaciones/', '');
      return <LocacionDetailPage slug={slug} onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
    }

    // Default: HOME PAGE (/)
    return <HomePage onNavigate={navigateTo} onOpenPlanModal={handleOpenPlanModal} />;
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#181818] flex flex-col font-sans selection:bg-[#C9B896]/30 selection:text-[#181818] relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 px-4 py-3 rounded-2xl bg-[#181818] text-[#FCFAF7] border border-[#C9B896] text-xs font-semibold shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C9B896] animate-pulse"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP NAVIGATION BAR */}
      <PublicNavbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        onOpenPlanModal={handleOpenPlanModal}
        onOpenLogin={() => setIsAuthModalOpen(true)}
        onEnterPlanner={() => {
          if (currentUser?.role === 'client') {
            navigateTo('/app/planner');
          } else {
            navigateTo('/app/proyectos');
          }
        }}
        isLoggedIn={!!currentUser}
        userName={currentUser?.displayName}
      />

      {/* FLOATING SOCIAL BAR */}
      <FloatingSocialBar />

      {/* ACTIVE PAGE CONTENT */}
      <main className="flex-1">
        {renderPublicPage()}
      </main>

      {/* BOTTOM FOOTER */}
      <PublicFooter
        onNavigate={navigateTo}
        onOpenAboutModal={handleOpenAboutModal}
        onOpenPlanModal={() => handleOpenPlanModal('Desde 60 Millones COP en adelante', 'Footer')}
      />

      {/* PLAN/QUOTE MODAL ("CONVERSEMOS") */}
      <PlaneaTuBodaModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialBudget={planModalBudget}
        sourceTitle={planModalSource}
      />

      {/* ABOUT INFINITY MODAL */}
      <AboutInfinityModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        initialTab={aboutModalTab}
        onPlanWedding={() => {
          setIsAboutModalOpen(false);
          handleOpenPlanModal('Desde 60 Millones COP en adelante', 'About Modal');
        }}
      />

      {/* CORPORATE AUTH MODAL */}
      <CorporateAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onUserChanged={(user) => {
          setCurrentUser(user);
          if (user) {
            showToast(`Bienvenido a Infinity, ${user.displayName}`);
            if (user.role === 'client') {
              navigateTo('/app/planner');
            } else {
              navigateTo('/app/proyectos');
            }
          } else {
            showToast('Sesión cerrada');
          }
        }}
        corporateEmail={data?.details?.corporateDriveEmail || 'gerencia@infinityweddingcartagena.com'}
      />

      {/* ADMIN PANEL */}
      {isAdminPanelOpen && currentUser && (
        <AdminPanel
          currentUser={currentUser}
          projects={projects}
          onClose={() => setIsAdminPanelOpen(false)}
        />
      )}

    </div>
  );
}
