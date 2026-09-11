import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  Globe, 
  Trash2, 
  Edit3, 
  Star, 
  MapPin, 
  CreditCard, 
  Check, 
  UserCheck, 
  FileText,
  DollarSign,
  ArrowRight,
  X
} from 'lucide-react';
import { MasterVendor, VendorCategory, Vendor, WeddingDetails } from '../types';
import { formatCurrency } from '../utils/currency';

interface MasterVendorsDirectoryProps {
  masterVendors: MasterVendor[];
  onAddMasterVendor: (mv: MasterVendor) => void;
  onUpdateMasterVendor: (mv: MasterVendor) => void;
  onDeleteMasterVendor: (id: string) => void;
  onAssignToWedding: (vendor: Vendor) => void;
  details: WeddingDetails;
  alreadyAssignedMasterIds: string[];
}

export const MasterVendorsDirectory: React.FC<MasterVendorsDirectoryProps> = ({
  masterVendors,
  onAddMasterVendor,
  onUpdateMasterVendor,
  onDeleteMasterVendor,
  onAssignToWedding,
  details,
  alreadyAssignedMasterIds
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMasterVendor, setEditingMasterVendor] = useState<MasterVendor | null>(null);

  // Assign to wedding modal state
  const [assigningMasterVendor, setAssigningMasterVendor] = useState<MasterVendor | null>(null);
  const [assignForm, setAssignForm] = useState<{
    priceQuote: number;
    depositPaid: number;
    paymentDueDate: string;
    paymentTerms: string;
    technicalConcept: string;
    deliverables: string;
    cancellationPolicy: string;
  }>({
    priceQuote: 0,
    depositPaid: 0,
    paymentDueDate: '',
    paymentTerms: '',
    technicalConcept: '',
    deliverables: '',
    cancellationPolicy: ''
  });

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

  const defaultMasterVendor: Omit<MasterVendor, 'id' | 'createdAt'> = {
    businessName: '',
    tradeName: '',
    taxId: '',
    legalRepresentative: '',
    category: 'Lugar & Espacios',
    contactName: '',
    phone: '+57 ',
    email: '',
    city: 'Cartagena de Indias',
    website: '',
    averageRate: 0,
    bankDetails: '',
    standardTerms: '50% anticipo, 50% antes del evento',
    rating: 5,
    notes: ''
  };

  const [formData, setFormData] = useState<Omit<MasterVendor, 'id' | 'createdAt'>>(defaultMasterVendor);

  const filteredMasterVendors = masterVendors.filter(mv => {
    const matchesSearch = 
      (mv.tradeName && mv.tradeName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (mv.businessName && mv.businessName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (mv.legalRepresentative && mv.legalRepresentative.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (mv.contactName && mv.contactName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (mv.taxId && mv.taxId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (mv.city && mv.city.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || mv.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenAdd = () => {
    setEditingMasterVendor(null);
    setFormData(defaultMasterVendor);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (mv: MasterVendor) => {
    setEditingMasterVendor(mv);
    setFormData({
      businessName: mv.businessName,
      tradeName: mv.tradeName,
      taxId: mv.taxId,
      legalRepresentative: mv.legalRepresentative,
      category: mv.category,
      contactName: mv.contactName,
      phone: mv.phone,
      email: mv.email,
      city: mv.city,
      website: mv.website || '',
      averageRate: mv.averageRate || 0,
      bankDetails: mv.bankDetails || '',
      standardTerms: mv.standardTerms || '',
      rating: mv.rating || 5,
      notes: mv.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleSaveMasterVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.tradeName && !formData.businessName) return;

    if (editingMasterVendor) {
      onUpdateMasterVendor({
        ...editingMasterVendor,
        ...formData
      });
    } else {
      const newMaster: MasterVendor = {
        id: `mv-${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      onAddMasterVendor(newMaster);
    }
    setIsModalOpen(false);
  };

  const handleOpenAssignModal = (mv: MasterVendor) => {
    setAssigningMasterVendor(mv);
    setAssignForm({
      priceQuote: mv.averageRate || 0,
      depositPaid: 0,
      paymentDueDate: '',
      paymentTerms: mv.standardTerms || '50% anticipo al contrato, 50% liquidación antes del evento',
      technicalConcept: `Servicio especializado de ${mv.category} para la boda de ${details.coupleName1} & ${details.coupleName2} en ${details.venueName}, ${details.city}.`,
      deliverables: 'Montaje técnico listo 2 horas antes del inicio. Desmontaje al cierre.',
      cancellationPolicy: 'Anticipo reservado en caso de cancelación unilateral con menos de 30 días.'
    });
  };

  const handleConfirmAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningMasterVendor) return;

    const newWeddingVendor: Vendor = {
      id: `v-${Date.now()}`,
      masterVendorId: assigningMasterVendor.id,
      name: assigningMasterVendor.tradeName || assigningMasterVendor.businessName,
      taxId: assigningMasterVendor.taxId,
      legalRepresentative: assigningMasterVendor.legalRepresentative,
      category: assigningMasterVendor.category,
      contactName: assigningMasterVendor.contactName,
      phone: assigningMasterVendor.phone,
      email: assigningMasterVendor.email,
      city: assigningMasterVendor.city,
      website: assigningMasterVendor.website,
      priceQuote: assignForm.priceQuote,
      depositPaid: assignForm.depositPaid,
      paymentDueDate: assignForm.paymentDueDate,
      paymentTerms: assignForm.paymentTerms,
      contractNumber: `CT-${assigningMasterVendor.category.substring(0, 3).toUpperCase()}-2026-${String(Math.floor(Math.random() * 900) + 100)}`,
      contractStatus: 'draft',
      technicalConcept: assignForm.technicalConcept,
      deliverables: assignForm.deliverables,
      cancellationPolicy: assignForm.cancellationPolicy,
      isBooked: assignForm.depositPaid > 0,
      notes: assigningMasterVendor.notes,
      rating: assigningMasterVendor.rating || 5,
      payments: assignForm.depositPaid > 0 ? [
        {
          id: `rec-${Date.now()}`,
          receiptNumber: 'REC-001',
          date: new Date().toISOString().split('T')[0],
          amount: assignForm.depositPaid,
          concept: `Anticipo de formalización para ${assigningMasterVendor.category}`,
          paymentMethod: 'Transferencia Bancaria',
          receivedBy: assigningMasterVendor.contactName || assigningMasterVendor.tradeName
        }
      ] : []
    };

    onAssignToWedding(newWeddingVendor);
    setAssigningMasterVendor(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Search and Action Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por Razón Social, Marca, NIT, Representante Legal o Ciudad..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-sm transition-all active:scale-95 whitespace-nowrap"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            Nuevo Proveedor en Catálogo
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Todas las Categorías ({masterVendors.length})
        </button>
        {categoriesList.map(cat => {
          const count = masterVendors.filter(mv => mv.category === cat).length;
          if (count === 0 && selectedCategory !== cat) return null;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedCategory === cat
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{cat}</span>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded-full font-mono">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Master Vendors Grid */}
      {filteredMasterVendors.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300 p-8">
          <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-slate-800">No se encontraron proveedores en el catálogo</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
            {searchTerm ? 'Intenta con otro término de búsqueda o limpia los filtros.' : 'Comienza registrando tus aliados y empresas de confianza para bodas en Cartagena.'}
          </p>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            Registrar Primer Proveedor Aliado
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMasterVendors.map((mv) => {
            const isAlreadyAssigned = alreadyAssignedMasterIds.includes(mv.id);

            return (
              <div 
                key={mv.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-5">
                  {/* Top Badge & Rating */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/80">
                      {mv.category}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50/50 px-2 py-0.5 rounded-full border border-amber-100">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{mv.rating || 5}.0</span>
                    </div>
                  </div>

                  {/* Names & Legal */}
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    {mv.tradeName || mv.businessName}
                  </h3>
                  {mv.businessName && mv.businessName !== mv.tradeName && (
                    <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                      {mv.businessName}
                    </p>
                  )}
                  {mv.taxId && (
                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                      {mv.taxId} &bull; Rep: <span className="text-slate-600 font-sans">{mv.legalRepresentative || mv.contactName}</span>
                    </p>
                  )}

                  {/* Rates and Terms */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-slate-400">Tarifa promedio:</span>
                      <strong className="text-slate-900 font-semibold">
                        {mv.averageRate ? formatCurrency(mv.averageRate, details.currency) : 'A convenir / Cotización'}
                      </strong>
                    </div>
                    {mv.city && (
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{mv.city}</span>
                      </div>
                    )}
                    {mv.bankDetails && (
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-100 font-mono truncate">
                        <CreditCard className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{mv.bankDetails}</span>
                      </div>
                    )}
                  </div>

                  {/* Contacts */}
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                    {mv.phone && (
                      <a 
                        href={`tel:${mv.phone}`}
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-amber-700 bg-slate-50 hover:bg-amber-50 px-2.5 py-1 rounded-lg border border-slate-200 transition-colors"
                      >
                        <Phone className="w-3 h-3 text-amber-600" />
                        <span>{mv.phone}</span>
                      </a>
                    )}
                    {mv.email && (
                      <a 
                        href={`mailto:${mv.email}`}
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-sky-700 bg-slate-50 hover:bg-sky-50 px-2.5 py-1 rounded-lg border border-slate-200 transition-colors truncate max-w-[180px]"
                      >
                        <Mail className="w-3 h-3 text-sky-600" />
                        <span className="truncate">{mv.email}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(mv)}
                      className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-white transition-colors"
                      title="Editar ficha maestra"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`¿Eliminar ${mv.tradeName || mv.businessName} del Catálogo Maestro?`)) {
                          onDeleteMasterVendor(mv.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition-colors"
                      title="Eliminar del catálogo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {isAlreadyAssigned ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      <Check className="w-3 h-3" /> Asignado a esta boda
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenAssignModal(mv)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm transition-all active:scale-95"
                    >
                      <span>Asignar a esta Boda</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Add / Edit Master Vendor */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-auto border border-slate-200 animate-in zoom-in-95 duration-150"
          >
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold">
                  {editingMasterVendor ? 'Editar Proveedor en Catálogo Maestro' : 'Nuevo Proveedor en Catálogo Maestro'}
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

            <form onSubmit={handleSaveMasterVendor} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nombre Comercial / Marca *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Caribe Gourmet Banquetería"
                    value={formData.tradeName}
                    onChange={(e) => setFormData(prev => ({ ...prev, tradeName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Razón Social Oficial
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Caribe Gourmet S.A.S."
                    value={formData.businessName}
                    onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NIT / RUT / Cédula
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. NIT 900.781.456-8"
                    value={formData.taxId}
                    onChange={(e) => setFormData(prev => ({ ...prev, taxId: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Representante Legal
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Ramón Morales Díaz"
                    value={formData.legalRepresentative}
                    onChange={(e) => setFormData(prev => ({ ...prev, legalRepresentative: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoría de Servicio *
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Persona de Contacto
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Chef Ramón Morales"
                    value={formData.contactName}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactName: e.target.value }))}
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

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="contacto@empresa.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ciudad Base
                  </label>
                  <input
                    type="text"
                    placeholder="Cartagena de Indias"
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tarifa Promedio Estimada ({details.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="25000000"
                    value={formData.averageRate}
                    onChange={(e) => setFormData(prev => ({ ...prev, averageRate: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Datos Bancarios para Pagos
                  </label>
                  <input
                    type="text"
                    placeholder="Bancolombia Cta Ahorros # 123-456789-00"
                    value={formData.bankDetails}
                    onChange={(e) => setFormData(prev => ({ ...prev, bankDetails: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Términos Estándar de Pago
                  </label>
                  <input
                    type="text"
                    placeholder="50% anticipo, 50% antes del evento"
                    value={formData.standardTerms}
                    onChange={(e) => setFormData(prev => ({ ...prev, standardTerms: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notas Generales y Experiencia
                </label>
                <textarea
                  rows={2}
                  placeholder="Puntos fuertes, especialidades, tiempos de respuesta..."
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                />
              </div>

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
                  {editingMasterVendor ? 'Guardar Cambios' : 'Registrar en Catálogo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Assign Master Vendor to current wedding */}
      {assigningMasterVendor && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAssigningMasterVendor(null);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-auto border border-slate-200 animate-in zoom-in-95 duration-150"
          >
            <div className="bg-amber-600 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-5 h-5" />
                <div>
                  <h3 className="text-sm font-bold">
                    Asignar Proveedor a la Boda Actual
                  </h3>
                  <p className="text-xs text-amber-100">
                    {assigningMasterVendor.tradeName || assigningMasterVendor.businessName} &bull; {assigningMasterVendor.category}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAssigningMasterVendor(null)}
                className="text-amber-100 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmAssign} className="p-6 space-y-4">
              
              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                <FileText className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong>Auto-rellenado de Contrato Digital:</strong> Define el alcance técnico y los valores acordados para la boda de <strong>{details.coupleName1} & {details.coupleName2}</strong>. Los datos legales del proveedor se cargarán automáticamente desde el Catálogo Maestro.
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Concepto Técnico / Ficha del Servicio para esta Boda *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detalle exacto de lo solicitado para este matrimonio (ej. Menú 3 tiempos para 120 pax, barra libre 5h, 4 platos para alérgicos)..."
                  value={assignForm.technicalConcept}
                  onChange={(e) => setAssignForm(prev => ({ ...prev, technicalConcept: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Valor Total Cotizado ({details.currency}) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={assignForm.priceQuote}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, priceQuote: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Anticipo Inicial Realizado ({details.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={assignForm.depositPaid}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, depositPaid: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Generará automáticamente el recibo REC-001</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Condiciones de Pago Acordadas
                  </label>
                  <input
                    type="text"
                    placeholder="50% reserva, 50% 15 días antes de la boda"
                    value={assignForm.paymentTerms}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, paymentTerms: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fecha Límite de Liquidación Final
                  </label>
                  <input
                    type="date"
                    value={assignForm.paymentDueDate}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, paymentDueDate: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Horarios Técnicos y Entregables
                </label>
                <input
                  type="text"
                  placeholder="Montaje a las 14:00 horas, desmontaje al finalizar el evento"
                  value={assignForm.deliverables}
                  onChange={(e) => setAssignForm(prev => ({ ...prev, deliverables: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAssigningMasterVendor(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-600 rounded-xl shadow-sm transition-all"
                >
                  Confirmar e Importar a la Boda
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
