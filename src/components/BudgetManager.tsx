import React, { useState, useMemo } from 'react';
import { 
  CircleDollarSign, 
  Plus, 
  Search, 
  Download, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit3, 
  CreditCard,
  AlertTriangle,
  AlertCircle,
  Calendar,
  Eye,
  X,
  Check,
  DollarSign
} from 'lucide-react';
import { BudgetItem, BudgetCategory, PaymentStatus, PaymentMethod, WeddingDetails, Guest, Vendor } from '../types';
import { formatCurrency, formatCurrencyCompact } from '../utils/currency';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

interface BudgetManagerProps {
  budget: BudgetItem[];
  onAddBudgetItem: (item: BudgetItem) => void;
  onUpdateBudgetItem: (item: BudgetItem) => void;
  onDeleteBudgetItem: (id: string) => void;
  details: WeddingDetails;
  guests: Guest[];
  vendors?: Vendor[];
  onUpdateVendor?: (vendor: Vendor) => void;
  onNavigate?: (tab: any) => void;
}

export type UrgencyFilter = 'all' | 'urgent' | 'upcoming' | 'scheduled' | 'paid';

export interface PaymentAlertItem {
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
  paymentMethod?: PaymentMethod;
  payer?: string;
  urgencyLevel: 'overdue' | 'critical' | 'upcoming' | 'scheduled' | 'paid';
  vendorRef?: Vendor;
  budgetRef?: BudgetItem;
}

export const BudgetManager: React.FC<BudgetManagerProps> = ({
  budget,
  onAddBudgetItem,
  onUpdateBudgetItem,
  onDeleteBudgetItem,
  details,
  guests,
  vendors = [],
  onUpdateVendor,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedMethod, setSelectedMethod] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [alertFilter, setAlertFilter] = useState<UrgencyFilter>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);
  const [viewingItem, setViewingItem] = useState<BudgetItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<BudgetItem | null>(null);

  // Quick Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedAlertForPayment, setSelectedAlertForPayment] = useState<PaymentAlertItem | null>(null);
  const [paymentAmountInput, setPaymentAmountInput] = useState<number>(0);
  const [paymentNotesInput, setPaymentNotesInput] = useState<string>('');

  const defaultItem: Omit<BudgetItem, 'id'> = {
    name: '',
    category: 'venue',
    estimatedCost: 0,
    actualCost: 0,
    paidAmount: 0,
    dueDate: new Date().toISOString().slice(0, 10),
    status: 'unpaid',
    payer: 'Pareja',
    paymentMethod: 'Transferencia Bancaria',
    notes: ''
  };

  const [formData, setFormData] = useState<Omit<BudgetItem, 'id'>>(defaultItem);

  const categoriesMap: Record<BudgetCategory, string> = {
    venue: 'Lugar & Casa de Playa',
    catering: 'Banquete & Bebidas',
    photo_video: 'Fotografía & Vídeo Dron',
    attire_beauty: 'Vestuario, Maquillaje & Belleza',
    music_entertainment: 'Sonido, Luces Robóticas & DJ',
    flowers_decor: 'Flores, Arco & Decoración',
    stationery_gifts: 'Papelería, Recuerdos & Regalos',
    transport_lodging: 'Transporte & Alojamiento',
    ceremony_rings: 'Ceremonia & Alianzas',
    other: 'Imprevistos & Varios'
  };

  const paymentMethodsList: PaymentMethod[] = [
    'Transferencia Bancaria',
    'Consignación',
    'Tarjeta de Crédito / Débito',
    'Efectivo',
    'PSE / Nequi / Daviplata',
    'Pendiente'
  ];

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

  // Build unified Payment Alerts list based on Vendor profiles and Budget items
  const paymentAlerts: PaymentAlertItem[] = useMemo(() => {
    const alerts: PaymentAlertItem[] = [];

    // 1. Process Vendors saved profiles
    vendors.forEach((vendor) => {
      if (!vendor.paymentDueDate && vendor.depositPaid >= vendor.priceQuote) return;
      
      const pending = Math.max(0, vendor.priceQuote - vendor.depositPaid);
      const dueDate = vendor.paymentDueDate || details.weddingDate || '2026-09-01';
      const days = computeDaysRemaining(dueDate);

      let urgency: PaymentAlertItem['urgencyLevel'] = 'scheduled';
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
        paymentMethod: 'Transferencia Bancaria',
        urgencyLevel: urgency,
        vendorRef: vendor
      });
    });

    // 2. Process Budget items with due dates not directly duplicated by vendor
    budget.forEach((item) => {
      // If there is already a vendor with the exact same name, skip to prevent duplicates
      const existsInVendors = vendors.some(v => v.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 10)));
      if (existsInVendors) return;

      const pending = Math.max(0, item.actualCost - item.paidAmount);
      const dueDate = item.dueDate || details.weddingDate;
      const days = computeDaysRemaining(dueDate);

      let urgency: PaymentAlertItem['urgencyLevel'] = 'scheduled';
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
        category: categoriesMap[item.category] || 'Otros',
        totalCost: item.actualCost,
        paidAmount: item.paidAmount,
        pendingAmount: pending,
        dueDate: dueDate,
        daysLeft: days,
        paymentTerms: item.notes,
        paymentMethod: item.paymentMethod,
        payer: item.payer,
        urgencyLevel: urgency,
        budgetRef: item
      });
    });

    // Sort by urgency order: overdue first, then critical, upcoming, scheduled, paid
    const urgencyOrder: Record<PaymentAlertItem['urgencyLevel'], number> = {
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

  // Filtered alerts based on selected urgency tab
  const filteredAlerts = useMemo(() => {
    if (alertFilter === 'all') return paymentAlerts.filter(a => a.pendingAmount > 0);
    if (alertFilter === 'urgent') return paymentAlerts.filter(a => a.pendingAmount > 0 && (a.urgencyLevel === 'overdue' || a.urgencyLevel === 'critical'));
    if (alertFilter === 'upcoming') return paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'upcoming');
    if (alertFilter === 'scheduled') return paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'scheduled');
    if (alertFilter === 'paid') return paymentAlerts.filter(a => a.pendingAmount === 0 || a.urgencyLevel === 'paid');
    return paymentAlerts.filter(a => a.pendingAmount > 0);
  }, [paymentAlerts, alertFilter]);

  // Alert KPI metrics
  const activePendingCount = paymentAlerts.filter(a => a.pendingAmount > 0).length;
  const overdueCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'overdue').length;
  const criticalCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'critical').length;
  const upcomingCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'upcoming').length;
  const scheduledCount = paymentAlerts.filter(a => a.pendingAmount > 0 && a.urgencyLevel === 'scheduled').length;
  const paidCount = paymentAlerts.filter(a => a.pendingAmount === 0 || a.urgencyLevel === 'paid').length;

  const urgentPendingAmount = paymentAlerts
    .filter(a => a.pendingAmount > 0 && (a.urgencyLevel === 'overdue' || a.urgencyLevel === 'critical' || a.urgencyLevel === 'upcoming'))
    .reduce((acc, a) => acc + a.pendingAmount, 0);

  // Overall Financial Calculations with Full Exact Numbers
  const totalEstimated = budget.reduce((acc, b) => acc + b.estimatedCost, 0);
  const totalActual = budget.reduce((acc, b) => acc + b.actualCost, 0);
  const totalPaid = budget.reduce((acc, b) => acc + b.paidAmount, 0);
  const totalPending = Math.max(0, totalActual - totalPaid);
  const totalBudgetGoal = details.totalBudgetGoal || 140000000;

  const totalGuestsCount = guests.reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0) || 1;
  const costPerGuest = Math.round(totalActual / totalGuestsCount);

  // Budget Table Filtering
  const filteredBudget = budget.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.paymentMethod && item.paymentMethod.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    const matchesMethod = selectedMethod === 'all' || item.paymentMethod === selectedMethod;
    return matchesSearch && matchesCategory && matchesStatus && matchesMethod;
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData(defaultItem);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: BudgetItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      estimatedCost: item.estimatedCost,
      actualCost: item.actualCost,
      paidAmount: item.paidAmount,
      dueDate: item.dueDate,
      status: item.status,
      payer: item.payer,
      paymentMethod: item.paymentMethod || 'Transferencia Bancaria',
      notes: item.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    let computedStatus: PaymentStatus = 'unpaid';
    if (formData.paidAmount >= formData.actualCost && formData.actualCost > 0) {
      computedStatus = 'paid';
    } else if (formData.paidAmount > 0) {
      computedStatus = 'partial';
    }

    if (editingItem) {
      onUpdateBudgetItem({
        ...editingItem,
        ...formData,
        status: computedStatus
      });
    } else {
      const newItem: BudgetItem = {
        id: `b-${Date.now()}`,
        ...formData,
        status: computedStatus
      };
      onAddBudgetItem(newItem);
    }
    setIsModalOpen(false);
  };

  // Open quick payment modal
  const handleOpenQuickPayment = (alert: PaymentAlertItem) => {
    setSelectedAlertForPayment(alert);
    setPaymentAmountInput(alert.pendingAmount);
    setPaymentNotesInput('');
    setPaymentModalOpen(true);
  };

  // Confirm quick payment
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
        notes: paymentNotesInput ? `${v.notes || ''} | Abono registrado: ${formatCurrency(amountToAdd, details.currency)} (${paymentNotesInput})` : v.notes
      });
    }

    if (selectedAlertForPayment.sourceType === 'budget' && selectedAlertForPayment.budgetRef) {
      const b = selectedAlertForPayment.budgetRef;
      const newPaid = Math.min(b.actualCost, b.paidAmount + amountToAdd);
      const newStatus: PaymentStatus = newPaid >= b.actualCost ? 'paid' : 'partial';
      onUpdateBudgetItem({
        ...b,
        paidAmount: newPaid,
        status: newStatus,
        notes: paymentNotesInput ? `${b.notes || ''} | Abono: ${formatCurrency(amountToAdd, details.currency)}` : b.notes
      });
    }

    setPaymentModalOpen(false);
    setSelectedAlertForPayment(null);
  };

  const handleExportCSV = () => {
    const headers = ['Partida / Concepto', 'Categoría', 'Estimado', 'Real / Contratado', 'Pagado', 'Pendiente', 'Método de Pago', 'Vencimiento', 'Estado', 'Pagador', 'Notas'];
    const rows = filteredBudget.map(b => [
      `"${b.name}"`,
      `"${categoriesMap[b.category]}"`,
      b.estimatedCost,
      b.actualCost,
      b.paidAmount,
      b.actualCost - b.paidAmount,
      `"${b.paymentMethod || 'Transferencia Bancaria'}"`,
      b.dueDate,
      b.status,
      b.payer,
      `"${b.notes || ''}"`
    ].join(','));

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `infinity-presupuesto-cartagena-${details.currency}-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getMethodBadgeClass = (method?: PaymentMethod) => {
    switch (method) {
      case 'Transferencia Bancaria':
        return 'bg-[#EBF3FB] text-[#205493] border-[#C2DBF5]';
      case 'PSE / Nequi / Daviplata':
        return 'bg-[#F4EBFB] text-[#6A1B9A] border-[#DEC4F5]';
      case 'Tarjeta de Crédito / Débito':
        return 'bg-[#FEF7EC] text-[#8C6621] border-[#EEDBBA]';
      case 'Consignación':
        return 'bg-[#EAF5EC] text-[#246A36] border-[#BFE0C8]';
      case 'Efectivo':
        return 'bg-[#F2F0ED] text-[#4A4036] border-[#D6CFC7]';
      default:
        return 'bg-[#FAF6F0] text-[#7D6B5E] border-[#D6C4B0]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-natural-title font-bold text-[#2E241E] flex items-center gap-2">
            <CircleDollarSign className="w-6 h-6 text-[#A07038]" />
            Control Presupuestario & Flujo de Pagos
          </h1>
          <p className="text-xs sm:text-sm text-[#7D6B5E] mt-0.5">
            Monitoreo en cifras completas de gastos, desembolsos y estados de pago para la boda en Cartagena.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#D6C4B0] hover:bg-[#EADFCF] text-xs font-semibold text-[#2E241E] transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-[#A07038]" />
            Exportar CSV
          </button>

          <button
            id="btn-add-budget-item"
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] text-xs font-semibold text-white shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Añadir Partida
          </button>
        </div>
      </div>

      {/* Financial KPI Dashboard Cards with FULL NUMBERS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Budget Target */}
        <div className="p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] shadow-xs">
          <div className="text-xs font-semibold text-[#7D6B5E] uppercase tracking-wider">Meta de Inversión</div>
          <div className="text-xl sm:text-2xl font-natural-title font-bold text-[#2E241E] mt-1 break-words">
            {formatCurrency(totalBudgetGoal, details.currency)}
          </div>
          <div className="mt-2 text-xs text-[#7D6B5E] flex flex-col gap-0.5">
            <span>Estimado: <strong>{formatCurrency(totalEstimated, details.currency)}</strong></span>
            <span className={totalActual <= totalBudgetGoal ? 'text-[#3A7D44] font-semibold' : 'text-[#9C3D3D] font-semibold'}>
              {totalActual <= totalBudgetGoal ? '✓ En presupuesto proyectado' : '⚠️ Desviación de presupuesto'}
            </span>
          </div>
        </div>

        {/* Total Contracted */}
        <div className="p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] shadow-xs">
          <div className="text-xs font-semibold text-[#7D6B5E] uppercase tracking-wider">Total Contratado</div>
          <div className="text-xl sm:text-2xl font-natural-title font-bold text-[#5C4028] mt-1 break-words">
            {formatCurrency(totalActual, details.currency)}
          </div>
          <div className="mt-2 text-xs text-[#7D6B5E]">
            Ejecución: <strong>{totalBudgetGoal > 0 ? Math.round((totalActual / totalBudgetGoal) * 100) : 0}%</strong> de la meta total
          </div>
        </div>

        {/* Total Paid */}
        <div className="p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] shadow-xs">
          <div className="text-xs font-semibold text-[#3A7D44] uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Total Desembolsado
          </div>
          <div className="text-xl sm:text-2xl font-natural-title font-bold text-[#2F6637] mt-1 break-words">
            {formatCurrency(totalPaid, details.currency)}
          </div>
          <div className="mt-2 text-xs text-[#7D6B5E]">
            Abonado: <strong>{totalActual > 0 ? Math.round((totalPaid / totalActual) * 100) : 0}%</strong> del contratado
          </div>
        </div>

        {/* Pending Balance & Cost Per Guest */}
        <div className="p-5 bg-[#FAF6F0] rounded-2xl border border-[#D6C4B0] shadow-xs">
          <div className="text-xs font-semibold text-[#B88648] uppercase tracking-wider flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Saldo Pendiente
          </div>
          <div className="text-xl sm:text-2xl font-natural-title font-bold text-[#B88648] mt-1 break-words">
            {formatCurrency(totalPending, details.currency)}
          </div>
          <div className="mt-2 text-xs text-[#6B5A4D]">
            Coste por comensal: <strong>{formatCurrency(costPerGuest, details.currency)}</strong>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar for Budget Expenses Table */}
      <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#D6C4B0] shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-4 relative">
            <Search className="w-4 h-4 text-[#8C7A6D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar gasto, concepto o notas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
            >
              <option value="all">Todas las categorías</option>
              {Object.entries(categoriesMap).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
            >
              <option value="all">Todos los métodos de pago</option>
              {paymentMethodsList.map((method) => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
            >
              <option value="all">Todos los estados</option>
              <option value="paid">✓ Pagado</option>
              <option value="partial">⏳ Parcial</option>
              <option value="unpaid">✕ Sin pagar</option>
            </select>
          </div>
        </div>
      </div>

      {/* Expenses Table with Payment Method and Visual Deadline Alerts */}
      <div className="bg-[#FAF6F0] rounded-3xl border border-[#D6C4B0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EADFCF] border-b border-[#D6C4B0] text-[#5C4838] uppercase tracking-wider text-[10.5px]">
                <th className="p-3.5 font-bold">Partida / Concepto</th>
                <th className="p-3.5 font-bold">Categoría</th>
                <th className="p-3.5 font-bold">Presupuestado</th>
                <th className="p-3.5 font-bold">Real / Contratado</th>
                <th className="p-3.5 font-bold">Pagado</th>
                <th className="p-3.5 font-bold">Pendiente</th>
                <th className="p-3.5 font-bold">Vencimiento & Alerta</th>
                <th className="p-3.5 font-bold">Estado</th>
                <th className="p-3.5 font-bold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6DCce]">
              {filteredBudget.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-[#7D6B5E] bg-white">
                    No se encontraron partidas con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                filteredBudget.map((item) => {
                  const pending = item.actualCost - item.paidAmount;
                  const days = computeDaysRemaining(item.dueDate);
                  const isItemOverdue = pending > 0 && days < 0;
                  const isItemCritical = pending > 0 && days >= 0 && days <= 5;
                  const isItemUpcoming = pending > 0 && days > 5 && days <= 15;

                  return (
                    <tr 
                      key={item.id} 
                      className={`transition-colors ${
                        isItemOverdue 
                          ? 'bg-[#FFF5F5] hover:bg-[#FED7D7]' 
                          : isItemCritical 
                          ? 'bg-[#FFFAF0] hover:bg-[#FEEBC8]' 
                          : 'bg-white hover:bg-[#FAF6F0]'
                      }`}
                    >
                      <td className="p-3.5">
                        <div className="font-semibold text-[#2E241E] flex items-center gap-1.5">
                          {isItemOverdue && (
                            <AlertCircle className="w-3.5 h-3.5 text-[#E53E3E] shrink-0 animate-pulse" title="Pago Vencido" />
                          )}
                          {isItemCritical && (
                            <AlertTriangle className="w-3.5 h-3.5 text-[#DD6B20] shrink-0" title="Vence Pronto" />
                          )}
                          <span>{item.name}</span>
                        </div>
                        {item.notes && (
                          <div className="text-[10px] text-[#7D6B5E] italic mt-0.5 line-clamp-1">
                            {item.notes}
                          </div>
                        )}
                        <div className="text-[10px] text-[#A07038] mt-0.5">
                          Pagador: <strong>{item.payer}</strong>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF6F0] text-[#5C4838] border border-[#D6C4B0] text-[10px] font-medium whitespace-nowrap">
                          {categoriesMap[item.category]}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono text-[#5C4838] whitespace-nowrap">
                        {formatCurrency(item.estimatedCost, details.currency)}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-[#2E241E] whitespace-nowrap">
                        {formatCurrency(item.actualCost, details.currency)}
                      </td>
                      <td className="p-3.5 font-mono font-semibold text-[#3A7D44] whitespace-nowrap">
                        {formatCurrency(item.paidAmount, details.currency)}
                      </td>
                      <td className="p-3.5 font-mono font-semibold text-[#B88648] whitespace-nowrap">
                        {pending > 0 ? (
                          <span className={isItemOverdue ? 'text-[#E53E3E] font-bold' : ''}>
                            {formatCurrency(pending, details.currency)}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="text-[#5C4838] font-medium">{item.dueDate}</span>
                          {pending > 0 && (
                            <span className={`text-[10px] font-bold inline-flex items-center gap-0.5 ${
                              isItemOverdue 
                                ? 'text-[#E53E3E]' 
                                : isItemCritical 
                                ? 'text-[#DD6B20]' 
                                : isItemUpcoming
                                ? 'text-[#B76E00]'
                                : 'text-[#7D6B5E]'
                            }`}>
                              {isItemOverdue ? `(Vencido hace ${Math.abs(days)}d)` : days === 0 ? '(¡Vence hoy!)' : `(en ${days} días)`}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          item.status === 'paid'
                            ? 'bg-[#E8F4EC] text-[#2F6637] border-[#BDE0C7]'
                            : item.status === 'partial'
                            ? 'bg-[#FEF7EC] text-[#8C6621] border-[#EEDBBA]'
                            : 'bg-[#FBEAEB] text-[#9C3D3D] border-[#F2C2C2]'
                        }`}>
                          {item.status === 'paid' ? '✓ Pagado' : item.status === 'partial' ? '⏳ Parcial' : '✕ Pendiente'}
                        </span>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setViewingItem(item)}
                            className="p-1.5 rounded-lg text-[#7D6B5E] hover:text-[#A07038] hover:bg-[#FAF6F0] transition-colors"
                            title="Ver Detalle de la Partida"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-1.5 rounded-lg text-[#7D6B5E] hover:text-[#A07038] hover:bg-[#FAF6F0] transition-colors"
                            title="Editar Partida"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setItemToDelete(item)}
                            className="p-1.5 rounded-lg text-[#7D6B5E] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                            title="Eliminar Partida"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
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

      {/* Add / Edit Modal with Payment Method Selector */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-lg rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#E6DCce] pb-3">
              <h3 className="text-xl font-natural-title font-bold text-[#2E241E]">
                {editingItem ? 'Editar Partida de Presupuesto' : 'Añadir Nueva Partida de Presupuesto'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Concepto / Partida *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Sonido Line Array & Luces Robóticas"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Categoría</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as BudgetCategory })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  >
                    {Object.entries(categoriesMap).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Método de Pago</label>
                  <select
                    value={formData.paymentMethod || 'Transferencia Bancaria'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as PaymentMethod })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038] font-medium"
                  >
                    {paymentMethodsList.map((method) => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Estimado ({details.currency})</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.estimatedCost}
                    onChange={(e) => setFormData({ ...formData, estimatedCost: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Real / Contrato ({details.currency})</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.actualCost}
                    onChange={(e) => setFormData({ ...formData, actualCost: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Abonado ({details.currency})</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.paidAmount}
                    onChange={(e) => setFormData({ ...formData, paidAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Fecha Límite / Vencimiento</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Asignado a / Pagador</label>
                  <select
                    value={formData.payer}
                    onChange={(e) => setFormData({ ...formData, payer: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  >
                    <option value="Pareja">Pareja (Ambos)</option>
                    <option value="Familia Novia">Familia Novia</option>
                    <option value="Familia Novio">Familia Novio</option>
                    <option value="Otro">Otro / Padrinos</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Notas, Condiciones o Banco</label>
                <textarea
                  rows={2}
                  placeholder="Ej. Cuenta Bancolombia de ahorros, anticipo del 50% entregado..."
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D6C4B0]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] text-white hover:bg-[#8C5E2E]"
                >
                  Guardar Partida
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Item Details Modal (Popup that closes on outside click) */}
      {viewingItem && (
        <div 
          id="modal-view-budget-item"
          onClick={() => setViewingItem(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-lg rounded-3xl border-2 border-[#D6C4B0] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
          >
            {/* Header with Title, Category & Close Button */}
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#D6C4B0]">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EADFCF] text-[#5C4028] border border-[#D6C4B0] text-[10.5px] font-semibold">
                    {categoriesMap[viewingItem.category] || viewingItem.category}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${
                    viewingItem.status === 'paid'
                      ? 'bg-[#E8F4EC] text-[#2F6637] border-[#BDE0C7]'
                      : viewingItem.status === 'partial'
                      ? 'bg-[#FEF7EC] text-[#8C6621] border-[#EEDBBA]'
                      : 'bg-[#FBEAEB] text-[#9C3D3D] border-[#F2C2C2]'
                  }`}>
                    {viewingItem.status === 'paid' ? '✓ 100% Pagado' : viewingItem.status === 'partial' ? '⏳ Pago Parcial' : '✕ Sin Pagar'}
                  </span>
                </div>
                <h3 className="text-xl font-natural-title font-bold text-[#2E241E] leading-snug">
                  {viewingItem.name}
                </h3>
              </div>

              <button
                onClick={() => setViewingItem(null)}
                className="p-2 rounded-xl text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors shrink-0"
                title="Cerrar (o haz clic fuera)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-white rounded-2xl border border-[#D6C4B0] text-center shadow-2xs">
                <div className="text-[10px] text-[#7D6B5E] font-medium uppercase">Estimado</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-[#5C4838] mt-0.5">
                  {formatCurrency(viewingItem.estimatedCost, details.currency)}
                </div>
              </div>

              <div className="p-3 bg-white rounded-2xl border border-[#D6C4B0] text-center shadow-2xs">
                <div className="text-[10px] text-[#7D6B5E] font-medium uppercase">Contratado</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-[#2E241E] mt-0.5">
                  {formatCurrency(viewingItem.actualCost, details.currency)}
                </div>
              </div>

              <div className="p-3 bg-white rounded-2xl border border-[#D6C4B0] text-center shadow-2xs">
                <div className="text-[10px] text-[#3A7D44] font-medium uppercase">Abonado</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-[#3A7D44] mt-0.5">
                  {formatCurrency(viewingItem.paidAmount, details.currency)}
                </div>
              </div>

              <div className="p-3 bg-white rounded-2xl border border-[#D6C4B0] text-center shadow-2xs">
                <div className="text-[10px] text-[#B88648] font-medium uppercase">Saldo</div>
                <div className={`text-xs sm:text-sm font-mono font-bold mt-0.5 ${
                  viewingItem.actualCost - viewingItem.paidAmount > 0 ? 'text-[#B88648]' : 'text-[#3A7D44]'
                }`}>
                  {viewingItem.actualCost - viewingItem.paidAmount > 0 
                    ? formatCurrency(viewingItem.actualCost - viewingItem.paidAmount, details.currency) 
                    : '$0'}
                </div>
              </div>
            </div>

            {/* Payment Progress Bar */}
            <div className="p-3.5 bg-white rounded-2xl border border-[#D6C4B0] space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#5C4838]">Progreso de Liquidación:</span>
                <span className="font-mono font-bold text-[#2E241E]">
                  {viewingItem.actualCost > 0 ? Math.round((viewingItem.paidAmount / viewingItem.actualCost) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-[#EADFCF] h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    viewingItem.status === 'paid' ? 'bg-[#2F855A]' : 'bg-[#A07038]'
                  }`}
                  style={{ width: `${viewingItem.actualCost > 0 ? Math.min(100, Math.round((viewingItem.paidAmount / viewingItem.actualCost) * 100)) : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Item Attributes List */}
            <div className="bg-white rounded-2xl border border-[#D6C4B0] p-4 space-y-3 shadow-2xs text-xs">
              {/* Payment Method */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#A07038]" />
                  Método de Pago Seleccionado:
                </span>
                <span className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold inline-flex items-center gap-1 ${getMethodBadgeClass(viewingItem.paymentMethod)}`}>
                  {viewingItem.paymentMethod || 'Transferencia Bancaria'}
                </span>
              </div>

              {/* Due Date & Deadline */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#A07038]" />
                  Fecha Límite de Pago:
                </span>
                <div className="text-right">
                  <span className="font-semibold text-[#2E241E]">{viewingItem.dueDate || 'No asignada'}</span>
                  {viewingItem.dueDate && viewingItem.actualCost - viewingItem.paidAmount > 0 && (
                    <div className="text-[10px] text-[#A07038] font-medium">
                      {computeDaysRemaining(viewingItem.dueDate) < 0 
                        ? `⚠️ Vencido hace ${Math.abs(computeDaysRemaining(viewingItem.dueDate))} días`
                        : computeDaysRemaining(viewingItem.dueDate) === 0
                        ? '⚠️ ¡Vence hoy!'
                        : `Vence en ${computeDaysRemaining(viewingItem.dueDate)} días`}
                    </div>
                  )}
                </div>
              </div>

              {/* Payer */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-[#A07038]" />
                  Asignado a / Pagador:
                </span>
                <span className="font-bold text-[#2E241E] bg-[#FAF6F0] px-2.5 py-1 rounded-lg border border-[#D6C4B0]">
                  {viewingItem.payer || 'Pareja'}
                </span>
              </div>

              {/* Notes or Banking Details */}
              <div className="pt-1">
                <span className="text-[#7D6B5E] font-semibold block mb-1">
                  Notas, Condiciones o Información Bancaria:
                </span>
                <p className="text-[#2E241E] bg-[#FAF6F0] p-3 rounded-xl border border-[#D6C4B0] text-xs leading-relaxed italic whitespace-pre-wrap">
                  {viewingItem.notes || 'Sin notas o condiciones adicionales registradas.'}
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-[#D6C4B0]">
              <p className="text-[11px] text-[#7D6B5E]">
                Haz clic fuera de este cuadro para cerrar.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingItem(null)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF] transition-colors"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const itemToEdit = viewingItem;
                    setViewingItem(null);
                    handleOpenEdit(itemToEdit);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] text-white shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Editar Partida
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Budget Item Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => {
          if (itemToDelete) {
            onDeleteBudgetItem(itemToDelete.id);
            setItemToDelete(null);
          }
        }}
        title="¿Eliminar esta partida presupuestal?"
        message="Se eliminarán los registros de costos y pagos asociados a este concepto."
        itemName={itemToDelete ? `${itemToDelete.name} (${formatCurrency(itemToDelete.actualCost, details.currency)})` : undefined}
        confirmButtonText="Eliminar Partida"
      />
    </div>
  );
};
