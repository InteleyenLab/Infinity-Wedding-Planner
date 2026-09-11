import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  CircleDollarSign, 
  LayoutGrid, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  QrCode, 
  Download, 
  RotateCcw, 
  BellRing, 
  AlertTriangle, 
  AlertCircle, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  ShieldAlert, 
  DollarSign, 
  Store, 
  Check,
  CheckSquare,
  ListTodo,
  Flag
} from 'lucide-react';
import { Guest, TableItem, BudgetItem, TimelineEvent, WeddingDetails, ChecklistTask, Vendor, WeddingFullData } from '../types';
import { initialWeddingDetails } from '../data/initialData';
import { NavTab } from './SidebarDrawer';
import { formatCurrency } from '../utils/currency';

interface DashboardProps {
  data?: WeddingFullData;
  details?: WeddingDetails;
  onUpdateDetails?: (details: WeddingDetails) => void;
  guests?: Guest[];
  tables?: TableItem[];
  budget?: BudgetItem[];
  timeline?: TimelineEvent[];
  onUpdateTimelineEvent?: (event: TimelineEvent) => void;
  tasks?: ChecklistTask[];
  onUpdateTask?: (task: ChecklistTask) => void;
  vendors?: Vendor[];
  onUpdateVendor?: (vendor: Vendor) => void;
  onUpdateBudgetItem?: (item: BudgetItem) => void;
  onNavigate: (tab: NavTab) => void;
  onOpenLiveDay: () => void;
  onOpenAI: () => void;
  onResetData?: () => void;
  onExportBackup?: () => void;
}

export type UrgencyFilter = 'all' | 'urgent' | 'upcoming' | 'scheduled' | 'paid';

export interface DashboardPaymentAlert {
  id: string;
  sourceType: 'vendor' | 'budget';
  title: string;
  category: string;
  contactName?: string;
  phone?: string;
  email?: string;
  contractNumber?: string;
  totalCost: number;
  paidAmount: number;
  pendingAmount: number;
  dueDate: string;
  daysLeft: number;
  paymentTerms?: string;
  urgencyLevel: 'overdue' | 'critical' | 'upcoming' | 'scheduled' | 'paid';
  vendorRef?: Vendor;
  budgetRef?: BudgetItem;
}

export const Dashboard: React.FC<DashboardProps> = (props) => {
  const details = props.details || props.data?.details || initialWeddingDetails;
  const onUpdateDetails = props.onUpdateDetails || (() => {});
  const guests = props.guests || props.data?.guests || [];
  const tables = props.tables || props.data?.tables || [];
  const budget = props.budget || props.data?.budget || [];
  const timeline = props.timeline || props.data?.timeline || [];
  const onUpdateTimelineEvent = props.onUpdateTimelineEvent;
  const tasks = props.tasks || props.data?.tasks || [];
  const onUpdateTask = props.onUpdateTask;
  const vendors = props.vendors || props.data?.vendors || [];
  const onUpdateVendor = props.onUpdateVendor;
  const onUpdateBudgetItem = props.onUpdateBudgetItem;
  const onNavigate = props.onNavigate;
  const onOpenLiveDay = props.onOpenLiveDay;
  const onOpenAI = props.onOpenAI;
  const onResetData = props.onResetData || (() => {});
  const onExportBackup = props.onExportBackup || (() => {});
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [tempDetails, setTempDetails] = useState(details);
  const [alertFilter, setAlertFilter] = useState<UrgencyFilter>('all');

  // Quick Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedAlertForPayment, setSelectedAlertForPayment] = useState<DashboardPaymentAlert | null>(null);
  const [paymentAmountInput, setPaymentAmountInput] = useState<number>(0);
  const [paymentNotesInput, setPaymentNotesInput] = useState<string>('');

  useEffect(() => {
    setTempDetails(details);
  }, [details]);

  useEffect(() => {
    const calculateCountdown = () => {
      const target = new Date(`${details.weddingDate}T${details.weddingTime || '18:00'}:00`);
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateCountdown();
    const timer = setInterval(calculateCountdown, 1000);
    return () => clearInterval(timer);
  }, [details.weddingDate, details.weddingTime]);

  // Helper to calculate days to date
  const computeDaysRemaining = (dateStr: string): number => {
    if (!dateStr) return 999;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(dateStr);
    target.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Build unified Payment Alerts list based on Vendor profiles & Budget items
  const paymentAlerts: DashboardPaymentAlert[] = useMemo(() => {
    const alerts: DashboardPaymentAlert[] = [];

    // 1. Process Vendors saved profiles
    vendors.forEach((vendor) => {
      if (!vendor.paymentDueDate && vendor.depositPaid >= vendor.priceQuote) return;
      
      const pending = Math.max(0, vendor.priceQuote - vendor.depositPaid);
      const dueDate = vendor.paymentDueDate || details.weddingDate || '2026-09-01';
      const days = computeDaysRemaining(dueDate);

      let urgency: DashboardPaymentAlert['urgencyLevel'] = 'scheduled';
      if (pending === 0) {
        urgency = 'paid';
      } else if (days < 0) {
        urgency = 'overdue';
      } else if (days <= 5) {
        urgency = 'critical';
      } else if (days <= 15) {
        urgency = 'upcoming';
      } else {
        urgency = 'scheduled';
      }

      alerts.push({
        id: `alert-v-${vendor.id}`,
        sourceType: 'vendor',
        title: vendor.name,
        category: vendor.category,
        contactName: vendor.contactName,
        phone: vendor.phone,
        email: vendor.email,
        contractNumber: vendor.contractNumber,
        totalCost: vendor.priceQuote,
        paidAmount: vendor.depositPaid,
        pendingAmount: pending,
        dueDate: dueDate,
        daysLeft: days,
        paymentTerms: vendor.paymentTerms,
        urgencyLevel: urgency,
        vendorRef: vendor
      });
    });

    // 2. Process Budget items with due dates not directly duplicated by vendor
    budget.forEach((item) => {
      const existsInVendors = vendors.some(v => v.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 10)));
      if (existsInVendors) return;

      const pending = Math.max(0, item.actualCost - item.paidAmount);
      const dueDate = item.dueDate || details.weddingDate;
      const days = computeDaysRemaining(dueDate);

      let urgency: DashboardPaymentAlert['urgencyLevel'] = 'scheduled';
      if (pending === 0 || item.status === 'paid') {
        urgency = 'paid';
      } else if (days < 0) {
        urgency = 'overdue';
      } else if (days <= 5) {
        urgency = 'critical';
      } else if (days <= 15) {
        urgency = 'upcoming';
      } else {
        urgency = 'scheduled';
      }

      alerts.push({
        id: `alert-b-${item.id}`,
        sourceType: 'budget',
        title: item.name,
        category: item.category,
        totalCost: item.actualCost,
        paidAmount: item.paidAmount,
        pendingAmount: pending,
        dueDate: dueDate,
        daysLeft: days,
        paymentTerms: item.notes,
        urgencyLevel: urgency,
        budgetRef: item
      });
    });

    const urgencyOrder: Record<DashboardPaymentAlert['urgencyLevel'], number> = {
      overdue: 0,
      critical: 1,
      upcoming: 2,
      scheduled: 3,
      paid: 4
    };

    return alerts.sort((a, b) => {
      if (urgencyOrder[a.urgencyLevel] !== urgencyOrder[b.urgencyLevel]) {
        return urgencyOrder[a.urgencyLevel] - urgencyOrder[b.urgencyLevel];
      }
      return a.daysLeft - b.daysLeft;
    });
  }, [vendors, budget, details.weddingDate]);

  const filteredAlerts = useMemo(() => {
    if (alertFilter === 'all') return paymentAlerts.filter(a => a.pendingAmount > 0);
    if (alertFilter === 'urgent') return paymentAlerts.filter(a => a.pendingAmount > 0 && (a.urgencyLevel === 'overdue' || a.urgencyLevel === 'critical'));
    if (alertFilter === 'upcoming') return paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'upcoming');
    if (alertFilter === 'scheduled') return paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'scheduled');
    if (alertFilter === 'paid') return paymentAlerts.filter(a => a.pendingAmount === 0 || a.urgencyLevel === 'paid');
    return paymentAlerts.filter(a => a.pendingAmount > 0);
  }, [paymentAlerts, alertFilter]);

  const activePendingCount = paymentAlerts.filter(a => a.pendingAmount > 0).length;
  const overdueCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'overdue').length;
  const criticalCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'critical').length;
  const upcomingCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'upcoming').length;
  const scheduledCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'scheduled').length;
  const paidCount = paymentAlerts.filter(a => a.pendingAmount === 0 || a.urgencyLevel === 'paid').length;

  const urgentPendingAmount = paymentAlerts
    .filter(a => a.pendingAmount > 0 && (a.urgencyLevel === 'overdue' || a.urgencyLevel === 'critical' || a.urgencyLevel === 'upcoming'))
    .reduce((acc, a) => acc + a.pendingAmount, 0);

  // General KPIs
  const totalGuests = guests.reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);
  const confirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed').reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);
  const pendingGuests = guests.filter(g => g.rsvpStatus === 'pending').reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);

  const totalSpent = budget.reduce((acc, b) => acc + b.actualCost, 0);
  const totalPaid = budget.reduce((acc, b) => acc + b.paidAmount, 0);
  const totalBudget = details.totalBudgetGoal || 140000000;
  const budgetPercentage = Math.min(Math.round((totalSpent / totalBudget) * 100), 100);

  const assignedGuestsCount = tables.reduce((acc, t) => acc + t.assignedGuestIds.length, 0);
  const seatingPercentage = totalGuests > 0 ? Math.round((assignedGuestsCount / totalGuests) * 100) : 0;

  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const taskPercentage = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  // Auto-depurated upcoming timeline moments (only pending ones)
  const pendingTimeline = useMemo(() => {
    return timeline.filter(e => !e.isCompleted).slice(0, 4);
  }, [timeline]);

  const pendingTimelineCount = timeline.filter(e => !e.isCompleted).length;
  const completedTimelineCount = timeline.filter(e => e.isCompleted).length;

  const handleToggleTimelineEvent = (event: TimelineEvent) => {
    if (onUpdateTimelineEvent) {
      onUpdateTimelineEvent({ ...event, isCompleted: !event.isCompleted });
    }
  };

  // Auto-depurated sorted upcoming tasks for the priority tasks box (only pending active tasks)
  const upcomingTasks = useMemo(() => {
    const priorityWeight: Record<string, number> = { high: 0, medium: 1, low: 2 };
    return tasks
      .filter(t => !t.isCompleted) // Auto-clears completed items in real time!
      .sort((a, b) => {
        const weightA = priorityWeight[a.priority] ?? 1;
        const weightB = priorityWeight[b.priority] ?? 1;
        if (weightA !== weightB) {
          return weightA - weightB;
        }
        return (a.dueDate || '').localeCompare(b.dueDate || '');
      })
      .slice(0, 5);
  }, [tasks]);

  const handleToggleTask = (task: ChecklistTask) => {
    if (onUpdateTask) {
      onUpdateTask({ ...task, isCompleted: !task.isCompleted });
    }
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateDetails(tempDetails);
    setIsEditingDetails(false);
  };

  const handleOpenQuickPayment = (alert: DashboardPaymentAlert) => {
    setSelectedAlertForPayment(alert);
    setPaymentAmountInput(alert.pendingAmount);
    setPaymentNotesInput('');
    setPaymentModalOpen(true);
  };

  const handleConfirmQuickPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlertForPayment) return;

    const amountToAdd = Math.max(0, Number(paymentAmountInput));
    if (amountToAdd <= 0) return;

    if (selectedAlertForPayment.sourceType === 'vendor' && selectedAlertForPayment.vendorRef && onUpdateVendor) {
      const v = selectedAlertForPayment.vendorRef;
      const newDeposit = Math.min(v.priceQuote, v.depositPaid + amountToAdd);
      onUpdateVendor({
        ...v,
        depositPaid: newDeposit,
        isBooked: true,
        notes: paymentNotesInput ? `${v.notes || ''} | Abono: ${formatCurrency(amountToAdd, details.currency)} (${paymentNotesInput})` : v.notes
      });
    }

    if (selectedAlertForPayment.sourceType === 'budget' && selectedAlertForPayment.budgetRef && onUpdateBudgetItem) {
      const b = selectedAlertForPayment.budgetRef;
      const newPaid = Math.min(b.actualCost, b.paidAmount + amountToAdd);
      const newStatus = newPaid >= b.actualCost ? 'paid' : 'partial';
      onUpdateBudgetItem({
        ...b,
        paidAmount: newPaid,
        status: newStatus as any,
        notes: paymentNotesInput ? `${b.notes || ''} | Abono: ${formatCurrency(amountToAdd, details.currency)}` : b.notes
      });
    }

    setPaymentModalOpen(false);
    setSelectedAlertForPayment(null);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome & Countdown Card */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-b from-[#3D2E22] via-[#2B2018] to-[#1A130E] text-white p-6 sm:p-10 border border-[#5C4533] shadow-xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D9A86C]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#B88648]/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D9A86C]/15 border border-[#D9A86C]/30 text-[#EAD39E] text-xs uppercase tracking-widest font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              INFINITY WEDDING PLANNER
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-natural-title font-medium tracking-wide text-[#FAF6F0]">
              {details.coupleName1} & {details.coupleName2}
            </h1>
            
            <p className="text-sm sm:text-base text-[#D4C3B2] max-w-xl flex items-center justify-center lg:justify-start gap-2">
              <Calendar className="w-4 h-4 text-[#D9A86C] shrink-0" />
              <span>{details.weddingDate} a las {details.weddingTime} h</span>
              <span className="text-[#8C7665]">•</span>
              <MapPin className="w-4 h-4 text-[#D9A86C] shrink-0" />
              <span className="truncate">{details.venueName}, {details.city}</span>
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                id="btn-edit-wedding-details"
                onClick={() => setIsEditingDetails(true)}
                className="text-xs px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#EFE7DC] border border-white/15 transition-colors"
              >
                Editar datos de la boda
              </button>
              <button
                onClick={() => onNavigate('portal')}
                className="text-xs px-4 py-2 rounded-xl bg-[#D9A86C] hover:bg-[#C49560] text-[#2E241E] font-bold transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <QrCode className="w-3.5 h-3.5" />
                Ver Web & QR Invitados
              </button>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#EAD39E]">
              Cuenta Regresiva para el Gran Día
            </span>

            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-2xl sm:text-3xl font-bold font-natural-title text-[#FAF6F0] block">{timeLeft.days}</span>
                <span className="text-[10px] uppercase text-[#D4C3B2]">Días</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-2xl sm:text-3xl font-bold font-natural-title text-[#FAF6F0] block">{timeLeft.hours}</span>
                <span className="text-[10px] uppercase text-[#D4C3B2]">Horas</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-2xl sm:text-3xl font-bold font-natural-title text-[#FAF6F0] block">{timeLeft.minutes}</span>
                <span className="text-[10px] uppercase text-[#D4C3B2]">Min</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-2xl sm:text-3xl font-bold font-natural-title text-[#FAF6F0] block">{timeLeft.seconds}</span>
                <span className="text-[10px] uppercase text-[#D4C3B2]">Seg</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Guests KPI */}
        <div 
          onClick={() => onNavigate('guests')}
          className="cursor-pointer group p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] hover:border-[#A07038] shadow-xs hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7D6B5E]">Invitados & RSVP</span>
            <div className="p-2 rounded-xl bg-[#EADFCF] text-[#A07038] group-hover:bg-[#A07038] group-hover:text-white transition-colors">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-natural-title font-bold text-[#2E241E]">{totalGuests}</span>
            <span className="text-xs text-[#7D6B5E]">en lista</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[#6B5A4D]">
            <span className="text-[#3A7D44] font-semibold">✓ {confirmedGuests} confirmados</span>
            <span className="text-[#B88648]">⏳ {pendingGuests} pendientes</span>
          </div>
          <div className="w-full bg-[#E5DBCB] h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div 
              className="bg-[#3A7D44] h-full rounded-full transition-all" 
              style={{ width: `${totalGuests > 0 ? (confirmedGuests / totalGuests) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Budget KPI */}
        <div 
          onClick={() => onNavigate('budget')}
          className="cursor-pointer group p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] hover:border-[#A07038] shadow-xs hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7D6B5E]">Presupuesto Total</span>
            <div className="p-2 rounded-xl bg-[#EADFCF] text-[#A07038] group-hover:bg-[#A07038] group-hover:text-white transition-colors">
              <CircleDollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xl font-natural-title font-bold text-[#2E241E] break-words">
              {formatCurrency(totalSpent, details.currency)}
            </span>
            <span className="text-xs text-[#7D6B5E]">
              Meta: {formatCurrency(totalBudget, details.currency)}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[#6B5A4D]">
            <span>Abonado: <strong>{formatCurrency(totalPaid, details.currency)}</strong></span>
            <span className="text-[#8C5E2E] font-semibold">{budgetPercentage}% ejecutado</span>
          </div>
          <div className="w-full bg-[#E5DBCB] h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div 
              className="bg-[#A07038] h-full rounded-full transition-all" 
              style={{ width: `${budgetPercentage}%` }}
            />
          </div>
        </div>

        {/* Seating KPI */}
        <div 
          onClick={() => onNavigate('seating')}
          className="cursor-pointer group p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] hover:border-[#A07038] shadow-xs hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7D6B5E]">Plano 2D & Producción</span>
            <div className="p-2 rounded-xl bg-[#EADFCF] text-[#A07038] group-hover:bg-[#A07038] group-hover:text-white transition-colors">
              <LayoutGrid className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-natural-title font-bold text-[#2E241E]">{assignedGuestsCount}</span>
            <span className="text-xs text-[#7D6B5E]">/ {totalGuests} comensales</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[#6B5A4D]">
            <span>Mesas / Objetos: <strong>{tables.length}</strong></span>
            <span className="text-[#8C5E2E] font-semibold">{seatingPercentage}% sentados</span>
          </div>
          <div className="w-full bg-[#E5DBCB] h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div 
              className="bg-[#D9A86C] h-full rounded-full transition-all" 
              style={{ width: `${seatingPercentage}%` }}
            />
          </div>
        </div>

        {/* Tasks KPI */}
        <div 
          onClick={() => onNavigate('checklist')}
          className="cursor-pointer group p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] hover:border-[#A07038] shadow-xs hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7D6B5E]">Checklist & Tareas</span>
            <div className="p-2 rounded-xl bg-[#EADFCF] text-[#A07038] group-hover:bg-[#A07038] group-hover:text-white transition-colors">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-natural-title font-bold text-[#2E241E]">{completedTasks}</span>
            <span className="text-xs text-[#7D6B5E]">/ {tasks.length} completadas</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[#6B5A4D]">
            <span>Pendientes: <strong>{tasks.length - completedTasks}</strong></span>
            <span className="text-[#3A7D44] font-semibold">{taskPercentage}% listo</span>
          </div>
          <div className="w-full bg-[#E5DBCB] h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div 
              className="bg-[#3A7D44] h-full rounded-full transition-all" 
              style={{ width: `${taskPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECCIÓN EN RESUMEN: ALERTAS VISUALES Y FECHAS LÍMITE DE PAGO A PROVEEDORES */}
      {/* ========================================================================= */}
      <div id="section-summary-payment-alerts" className="p-6 rounded-3xl bg-[#FAF6F0] border-2 border-[#D6C4B0] shadow-md space-y-5">
        {/* Section Title & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#D6C4B0]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#EADFCF] text-[#6E4B27]">
              <BellRing className="w-5 h-5 animate-bounce text-[#A07038]" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-natural-title font-bold text-[#2E241E] flex items-center gap-2">
                Alertas Visuales & Fechas Límite de Pago a Proveedores
              </h2>
              <p className="text-xs text-[#7D6B5E]">
                Monitoreo activo según las fechas límite y términos guardados en el perfil de cada proveedor.
              </p>
            </div>
          </div>

          {/* Quick Urgency Summary Chips */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-3 py-1.5 rounded-xl bg-white border border-[#D6C4B0] text-xs flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#E53E3E] animate-ping"></span>
              <span className="text-[#9B1C1C] font-bold">{overdueCount + criticalCount}</span>
              <span className="text-[#6B5A4D]">Urgentes</span>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-white border border-[#D6C4B0] text-xs flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#DD6B20]"></span>
              <span className="text-[#C05621] font-bold">{upcomingCount}</span>
              <span className="text-[#6B5A4D]">Próximos</span>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-white border border-[#D6C4B0] text-xs flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#38A169]"></span>
              <span className="text-[#2F855A] font-bold">{activePendingCount}</span>
              <span className="text-[#6B5A4D]">Por Liquidar</span>
            </div>
          </div>
        </div>

        {/* Filter Pills for Alert Urgency */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => setAlertFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                alertFilter === 'all'
                  ? 'bg-[#2E241E] text-white shadow-xs'
                  : 'bg-white text-[#6B5A4D] border border-[#D6C4B0] hover:bg-[#EADFCF]'
              }`}
            >
              Pendientes Activos ({activePendingCount})
            </button>

            <button
              onClick={() => setAlertFilter('urgent')}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                alertFilter === 'urgent'
                  ? 'bg-[#E53E3E] text-white shadow-xs'
                  : 'bg-white text-[#9B1C1C] border border-[#F5C2C7] hover:bg-[#FDF2F2]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Urgentes / Vencidos ({overdueCount + criticalCount})
            </button>

            <button
              onClick={() => setAlertFilter('upcoming')}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                alertFilter === 'upcoming'
                  ? 'bg-[#DD6B20] text-white shadow-xs'
                  : 'bg-white text-[#C05621] border border-[#FBD38D] hover:bg-[#FFFAF0]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Próximos (4-15d) ({upcomingCount})
            </button>

            <button
              onClick={() => setAlertFilter('scheduled')}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                alertFilter === 'scheduled'
                  ? 'bg-[#A07038] text-white shadow-xs'
                  : 'bg-white text-[#6E4B27] border border-[#D6C4B0] hover:bg-[#FAF6F0]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Programados ({scheduledCount})
            </button>

            <button
              onClick={() => setAlertFilter('paid')}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                alertFilter === 'paid'
                  ? 'bg-[#2F855A] text-white shadow-xs'
                  : 'bg-white text-[#2F6637] border border-[#BDE0C7] hover:bg-[#F0FFF4]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Historial Liquidados ({paidCount})
            </button>
          </div>

          <button
            onClick={() => onNavigate('budget')}
            className="text-xs text-[#6E4B27] hover:underline font-semibold flex items-center gap-1 shrink-0"
          >
            Ver Control de Presupuesto <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Alerts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAlerts.length === 0 ? (
            <div className="col-span-full p-8 text-center bg-white rounded-2xl border border-[#D6C4B0] text-[#7D6B5E] text-xs space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#3A7D44] mx-auto animate-bounce" />
              <p className="font-semibold text-base text-[#2E241E]">
                {alertFilter === 'paid'
                  ? 'Aún no hay pagos completamente liquidados en el historial.'
                  : '✨ ¡Todo al día! No tienes compromisos financieros pendientes en esta categoría.'}
              </p>
              <p className="text-xs text-[#7D6B5E]">
                {alertFilter === 'all' && activePendingCount === 0
                  ? 'Todos tus proveedores están 100% liquidados y la bandeja de alertas se encuentra totalmente limpia.'
                  : 'Los pagos liquidados se archivan automáticamente para mantener este panel despejado.'}
              </p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const isPaid = alert.urgencyLevel === 'paid';
              const isOverdue = alert.urgencyLevel === 'overdue';
              const isCritical = alert.urgencyLevel === 'critical';
              const isUpcoming = alert.urgencyLevel === 'upcoming';
              const pctPaid = alert.totalCost > 0 ? Math.round((alert.paidAmount / alert.totalCost) * 100) : 0;

              return (
                <div
                  key={alert.id}
                  className={`rounded-2xl p-4.5 border transition-all shadow-xs flex flex-col justify-between space-y-3.5 ${
                    isOverdue
                      ? 'bg-[#FFF5F5] border-[#FEB2B2] ring-1 ring-[#E53E3E]/30'
                      : isCritical
                      ? 'bg-[#FFFAF0] border-[#FBD38D] ring-1 ring-[#DD6B20]/30'
                      : isUpcoming
                      ? 'bg-[#FEFCF6] border-[#E2D5C3]'
                      : isPaid
                      ? 'bg-[#F0FFF4] border-[#C6F6D5]'
                      : 'bg-white border-[#D6C4B0]'
                  }`}
                >
                  <div className="space-y-2">
                    {/* Category & Status Badge */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-[#EADFCF] text-[#5C4028] border border-[#D6C4B0]">
                        {alert.category}
                      </span>

                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        isOverdue
                          ? 'bg-[#E53E3E] text-white animate-pulse'
                          : isCritical
                          ? 'bg-[#DD6B20] text-white'
                          : isUpcoming
                          ? 'bg-[#FEF7EC] text-[#B76E00] border border-[#EEDBBA]'
                          : isPaid
                          ? 'bg-[#E8F4EC] text-[#2F6637] border border-[#BDE0C7]'
                          : 'bg-[#FAF6F0] text-[#7D6B5E] border border-[#D6C4B0]'
                      }`}>
                        {isOverdue ? (
                          <>
                            <AlertCircle className="w-3 h-3" />
                            {alert.daysLeft < 0 ? `Vencido hace ${Math.abs(alert.daysLeft)}d` : '¡Vence Hoy!'}
                          </>
                        ) : isCritical ? (
                          <>
                            <AlertTriangle className="w-3 h-3" />
                            {alert.daysLeft === 0 ? '¡Vence Hoy!' : `Vence en ${alert.daysLeft} días`}
                          </>
                        ) : isUpcoming ? (
                          <>
                            <Clock className="w-3 h-3" />
                            Vence en {alert.daysLeft} días
                          </>
                        ) : isPaid ? (
                          <>
                            <Check className="w-3 h-3" />
                            100% Liquidado
                          </>
                        ) : (
                          <>
                            <Calendar className="w-3 h-3" />
                            En {alert.daysLeft} días
                          </>
                        )}
                      </span>
                    </div>

                    {/* Title & Contact Details */}
                    <div>
                      <h3 className="font-natural-title font-bold text-[#2E241E] text-base leading-snug">
                        {alert.title}
                      </h3>
                      {alert.contactName && (
                        <p className="text-[11px] text-[#6B5A4D] mt-0.5">
                          Contacto: <strong>{alert.contactName}</strong> {alert.contractNumber && <span className="font-mono text-[#8C7A6D]">({alert.contractNumber})</span>}
                        </p>
                      )}
                    </div>

                    {/* Payment Terms Condition */}
                    {alert.paymentTerms && (
                      <p className="text-[11px] text-[#6E4B27] bg-[#F4EFE6] px-2.5 py-1.5 rounded-xl border border-[#E2D5C3] line-clamp-2">
                        <span className="font-semibold">Condición:</span> {alert.paymentTerms}
                      </p>
                    )}
                  </div>

                  {/* Financial Breakdown & Progress Bar */}
                  <div className="p-3 rounded-xl bg-white border border-[#E6DCce] text-xs space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#7D6B5E]">Total Contrato:</span>
                      <span className="font-bold text-[#2E241E] font-mono">
                        {formatCurrency(alert.totalCost, details.currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#3A7D44]">Abonado ({pctPaid}%):</span>
                      <span className="font-semibold text-[#3A7D44] font-mono">
                        {formatCurrency(alert.paidAmount, details.currency)}
                      </span>
                    </div>

                    <div className="w-full bg-[#EADFCF] h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isPaid ? 'bg-[#2F855A]' : isOverdue ? 'bg-[#E53E3E]' : isCritical ? 'bg-[#DD6B20]' : 'bg-[#A07038]'
                        }`}
                        style={{ width: `${Math.min(100, pctPaid)}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between text-[11.5px] pt-1.5 border-t border-[#E6DCce]">
                      <span className="font-bold text-[#B88648]">Saldo a Liquidar:</span>
                      <span className={`font-mono font-bold ${isOverdue ? 'text-[#9B1C1C] text-sm' : isCritical ? 'text-[#C05621]' : 'text-[#B88648]'}`}>
                        {alert.pendingAmount > 0 ? formatCurrency(alert.pendingAmount, details.currency) : '✓ $0'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10.5px] text-[#7D6B5E] pt-1">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="w-3 h-3 text-[#A07038]" />
                        Fecha Límite:
                      </span>
                      <span className="font-bold text-[#2E241E]">{alert.dueDate}</span>
                    </div>
                  </div>

                  {/* Actions & Contact Buttons */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5">
                      {alert.phone && (
                        <a
                          href={`tel:${alert.phone}`}
                          className="p-2 rounded-xl bg-white text-[#5C4028] border border-[#D6C4B0] hover:bg-[#A07038] hover:text-white transition-colors"
                          title={`Llamar a ${alert.contactName || alert.title}: ${alert.phone}`}
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {alert.email && (
                        <a
                          href={`mailto:${alert.email}`}
                          className="p-2 rounded-xl bg-white text-[#5C4028] border border-[#D6C4B0] hover:bg-[#A07038] hover:text-white transition-colors"
                          title={`Email a ${alert.email}`}
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {alert.vendorRef && (
                        <button
                          onClick={() => onNavigate('vendors')}
                          className="p-2 rounded-xl bg-white text-[#5C4028] border border-[#D6C4B0] hover:bg-[#A07038] hover:text-white transition-colors"
                          title="Ver Ficha Completa del Proveedor"
                        >
                          <Store className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {alert.pendingAmount > 0 ? (
                      <button
                        onClick={() => handleOpenQuickPayment(alert)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs transition-all flex items-center gap-1 ${
                          isOverdue 
                            ? 'bg-[#E53E3E] hover:bg-[#9B1C1C]' 
                            : isCritical 
                            ? 'bg-[#DD6B20] hover:bg-[#C05621]' 
                            : 'bg-[#A07038] hover:bg-[#8C5E2E]'
                        }`}
                      >
                        <DollarSign className="w-3.5 h-3.5" />
                        Registrar Pago
                      </button>
                    ) : (
                      <span className="text-[11px] font-bold text-[#2F6637] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Al día
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Two Column Section: Timeline Preview & Priorities Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Timeline Preview - Auto-depuration of completed moments */}
        <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#D6C4B0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-[#EADFCF] text-[#6E4B27]">
                  <Clock className="w-4 h-4 text-[#A07038]" />
                </div>
                <div>
                  <h2 className="text-lg font-natural-title font-bold text-[#2E241E]">
                    Itinerario del Día de la Boda
                  </h2>
                </div>
              </div>
              <button
                onClick={() => onNavigate('timeline')}
                className="text-xs text-[#6E4B27] hover:underline font-semibold flex items-center gap-1"
              >
                Ver todo ({completedTimelineCount}/{timeline.length}) <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3">
              {pendingTimeline.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#7D6B5E] bg-white rounded-2xl border border-[#E6DCce] space-y-2">
                  <CheckCircle2 className="w-9 h-9 text-[#3A7D44] mx-auto animate-bounce" />
                  <p className="font-semibold text-sm text-[#2E241E]">✨ ¡Itinerario 100% Ejecutado!</p>
                  <p>Todos los momentos del día de la boda han sido completados y la lista se mantiene limpia.</p>
                </div>
              ) : (
                pendingTimeline.map((event) => (
                  <div 
                    key={event.id}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#E6DCce] shadow-2xs hover:border-[#A07038] transition-all group"
                  >
                    <button
                      onClick={() => handleToggleTimelineEvent(event)}
                      className="mt-1 w-5 h-5 rounded-lg border border-[#C4B3A3] hover:border-[#3A7D44] hover:bg-[#E8F4EC] bg-white flex items-center justify-center transition-colors shrink-0"
                      title="Marcar momento como ejecutado (se auto-depura al instante)"
                    >
                      <Check className="w-3.5 h-3.5 text-[#3A7D44] opacity-40 group-hover:opacity-100 transition-opacity" />
                    </button>

                    <span className="px-2 py-1 rounded-lg bg-[#EADFCF] text-[#5C4028] font-mono text-xs font-bold shrink-0">
                      {event.time}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[#2E241E] truncate">{event.title}</p>
                        <span className="text-[9.5px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF6F0] text-[#7D6B5E] border border-[#D6C4B0] shrink-0">
                          {event.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#7D6B5E] truncate mt-0.5">
                        {event.location} • Resp: <strong>{event.responsiblePerson}</strong>
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E6DCce] flex items-center justify-between text-xs text-[#7D6B5E]">
            <span>{pendingTimelineCount} momentos por ocurrir ({completedTimelineCount} ejecutados)</span>
            <button
              onClick={onOpenLiveDay}
              className="text-[#6E4B27] font-semibold hover:underline"
            >
              Abrir vista coordinador en vivo
            </button>
          </div>
        </div>

        {/* NEW REPLACEMENT PANEL: Próximas Tareas Críticas & Prioridades Nupciales - Auto-depuration */}
        <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#D6C4B0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-[#EADFCF] text-[#6E4B27]">
                  <ListTodo className="w-4 h-4 text-[#A07038]" />
                </div>
                <div>
                  <h2 className="text-lg font-natural-title font-bold text-[#2E241E]">
                    Próximas Tareas Críticas & Prioridades
                  </h2>
                </div>
              </div>
              <button
                onClick={() => onNavigate('checklist')}
                className="text-xs text-[#6E4B27] hover:underline font-semibold flex items-center gap-1"
              >
                Ver checklist ({completedTasks}/{tasks.length}) <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Task list with interactive quick-check and auto-clear */}
            <div className="space-y-2.5">
              {upcomingTasks.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#7D6B5E] bg-white rounded-2xl border border-[#E6DCce] space-y-2">
                  <CheckCircle2 className="w-9 h-9 text-[#3A7D44] mx-auto animate-bounce" />
                  <p className="font-semibold text-sm text-[#2E241E]">✨ ¡Todas las tareas críticas al día!</p>
                  <p>No tienes tareas pendientes urgentes en la lista activa. Panel 100% limpio.</p>
                </div>
              ) : (
                upcomingTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                      task.priority === 'high'
                        ? 'bg-white border-[#FBD38D] shadow-2xs ring-1 ring-[#DD6B20]/20'
                        : 'bg-white border-[#E6DCce]'
                    }`}
                  >
                    <button
                      onClick={() => handleToggleTask(task)}
                      className="mt-0.5 w-5 h-5 rounded-lg border border-[#C4B3A3] hover:border-[#3A7D44] hover:bg-[#E8F4EC] bg-white flex items-center justify-center transition-colors shrink-0 group"
                      title="Completar tarea (se auto-depura al instante)"
                    >
                      <Check className="w-3.5 h-3.5 text-[#3A7D44] opacity-40 group-hover:opacity-100 transition-opacity" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold truncate text-[#2E241E]">
                          {task.title}
                        </p>

                        <span className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          task.priority === 'high'
                            ? 'bg-[#FDF2F2] text-[#9B1C1C] border border-[#FEB2B2]'
                            : task.priority === 'medium'
                            ? 'bg-[#FEF7EC] text-[#B76E00]'
                            : 'bg-[#FAF6F0] text-[#7D6B5E]'
                        }`}>
                          {task.priority === 'high' ? 'Urgente' : task.priority === 'medium' ? 'Media' : 'Baja'}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#7D6B5E]">
                        <span className="truncate">
                          {task.category} {task.assignedTo ? `• Resp: ${task.assignedTo}` : ''}
                        </span>
                        {task.dueDate && (
                          <span className="font-mono text-[10px] text-[#6E4B27] shrink-0 font-medium">
                            Vence: {task.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E6DCce] flex items-center justify-between text-xs text-[#7D6B5E]">
            <div className="flex items-center gap-2">
              <span className="text-[#3A7D44] font-bold">Progreso: {taskPercentage}%</span>
              <span>({completedTasks} de {tasks.length} hitos)</span>
            </div>
            <button
              onClick={() => onNavigate('checklist')}
              className="text-[#6E4B27] font-semibold hover:underline"
            >
              Gestionar todas las tareas
            </button>
          </div>
        </div>
      </div>

      {/* Quick Payment Register Modal */}
      {paymentModalOpen && selectedAlertForPayment && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPaymentModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-md rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A07038]">
                  Registro de Desembolso / Liquidación
                </span>
                <h3 className="text-lg font-natural-title font-bold text-[#2E241E] mt-0.5">
                  {selectedAlertForPayment.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(false)}
                className="p-1.5 rounded-xl text-[#7D6B5E] hover:bg-[#EADFCF] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#D6C4B0] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#7D6B5E]">Importe Total:</span>
                <span className="font-bold text-[#2E241E] font-mono">
                  {formatCurrency(selectedAlertForPayment.totalCost, details.currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D6B5E]">Pagado Hasta Ahora:</span>
                <span className="font-semibold text-[#3A7D44] font-mono">
                  {formatCurrency(selectedAlertForPayment.paidAmount, details.currency)}
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-[#E6DCce] font-bold">
                <span className="text-[#B88648]">Saldo Pendiente:</span>
                <span className="font-mono text-[#B88648]">
                  {formatCurrency(selectedAlertForPayment.pendingAmount, details.currency)}
                </span>
              </div>
            </div>

            <form onSubmit={handleConfirmQuickPayment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">
                  Monto a Abonar / Liquidar ({details.currency}) *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    required
                    min={1}
                    max={selectedAlertForPayment.pendingAmount}
                    value={paymentAmountInput}
                    onChange={(e) => setPaymentAmountInput(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono font-bold rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                  <button
                    type="button"
                    onClick={() => setPaymentAmountInput(selectedAlertForPayment.pendingAmount)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-[#EADFCF] text-[10px] font-bold text-[#6E4B27] hover:bg-[#D6C4B0]"
                  >
                    Liquidar 100%
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">
                  Comprobante o Nota de Transferencia (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej. Transferencia Bancolombia Ref #990145"
                  value={paymentNotesInput}
                  onChange={(e) => setPaymentNotesInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D6C4B0]">
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-[#2F855A] text-white hover:bg-[#276749] shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Confirmar Pago
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer Utility & Backup bar */}
      <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#D6C4B0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7D6B5E]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#2E241E]">INFINITY</span>
          <span>• Sistema de Gestión Nupcial y Protocolo</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onExportBackup}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D6C4B0] hover:bg-[#EADFCF] text-[#2E241E] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#A07038]" />
            Exportar Respaldo JSON
          </button>
          <button
            onClick={onResetData}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D6C4B0] hover:bg-[#FBEAEB] text-[#9C3D3D] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restablecer Demo
          </button>
        </div>
      </div>

      {/* Edit Wedding Details Modal */}
      {isEditingDetails && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsEditingDetails(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-xl rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
              <h3 className="text-xl font-natural-title font-bold text-[#2E241E]">
                Configurar Datos Principales de la Boda
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingDetails(false)}
                className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSaveDetails} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Nombre Novia / Pareja 1</label>
                  <input
                    type="text"
                    required
                    value={tempDetails.coupleName1}
                    onChange={(e) => setTempDetails({ ...tempDetails, coupleName1: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Nombre Novio / Pareja 2</label>
                  <input
                    type="text"
                    required
                    value={tempDetails.coupleName2}
                    onChange={(e) => setTempDetails({ ...tempDetails, coupleName2: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Fecha del Evento</label>
                  <input
                    type="date"
                    required
                    value={tempDetails.weddingDate}
                    onChange={(e) => setTempDetails({ ...tempDetails, weddingDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Hora de Ceremonia</label>
                  <input
                    type="time"
                    required
                    value={tempDetails.weddingTime}
                    onChange={(e) => setTempDetails({ ...tempDetails, weddingTime: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Lugar / Hotel / Finca</label>
                  <input
                    type="text"
                    required
                    value={tempDetails.venueName}
                    onChange={(e) => setTempDetails({ ...tempDetails, venueName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Ciudad</label>
                  <input
                    type="text"
                    value={tempDetails.city}
                    onChange={(e) => setTempDetails({ ...tempDetails, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Meta de Presupuesto ({details.currency})</label>
                  <input
                    type="number"
                    value={tempDetails.totalBudgetGoal}
                    onChange={(e) => setTempDetails({ ...tempDetails, totalBudgetGoal: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Código de Vestimenta (Dress Code)</label>
                  <input
                    type="text"
                    value={tempDetails.dressCode}
                    onChange={(e) => setTempDetails({ ...tempDetails, dressCode: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D6C4B0]">
                <button
                  type="button"
                  onClick={() => setIsEditingDetails(false)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] text-white hover:bg-[#8C5E2E]"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
