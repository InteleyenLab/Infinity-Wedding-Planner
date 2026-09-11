import React, { useState } from 'react';
import { 
  Store, 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  Globe, 
  Trash2, 
  Edit3, 
  CheckCircle2,
  Calendar,
  AlertTriangle,
  FileText,
  Building2,
  Receipt,
  Eye,
  CreditCard,
  FolderGit2,
  Layers,
  ArrowUpRight,
  Send,
  Clock,
  CheckCircle,
  ExternalLink,
  DollarSign,
  UserPlus,
  Sparkles,
  X
} from 'lucide-react';
import { Vendor, VendorCategory, WeddingDetails, MasterVendor, ContractStatus } from '../types';
import { formatCurrency, formatCurrencyCompact } from '../utils/currency';
import { ContractDocumentViewer } from './ContractDocumentViewer';
import { PaymentReceiptModal } from './PaymentReceiptModal';
import { MasterVendorsDirectory } from './MasterVendorsDirectory';
import { CoupleContractAndDrive } from './CoupleContractAndDrive';
import { DocumentGenerator } from './DocumentGenerator';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

interface VendorsManagerProps {
  vendors: Vendor[];
  masterVendors: MasterVendor[];
  onAddVendor: (vendor: Vendor) => void;
  onUpdateVendor: (vendor: Vendor) => void;
  onDeleteVendor: (id: string) => void;
  onAddMasterVendor: (masterVendor: MasterVendor) => void;
  onUpdateMasterVendor: (masterVendor: MasterVendor) => void;
  onDeleteMasterVendor: (id: string) => void;
  details: WeddingDetails;
  onUpdateDetails: (details: WeddingDetails) => void;
  currentUserEmail?: string | null;
}

type ActiveTabType = 'wedding_vendors' | 'document_generator' | 'master_catalog' | 'couple_contract_drive';

export const VendorsManager: React.FC<VendorsManagerProps> = ({
  vendors,
  masterVendors,
  onAddVendor,
  onUpdateVendor,
  onDeleteVendor,
  onAddMasterVendor,
  onUpdateMasterVendor,
  onDeleteMasterVendor,
  details,
  onUpdateDetails,
  currentUserEmail
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTabType>('wedding_vendors');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedContractStatus, setSelectedContractStatus] = useState<string>('all');

  // Modals state
  const [viewingContractVendor, setViewingContractVendor] = useState<Vendor | null>(null);
  const [viewingReceiptsVendor, setViewingReceiptsVendor] = useState<Vendor | null>(null);
  const [generatorSelectedVendorId, setGeneratorSelectedVendorId] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
  const [saveToMasterCatalog, setSaveToMasterCatalog] = useState(false);
  const [vendorToDelete, setVendorToDelete] = useState<Vendor | null>(null);

  const categoriesList: VendorCategory[] = [
    'Lugar & Espacios',
    'Catering & Bebidas',
    'Fotografía & Vídeo',
    'Música & DJ',
    'Sonido & Iluminación',
    'Decoración & Flores',
    'Vestuario & Belleza',
    'Mesa de Postres & Torta',
    'Papelería & Detalles',
    'Transporte & Coches',
    'Oficiante & Ceremonia',
    'Otro'
  ];

  const defaultVendor: Omit<Vendor, 'id'> = {
    name: '',
    taxId: '',
    legalRepresentative: '',
    category: 'Lugar & Espacios',
    contactName: '',
    phone: '+57 ',
    email: '',
    city: 'Cartagena de Indias',
    website: '',
    priceQuote: 0,
    depositPaid: 0,
    paymentDueDate: '',
    paymentTerms: '50% anticipo al contrato, 50% liquidación antes del evento',
    contractNumber: '',
    contractStatus: 'draft',
    technicalConcept: '',
    deliverables: '',
    cancellationPolicy: 'Anticipo no reembolsable en caso de cancelación unilateral con menos de 30 días.',
    isBooked: false,
    rating: 5,
    notes: '',
    payments: []
  };

  const [formData, setFormData] = useState<Omit<Vendor, 'id'>>(defaultVendor);

  // Financial and contractual metrics
  const totalQuoted = vendors.reduce((sum, v) => sum + v.priceQuote, 0);
  const totalDeposits = vendors.reduce((sum, v) => sum + (v.depositPaid || 0), 0);
  const totalBalance = Math.max(0, totalQuoted - totalDeposits);
  const signedContracts = vendors.filter(v => v.contractStatus === 'signed').length;
  const sentContracts = vendors.filter(v => v.contractStatus === 'sent').length;
  const draftContracts = vendors.filter(v => v.contractStatus === 'draft' || !v.contractStatus).length;

  const filteredVendors = vendors.filter(v => {
    const matchesSearch = 
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (v.technicalConcept && v.technicalConcept.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (v.contractNumber && v.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCat = selectedCategory === 'all' || v.category === selectedCategory;
    const matchesStatus = selectedContractStatus === 'all' || v.contractStatus === selectedContractStatus;
    
    return matchesSearch && matchesCat && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingVendor(null);
    setFormData({
      ...defaultVendor,
      contractNumber: `CT-VEN-2026-${String(Math.floor(Math.random() * 900) + 100)}`
    });
    setSaveToMasterCatalog(false);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (v: Vendor) => {
    setEditingVendor(v);
    setFormData({
      masterVendorId: v.masterVendorId,
      name: v.name,
      taxId: v.taxId || '',
      legalRepresentative: v.legalRepresentative || '',
      category: v.category,
      contactName: v.contactName,
      phone: v.phone,
      email: v.email,
      city: v.city || 'Cartagena de Indias',
      website: v.website || '',
      priceQuote: v.priceQuote,
      depositPaid: v.depositPaid,
      paymentDueDate: v.paymentDueDate || '',
      paymentTerms: v.paymentTerms || '',
      contractNumber: v.contractNumber || '',
      contractStatus: v.contractStatus || 'draft',
      contractSignedDate: v.contractSignedDate,
      contractSignatureData: v.contractSignatureData,
      plannerSignatureData: v.plannerSignatureData,
      technicalConcept: v.technicalConcept || '',
      deliverables: v.deliverables || '',
      cancellationPolicy: v.cancellationPolicy || '',
      isBooked: v.isBooked,
      rating: v.rating || 5,
      notes: v.notes || '',
      payments: v.payments || []
    });
    setSaveToMasterCatalog(false);
    setIsModalOpen(true);
  };

  const handleSelectFromMasterCatalog = (masterId: string) => {
    const selected = masterVendors.find(mv => mv.id === masterId);
    if (!selected) return;

    setFormData(prev => ({
      ...prev,
      masterVendorId: selected.id,
      name: selected.tradeName || selected.businessName,
      taxId: selected.taxId || prev.taxId,
      legalRepresentative: selected.legalRepresentative || prev.legalRepresentative,
      category: selected.category,
      contactName: selected.contactName || prev.contactName,
      phone: selected.phone || prev.phone,
      email: selected.email || prev.email,
      city: selected.city || prev.city,
      website: selected.website || prev.website,
      priceQuote: selected.averageRate || prev.priceQuote,
      paymentTerms: selected.standardTerms || prev.paymentTerms,
      notes: selected.notes || prev.notes,
      rating: selected.rating || 5
    }));
  };

  const handleSaveVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingVendor) {
      const updated: Vendor = {
        ...editingVendor,
        ...formData
      };
      onUpdateVendor(updated);
    } else {
      const newVendor: Vendor = {
        id: `v-${Date.now()}`,
        ...formData,
        isBooked: formData.depositPaid > 0,
        payments: formData.depositPaid > 0 ? [
          {
            id: `rec-${Date.now()}`,
            receiptNumber: 'REC-001',
            date: new Date().toISOString().split('T')[0],
            amount: formData.depositPaid,
            concept: `Anticipo inicial para ${formData.category}`,
            paymentMethod: 'Transferencia Bancaria',
            receivedBy: formData.contactName || formData.name
          }
        ] : []
      };
      onAddVendor(newVendor);

      // Optionally save to Master Catalog as well
      if (saveToMasterCatalog && !formData.masterVendorId) {
        const newMaster: MasterVendor = {
          id: `mv-${Date.now()}`,
          businessName: formData.name,
          tradeName: formData.name,
          taxId: formData.taxId || '',
          legalRepresentative: formData.legalRepresentative || '',
          category: formData.category,
          contactName: formData.contactName,
          phone: formData.phone,
          email: formData.email,
          city: formData.city || 'Cartagena de Indias',
          website: formData.website,
          averageRate: formData.priceQuote,
          standardTerms: formData.paymentTerms,
          notes: formData.notes,
          rating: formData.rating || 5,
          createdAt: new Date().toISOString().split('T')[0]
        };
        onAddMasterVendor(newMaster);
      }
    }

    setIsModalOpen(false);
  };

  return (
    <div id="vendors-contracts-module" className="max-w-7xl mx-auto space-y-6 pb-12">
      
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              Dirección & Contratación Nupcial
            </span>
            <span className="text-xs text-slate-500 font-mono">
              Boda {details.coupleName1} & {details.coupleName2}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Proveedores y Contratos
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            Gestión documental contractual con firmas digitales, catálogo maestro reutilizable, recibos de caja automáticos y archivo vinculado en Google Drive.
          </p>
        </div>

        {/* Global Action */}
        <div className="flex flex-wrap items-center gap-3">
          {details.driveFolderUrl && (
            <a
              href={details.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-200 transition-all active:scale-95"
            >
              <FolderGit2 className="w-4 h-4 text-amber-600" />
              <span>Carpeta Drive Boda</span>
            </a>
          )}
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Añadir Proveedor a esta Boda</span>
          </button>
        </div>
      </div>

      {/* Financial & Contract Metrics Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
            <Store className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-xs text-slate-500 font-medium block">Total Contratado</span>
            <span className="text-lg font-bold text-slate-900">
              {formatCurrency(totalQuoted, details.currency)}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {vendors.length} proveedores en esta boda
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Receipt className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-xs text-emerald-700 font-medium block">Anticipos / Pagado</span>
            <span className="text-lg font-bold text-emerald-700">
              {formatCurrency(totalDeposits, details.currency)}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {totalQuoted > 0 ? `${Math.round((totalDeposits / totalQuoted) * 100)}% cancelado` : '0%'}
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
            <CreditCard className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-xs text-rose-700 font-medium block">Saldo Pendiente</span>
            <span className="text-lg font-bold text-rose-700">
              {formatCurrency(totalBalance, details.currency)}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Por liquidar antes del Día D
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-xs text-sky-700 font-medium block">Estado de Contratos</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                🟢 {signedContracts} Firmados
              </span>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                🟡 {draftContracts + sentContracts} Pend.
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Catálogo Global: {masterVendors.length} aliados
            </p>
          </div>
        </div>

      </div>

      {/* Main Module Tabs Switcher */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-1.5">
        <button
          id="tab-btn-wedding-vendors"
          type="button"
          onClick={() => setActiveTab('wedding_vendors')}
          className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'wedding_vendors'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Store className="w-4 h-4 text-amber-400" />
          <span>1. Proveedores Boda ({vendors.length})</span>
        </button>

        <button
          id="tab-btn-document-generator"
          type="button"
          onClick={() => setActiveTab('document_generator')}
          className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'document_generator'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>2. Generador Documental & Contratos</span>
        </button>

        <button
          id="tab-btn-master-catalog"
          type="button"
          onClick={() => setActiveTab('master_catalog')}
          className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'master_catalog'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Building2 className="w-4 h-4 text-sky-400" />
          <span>3. Catálogo Maestro ({masterVendors.length})</span>
        </button>

        <button
          id="tab-btn-drive-couple"
          type="button"
          onClick={() => setActiveTab('couple_contract_drive')}
          className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'couple_contract_drive'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <FolderGit2 className="w-4 h-4 text-emerald-400" />
          <span>4. Drive Corporativo Infinity</span>
        </button>
      </div>

      {/* TAB 1: Proveedores de la Boda Actual (Vista Modo Lista Detallada) */}
      {activeTab === 'wedding_vendors' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por proveedor, contacto, ficha técnica o número de contrato..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-amber-500 transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-50 text-slate-800 text-xs border border-slate-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500"
              >
                <option value="all">Todas las Categorías</option>
                {categoriesList.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={selectedContractStatus}
                onChange={(e) => setSelectedContractStatus(e.target.value)}
                className="bg-slate-50 text-slate-800 text-xs border border-slate-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500"
              >
                <option value="all">Todos los Contratos</option>
                <option value="signed">🟢 Firmados ({signedContracts})</option>
                <option value="sent">🔵 Enviados ({sentContracts})</option>
                <option value="draft">🟡 Borradores ({draftContracts})</option>
              </select>
            </div>
          </div>

          {/* Detailed List Mode View (Tabla / Lista Ejecutiva Rica) */}
          {filteredVendors.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
              <Store className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-sm font-semibold text-slate-800">No hay proveedores asignados con estos filtros</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
                Puedes importar uno de tus aliados del Catálogo Maestro o agregar uno personalizado para esta boda.
              </p>
              <button
                type="button"
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl"
              >
                <Plus className="w-4 h-4 text-amber-400" />
                Añadir Proveedor
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-3.5 px-5">Proveedor & Categoría</th>
                      <th className="py-3.5 px-5">Concepto Técnico Solicitado</th>
                      <th className="py-3.5 px-4 text-center">Estado Contrato</th>
                      <th className="py-3.5 px-5 text-right">Inversión & Anticipos</th>
                      <th className="py-3.5 px-5 text-center">Acciones Rápidas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredVendors.map((vendor) => {
                      const remaining = Math.max(0, vendor.priceQuote - (vendor.depositPaid || 0));
                      const percentPaid = vendor.priceQuote > 0 ? Math.min(100, Math.round(((vendor.depositPaid || 0) / vendor.priceQuote) * 100)) : 0;

                      return (
                        <tr 
                          key={vendor.id}
                          className="hover:bg-slate-50/70 transition-colors group"
                        >
                          {/* Columna 1: Proveedor & Categoría */}
                          <td className="py-4 px-5 align-top max-w-[240px]">
                            <div className="space-y-1">
                              <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                                {vendor.category}
                              </span>
                              <h4 className="font-bold text-slate-900 text-sm truncate">
                                {vendor.name}
                              </h4>
                              <p className="text-[11px] text-slate-500 truncate">
                                {vendor.contactName} &bull; {vendor.phone}
                              </p>
                              {vendor.email && (
                                <p className="text-[11px] text-sky-700 truncate font-mono">
                                  {vendor.email}
                                </p>
                              )}
                            </div>
                          </td>

                          {/* Columna 2: Concepto / Ficha Técnica */}
                          <td className="py-4 px-5 align-top max-w-[320px]">
                            <div className="space-y-1.5">
                              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 text-slate-700 leading-relaxed text-[11px]">
                                {vendor.technicalConcept ? (
                                  <p className="line-clamp-3 font-medium text-slate-800">
                                    {vendor.technicalConcept}
                                  </p>
                                ) : (
                                  <span className="text-slate-400 italic">
                                    Ficha técnica pendiente de parametrizar
                                  </span>
                                )}
                              </div>
                              {vendor.deliverables && (
                                <p className="text-[10px] text-slate-500 truncate">
                                  ⏱️ Horarios: {vendor.deliverables}
                                </p>
                              )}
                            </div>
                          </td>

                          {/* Columna 3: Estado del Contrato */}
                          <td className="py-4 px-4 align-top text-center">
                            <div className="inline-flex flex-col items-center gap-1">
                              <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-semibold ${
                                vendor.contractStatus === 'signed'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : vendor.contractStatus === 'sent'
                                  ? 'bg-sky-50 text-sky-700 border border-sky-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}>
                                {vendor.contractStatus === 'signed' && <CheckCircle className="w-3 h-3 text-emerald-600" />}
                                {vendor.contractStatus === 'sent' && <Send className="w-3 h-3 text-sky-600" />}
                                {vendor.contractStatus === 'draft' && <Clock className="w-3 h-3 text-amber-600" />}
                                {vendor.contractStatus === 'signed' ? 'Firmado' : vendor.contractStatus === 'sent' ? 'Enviado' : 'Borrador'}
                              </span>

                              <span className="text-[10px] font-mono text-slate-400">
                                {vendor.contractNumber || 'Sin N° asignado'}
                              </span>

                              {vendor.contractSignedDate && vendor.contractStatus === 'signed' && (
                                <span className="text-[9px] text-emerald-700 font-mono">
                                  {vendor.contractSignedDate}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Columna 4: Estado Financiero */}
                          <td className="py-4 px-5 align-top text-right min-w-[160px]">
                            <div className="space-y-1">
                              <div className="font-bold text-slate-900 text-sm">
                                {formatCurrency(vendor.priceQuote, details.currency)}
                              </div>
                              <div className="text-[11px] text-emerald-700 font-semibold flex items-center justify-end gap-1">
                                <span>Abonado:</span>
                                <span>{formatCurrency(vendor.depositPaid || 0, details.currency)}</span>
                              </div>
                              <div className="text-[11px] text-slate-500 flex items-center justify-end gap-1">
                                <span>Saldo:</span>
                                <strong className={remaining > 0 ? 'text-amber-700' : 'text-slate-400'}>
                                  {formatCurrency(remaining, details.currency)}
                                </strong>
                              </div>
                              {/* Progress bar */}
                              <div className="w-28 ml-auto bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className="bg-emerald-500 h-full rounded-full"
                                  style={{ width: `${percentPaid}%` }}
                                />
                              </div>
                            </div>
                          </td>

                          {/* Columna 5: Acciones Rápidas */}
                          <td className="py-4 px-5 align-top text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              {/* Ver Contrato (Eye) */}
                              <button
                                type="button"
                                onClick={() => setViewingContractVendor(vendor)}
                                className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 transition-all active:scale-95 flex items-center gap-1 text-xs font-semibold"
                                title="Ver y Firmar Contrato Digital"
                              >
                                <Eye className="w-3.5 h-3.5 text-amber-700" />
                                <span className="hidden sm:inline">Contrato</span>
                              </button>

                              {/* Generador Documental */}
                              <button
                                type="button"
                                onClick={() => {
                                  setGeneratorSelectedVendorId(vendor.id);
                                  setActiveTab('document_generator');
                                }}
                                className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200/80 transition-all active:scale-95 flex items-center gap-1 text-xs font-semibold"
                                title="Abrir en Generador Documental Tipo"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-purple-700" />
                                <span className="hidden sm:inline">Generar Doc</span>
                              </button>

                              {/* Ver Recibos / Registrar Abono (Credit Card) */}
                              <button
                                type="button"
                                onClick={() => setViewingReceiptsVendor(vendor)}
                                className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200/80 transition-all active:scale-95 flex items-center gap-1 text-xs font-semibold"
                                title="Gestionar Recibos de Caja y Anticipos"
                              >
                                <Receipt className="w-3.5 h-3.5 text-emerald-700" />
                                <span className="hidden sm:inline">Recibos ({vendor.payments?.length || 0})</span>
                              </button>

                              {/* Editar */}
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(vendor)}
                                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                                title="Editar ficha técnica"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {/* Eliminar de la boda */}
                              <button
                                type="button"
                                onClick={() => setVendorToDelete(vendor)}
                                className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                                title="Remover de esta boda"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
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
          )}

        </div>
      )}

      {/* TAB 2: Generador Documental Automático de Contratos */}
      {activeTab === 'document_generator' && (
        <DocumentGenerator
          vendors={vendors}
          details={details}
          onUpdateVendor={onUpdateVendor}
          onUpdateDetails={onUpdateDetails}
          currentUserEmail={currentUserEmail}
          selectedVendorId={generatorSelectedVendorId}
        />
      )}

      {/* TAB 3: Catálogo Maestro Global */}
      {activeTab === 'master_catalog' && (
        <MasterVendorsDirectory
          masterVendors={masterVendors}
          onAddMasterVendor={onAddMasterVendor}
          onUpdateMasterVendor={onUpdateMasterVendor}
          onDeleteMasterVendor={onDeleteMasterVendor}
          onAssignToWedding={(newWeddingVendor) => {
            onAddVendor(newWeddingVendor);
            setActiveTab('wedding_vendors');
          }}
          details={details}
          alreadyAssignedMasterIds={vendors.map(v => v.masterVendorId).filter(Boolean) as string[]}
        />
      )}

      {/* TAB 4: Contrato Marco Novios & Google Drive */}
      {activeTab === 'couple_contract_drive' && (
        <CoupleContractAndDrive
          details={details}
          onUpdateDetails={onUpdateDetails}
          vendorCount={vendors.length}
          currentUserEmail={currentUserEmail}
        />
      )}

      {/* MODAL: Contrato Digital del Proveedor */}
      {viewingContractVendor && (
        <ContractDocumentViewer
          vendor={viewingContractVendor}
          details={details}
          onUpdateVendor={(updated) => {
            onUpdateVendor(updated);
            setViewingContractVendor(updated);
          }}
          onClose={() => setViewingContractVendor(null)}
        />
      )}

      {/* MODAL: Recibos de Caja y Anticipos */}
      {viewingReceiptsVendor && (
        <PaymentReceiptModal
          vendor={viewingReceiptsVendor}
          details={details}
          onUpdateVendor={(updated) => {
            onUpdateVendor(updated);
            setViewingReceiptsVendor(updated);
          }}
          onClose={() => setViewingReceiptsVendor(null)}
        />
      )}

      {/* MODAL: Add / Edit Wedding Vendor */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden my-auto border border-slate-200 animate-in zoom-in-95 duration-150"
          >
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Store className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold">
                  {editingVendor ? `Editar Proveedor: ${editingVendor.name}` : 'Añadir Proveedor a esta Boda'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVendor} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              {/* Quick Import from Master Catalog if adding */}
              {!editingVendor && masterVendors.length > 0 && (
                <div className="p-3.5 bg-sky-50 rounded-2xl border border-sky-200 text-xs text-sky-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                    <span><strong>Importar desde Catálogo Maestro:</strong> Selecciona un aliado para auto-rellenar datos</span>
                  </div>
                  <select
                    onChange={(e) => handleSelectFromMasterCatalog(e.target.value)}
                    defaultValue=""
                    className="bg-white text-slate-800 text-xs border border-sky-300 rounded-xl px-3 py-1.5 font-semibold focus:ring-2 focus:ring-sky-500 w-full sm:w-auto"
                  >
                    <option value="" disabled>Seleccionar Proveedor Aliado...</option>
                    {masterVendors.map(mv => (
                      <option key={mv.id} value={mv.id}>
                        {mv.tradeName || mv.businessName} ({mv.category})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Vendor Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nombre del Proveedor / Razón Social *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Caribe Gourmet Banquetería"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoría del Servicio *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as VendorCategory }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Legal & Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NIT / Cédula del Proveedor
                  </label>
                  <input
                    type="text"
                    placeholder="NIT 900.781.456-8"
                    value={formData.taxId}
                    onChange={(e) => setFormData(prev => ({ ...prev, taxId: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Representante Legal / Contacto
                  </label>
                  <input
                    type="text"
                    placeholder="Ramón Morales"
                    value={formData.contactName}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactName: e.target.value, legalRepresentative: prev.legalRepresentative || e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+57 300 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Correo Electrónico (para envío de contrato)
                </label>
                <input
                  type="email"
                  placeholder="eventos@proveedor.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Technical Scope Concept (KEY REQUIREMENT) */}
              <div>
                <label className="block text-xs font-bold text-amber-900 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 mb-1">
                  Concepto Técnico Solicitado para esta Boda Específica *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detalla lo que se le solicita específicamente para este matrimonio (ej. Menú 3 tiempos para 120 pax, vajilla de lujo, 4 menús para celíacos, barra libre 5h)..."
                  value={formData.technicalConcept}
                  onChange={(e) => setFormData(prev => ({ ...prev, technicalConcept: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                />
              </div>

              {/* Financial & Contract Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Valor Total Cotizado ({details.currency}) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={formData.priceQuote}
                    onChange={(e) => setFormData(prev => ({ ...prev, priceQuote: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Anticipo Inicial ({details.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formData.depositPaid}
                    onChange={(e) => setFormData(prev => ({ ...prev, depositPaid: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estado del Contrato
                  </label>
                  <select
                    value={formData.contractStatus}
                    onChange={(e) => setFormData(prev => ({ ...prev, contractStatus: e.target.value as ContractStatus }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="draft">🟡 Borrador</option>
                    <option value="sent">🔵 Enviado</option>
                    <option value="signed">🟢 Firmado & Legalizado</option>
                  </select>
                </div>
              </div>

              {/* Payment terms and due date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Términos y Desembolsos
                  </label>
                  <input
                    type="text"
                    placeholder="50% anticipo, 50% antes del evento"
                    value={formData.paymentTerms}
                    onChange={(e) => setFormData(prev => ({ ...prev, paymentTerms: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fecha Límite de Liquidación
                  </label>
                  <input
                    type="date"
                    value={formData.paymentDueDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, paymentDueDate: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Option to save to master directory */}
              {!editingVendor && !formData.masterVendorId && (
                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={saveToMasterCatalog}
                      onChange={(e) => setSaveToMasterCatalog(e.target.checked)}
                      className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 w-4 h-4"
                    />
                    <span>Guardar también en el Catálogo Maestro Global para usarlo en otras bodas</span>
                  </label>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm transition-all"
                >
                  {editingVendor ? 'Guardar Cambios' : 'Registrar en la Boda'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Vendor Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!vendorToDelete}
        onClose={() => setVendorToDelete(null)}
        onConfirm={() => {
          if (vendorToDelete) {
            onDeleteVendor(vendorToDelete.id);
            setVendorToDelete(null);
          }
        }}
        title="¿Remover este proveedor de la boda?"
        message="El proveedor será desvinculado de este proyecto. Seguirá existiendo en tu Catálogo Maestro Global."
        itemName={vendorToDelete ? `${vendorToDelete.name} (${vendorToDelete.category})` : undefined}
        confirmButtonText="Remover Proveedor"
      />

    </div>
  );
};
