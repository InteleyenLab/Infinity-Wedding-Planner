import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  QrCode, 
  Sparkles, 
  Trash2, 
  Edit3, 
  MessageSquare,
  Utensils,
  ChevronDown,
  UserPlus,
  Share2,
  Sunset,
  HeartHandshake,
  Palmtree,
  Eye,
  X,
  Check,
  Calendar,
  Layers,
  CheckCheck,
  Home,
  UserCheck,
  ArrowDownRight,
  ShieldCheck
} from 'lucide-react';
import { Guest, RSVPStatus, DietaryType, GuestGroup, TableItem } from '../types';
import { ConfirmDeleteModal } from './ConfirmDeleteModal';

interface GuestsManagerProps {
  guests: Guest[];
  onAddGuest: (guest: Guest) => void;
  onUpdateGuest: (guest: Guest) => void;
  onDeleteGuest: (id: string) => void;
  tables: TableItem[];
  currency?: string;
  onOpenPortal: () => void;
}

export const GuestsManager: React.FC<GuestsManagerProps> = ({
  guests,
  onAddGuest,
  onUpdateGuest,
  onDeleteGuest,
  tables,
  onOpenPortal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [selectedRsvp, setSelectedRsvp] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<string>('all');
  const [selectedSubEvent, setSelectedSubEvent] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'flat' | 'household'>('flat');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [viewingGuest, setViewingGuest] = useState<Guest | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  // 👨‍👩‍👧‍👦 Cascade Confirmation Modal state
  const [cascadeModal, setCascadeModal] = useState<{
    isOpen: boolean;
    guest: Guest;
    targetStatus: RSVPStatus;
    householdMembers: Guest[];
  } | null>(null);

  // Guest Deletion Modal state
  const [guestToDelete, setGuestToDelete] = useState<Guest | null>(null);

  // Initial guest form state
  const defaultGuest: Omit<Guest, 'id' | 'createdAt'> = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    group: 'Amigos Novia',
    rsvpStatus: 'pending',
    dietary: 'standard',
    dietaryNotes: '',
    hasPlusOne: false,
    plusOneName: '',
    plusOneDietary: 'standard',
    householdId: '',
    householdName: '',
    isHeadOfHousehold: false,
    relationshipInHousehold: 'Titular',
    subEvents: {
      welcomeCocktail: true,
      ceremony: true,
      cocktail: true,
      dinner: true,
      party: true,
      postWeddingBrunch: true
    },
    songSuggestion: '',
    notes: ''
  };

  const [formData, setFormData] = useState<Omit<Guest, 'id' | 'createdAt'>>(defaultGuest);
  const [isNewHouseholdInput, setIsNewHouseholdInput] = useState(false);
  const [customHouseholdName, setCustomHouseholdName] = useState('');

  // Extract unique households from the guest list
  const existingHouseholds: Array<{ id: string; name: string }> = Array.from(
    new Map<string, { id: string; name: string }>(
      guests
        .filter(g => g.householdId && g.householdName)
        .map(g => [g.householdId!, { id: g.householdId!, name: g.householdName! }])
    ).values()
  );

  const groupsList: GuestGroup[] = [
    'Familia Novia',
    'Familia Novio',
    'Amigos Novia',
    'Amigos Novio',
    'Amigos en Común',
    'Compañeros de Trabajo',
    'Corte de Honor',
    'Compromiso / Varios'
  ];

  // Filtering logic with Multi-Evento Destination Wedding support
  const filteredGuests = guests.filter(guest => {
    const fullName = `${guest.firstName} ${guest.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchTerm.toLowerCase()) || 
      (guest.email && guest.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (guest.phone && guest.phone.includes(searchTerm));
    const matchesGroup = selectedGroup === 'all' || guest.group === selectedGroup;
    const matchesRsvp = selectedRsvp === 'all' || guest.rsvpStatus === selectedRsvp;
    const matchesDiet = selectedDietary === 'all' || guest.dietary === selectedDietary;

    // Sub-event filter
    let matchesSubEvent = true;
    if (selectedSubEvent === 'welcomeCocktail') {
      matchesSubEvent = !!guest.subEvents?.welcomeCocktail;
    } else if (selectedSubEvent === 'mainWedding') {
      matchesSubEvent = !!(guest.subEvents?.dinner || guest.subEvents?.ceremony);
    } else if (selectedSubEvent === 'postWeddingBrunch') {
      matchesSubEvent = !!guest.subEvents?.postWeddingBrunch;
    } else if (selectedSubEvent === 'allWeekend') {
      matchesSubEvent = !!(guest.subEvents?.welcomeCocktail && (guest.subEvents?.dinner || guest.subEvents?.ceremony) && guest.subEvents?.postWeddingBrunch);
    }

    return matchesSearch && matchesGroup && matchesRsvp && matchesDiet && matchesSubEvent;
  });

  const handleOpenAddModal = () => {
    setEditingGuest(null);
    setFormData(defaultGuest);
    setIsNewHouseholdInput(false);
    setCustomHouseholdName('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (guest: Guest) => {
    setEditingGuest(guest);
    setFormData({
      firstName: guest.firstName,
      lastName: guest.lastName,
      email: guest.email || '',
      phone: guest.phone || '',
      group: guest.group,
      rsvpStatus: guest.rsvpStatus,
      dietary: guest.dietary,
      dietaryNotes: guest.dietaryNotes || '',
      hasPlusOne: guest.hasPlusOne,
      plusOneName: guest.plusOneName || '',
      plusOneDietary: guest.plusOneDietary || 'standard',
      tableId: guest.tableId,
      householdId: guest.householdId || '',
      householdName: guest.householdName || '',
      isHeadOfHousehold: guest.isHeadOfHousehold ?? false,
      relationshipInHousehold: guest.relationshipInHousehold || 'Titular',
      subEvents: {
        welcomeCocktail: guest.subEvents?.welcomeCocktail ?? true,
        ceremony: guest.subEvents?.ceremony ?? true,
        cocktail: guest.subEvents?.cocktail ?? true,
        dinner: guest.subEvents?.dinner ?? true,
        party: guest.subEvents?.party ?? true,
        postWeddingBrunch: guest.subEvents?.postWeddingBrunch ?? false
      },
      songSuggestion: guest.songSuggestion || '',
      notes: guest.notes || ''
    });
    setIsNewHouseholdInput(false);
    setCustomHouseholdName('');
    setIsModalOpen(true);
  };

  const handleSaveGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName.trim()) return;

    let finalHouseholdId = formData.householdId;
    let finalHouseholdName = formData.householdName;

    if (isNewHouseholdInput && customHouseholdName.trim()) {
      finalHouseholdId = `hh-${Date.now()}`;
      finalHouseholdName = customHouseholdName.trim();
    }

    const payload = {
      ...formData,
      householdId: finalHouseholdId || undefined,
      householdName: finalHouseholdName || undefined
    };

    if (editingGuest) {
      onUpdateGuest({
        ...editingGuest,
        ...payload
      });
    } else {
      const newGuest: Guest = {
        id: `g-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        ...payload,
        createdAt: new Date().toISOString().slice(0, 10)
      };
      onAddGuest(newGuest);
    }
    setIsModalOpen(false);
  };

  // 👨‍👩‍👧‍👦 CASCADE RSVP HANDLERS
  const handleTriggerStatusChange = (guest: Guest, targetStatus: RSVPStatus) => {
    if (guest.rsvpStatus === targetStatus) return;

    // Check if guest belongs to a household with other members
    if (guest.householdId) {
      const familyMembers = guests.filter(g => g.householdId === guest.householdId);
      if (familyMembers.length > 1) {
        // Open cascade confirmation modal
        setCascadeModal({
          isOpen: true,
          guest,
          targetStatus,
          householdMembers: familyMembers
        });
        return;
      }
    }

    // Single guest directly update
    onUpdateGuest({
      ...guest,
      rsvpStatus: targetStatus
    });
  };

  // Apply RSVP status in cascade to ALL members of a household
  const handleApplyCascadeStatus = (householdId: string, status: RSVPStatus) => {
    const familyMembers = guests.filter(g => g.householdId === householdId);
    familyMembers.forEach(member => {
      onUpdateGuest({
        ...member,
        rsvpStatus: status
      });
    });
    setCascadeModal(null);
  };

  // Apply Table assignment to ALL members of a household
  const handleCascadeHouseholdTable = (householdId: string, tableId?: string) => {
    const familyMembers = guests.filter(g => g.householdId === householdId);
    familyMembers.forEach(member => {
      onUpdateGuest({
        ...member,
        tableId: tableId || undefined
      });
    });
  };

  // Sync sub-events across ALL members of a household
  const handleCascadeHouseholdSubEvents = (householdId: string, eventKey: keyof typeof defaultGuest.subEvents, value: boolean) => {
    const familyMembers = guests.filter(g => g.householdId === householdId);
    familyMembers.forEach(member => {
      onUpdateGuest({
        ...member,
        subEvents: {
          ...member.subEvents,
          [eventKey]: value,
          ...(eventKey === 'dinner' ? { ceremony: value, party: value, cocktail: value } : {})
        }
      });
    });
  };

  // Quick toggle sub-event directly from table
  const handleToggleSubEvent = (guest: Guest, eventKey: keyof typeof defaultGuest.subEvents) => {
    const updatedSubEvents = {
      ...guest.subEvents,
      [eventKey]: !guest.subEvents?.[eventKey]
    };
    onUpdateGuest({
      ...guest,
      subEvents: updatedSubEvents
    });
  };

  // CSV Export with Multi-Event breakdown
  const handleExportCSV = () => {
    const headers = [
      'Nombre',
      'Apellidos',
      'Grupo',
      'RSVP',
      'Dieta / Alergias',
      'Notas Dietéticas',
      '+1 Acompañante',
      'Nombre +1',
      'Mesa Asignada',
      'Cóctel Bienvenida (Día 1)',
      'Boda Principal (Día 2)',
      'Brunch Despedida (Día 3)',
      'Teléfono',
      'Email',
      'Canción Sugerida'
    ];

    const rows = filteredGuests.map(g => {
      const assignedTable = tables.find(t => t.id === g.tableId)?.name || 'Sin mesa';
      return [
        `"${g.firstName}"`,
        `"${g.lastName}"`,
        `"${g.group}"`,
        `"${g.rsvpStatus}"`,
        `"${g.dietary}"`,
        `"${g.dietaryNotes || ''}"`,
        `"${g.hasPlusOne ? 'Sí' : 'No'}"`,
        `"${g.plusOneName || ''}"`,
        `"${assignedTable}"`,
        `"${g.subEvents?.welcomeCocktail ? 'Sí' : 'No'}"`,
        `"${(g.subEvents?.dinner || g.subEvents?.ceremony) ? 'Sí' : 'No'}"`,
        `"${g.subEvents?.postWeddingBrunch ? 'Sí' : 'No'}"`,
        `"${g.phone || ''}"`,
        `"${g.email || ''}"`,
        `"${g.songSuggestion || ''}"`
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `infinity-invitados-cartagena-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Mass Import Parsing
  const handleParseImport = () => {
    const lines = importText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    let count = 0;

    lines.forEach(line => {
      const parts = line.includes('\t') ? line.split('\t') : line.split(/[,;]/);
      const fullName = (parts[0] || '').trim();
      if (!fullName) return;

      const nameParts = fullName.split(' ');
      const firstName = nameParts[0] || 'Invitado';
      const lastName = nameParts.slice(1).join(' ') || '';
      const groupRaw = (parts[1] || '').trim();
      const phone = (parts[2] || '').trim();
      const email = (parts[3] || '').trim();

      const matchedGroup: GuestGroup = 
        groupsList.find(g => g.toLowerCase().includes(groupRaw.toLowerCase())) || 'Amigos en Común';

      const newGuest: Guest = {
        id: `g-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        firstName,
        lastName,
        email,
        phone,
        group: matchedGroup,
        rsvpStatus: 'pending',
        dietary: 'standard',
        hasPlusOne: false,
        subEvents: { welcomeCocktail: true, ceremony: true, cocktail: true, dinner: true, party: true, postWeddingBrunch: true },
        createdAt: new Date().toISOString().slice(0, 10)
      };

      onAddGuest(newGuest);
      count++;
    });

    setIsImportModalOpen(false);
    setImportText('');
  };

  // Bulk actions
  const handleBulkRsvp = (status: RSVPStatus) => {
    selectedGuestIds.forEach(id => {
      const g = guests.find(guest => guest.id === id);
      if (g) {
        onUpdateGuest({ ...g, rsvpStatus: status });
      }
    });
    setSelectedGuestIds([]);
  };

  const handleBulkSetSubEvent = (eventKey: 'welcomeCocktail' | 'dinner' | 'postWeddingBrunch', value: boolean) => {
    selectedGuestIds.forEach(id => {
      const g = guests.find(guest => guest.id === id);
      if (g) {
        onUpdateGuest({
          ...g,
          subEvents: {
            ...g.subEvents,
            [eventKey]: value,
            ...(eventKey === 'dinner' ? { ceremony: value, party: value, cocktail: value } : {})
          }
        });
      }
    });
    setSelectedGuestIds([]);
  };

  const handleBulkDelete = () => {
    if (confirm(`¿Deseas eliminar a los ${selectedGuestIds.length} invitados seleccionados?`)) {
      selectedGuestIds.forEach(id => onDeleteGuest(id));
      setSelectedGuestIds([]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedGuestIds.length === filteredGuests.length) {
      setSelectedGuestIds([]);
    } else {
      setSelectedGuestIds(filteredGuests.map(g => g.id));
    }
  };

  const toggleSelectGuest = (id: string) => {
    setSelectedGuestIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Stats calculation
  const confirmedCount = guests.filter(g => g.rsvpStatus === 'confirmed').length;
  const pendingCount = guests.filter(g => g.rsvpStatus === 'pending').length;
  const declinedCount = guests.filter(g => g.rsvpStatus === 'declined').length;
  const totalCountWithPlusOnes = guests.reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);

  // Multi-event headcounts (including companions if confirmed)
  const cocktailConfirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed' && g.subEvents?.welcomeCocktail);
  const cocktailTotalPersons = cocktailConfirmedGuests.reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);

  const mainWeddingConfirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed' && (g.subEvents?.dinner || g.subEvents?.ceremony));
  const mainWeddingTotalPersons = mainWeddingConfirmedGuests.reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);

  const brunchConfirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed' && g.subEvents?.postWeddingBrunch);
  const brunchTotalPersons = brunchConfirmedGuests.reduce((acc, g) => acc + 1 + (g.hasPlusOne ? 1 : 0), 0);

  return (
    <div className="space-y-6">
      {/* Header with Title & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FAF5EB] text-[#8C6621] border border-[#DDCDB4] text-[10px] font-bold tracking-wider uppercase flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#B88E3E]" /> Cartagena Destination Experience
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#2A241C] flex items-center gap-2 mt-1">
            <Users className="w-6 h-6 text-[#B88E3E]" />
            Gestión de Invitados & RSVP Multi-Evento
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7061] mt-0.5">
            Total en lista: <strong>{guests.length} titulares</strong> ({totalCountWithPlusOnes} comensales con acompañantes registrados)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF8F5] border border-[#DDCDB4] hover:bg-[#EFE9DD] text-xs font-semibold text-[#2A241C] transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-[#B88E3E]" />
            Importar
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF8F5] border border-[#DDCDB4] hover:bg-[#EFE9DD] text-xs font-semibold text-[#2A241C] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#B88E3E]" />
            Exportar CSV
          </button>

          <button
            onClick={onOpenPortal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF8F5] border border-[#DDCDB4] hover:bg-[#EFE9DD] text-xs font-semibold text-[#8C6621] transition-colors"
          >
            <QrCode className="w-3.5 h-3.5" />
            Portal Web & QR
          </button>

          <button
            id="btn-add-guest"
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B88E3E] hover:bg-[#A37B30] text-xs font-semibold text-white shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Añadir Invitado
          </button>
        </div>
      </div>

      {/* 🛥️ MULTI-EVENT DESTINATION WEDDING CARDS (Cartagena Experience) */}
      <div className="bg-gradient-to-r from-[#FAF6F0] via-[#FAF8F5] to-[#F5EFE6] p-4 sm:p-5 rounded-2xl border border-[#DDCDB4] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E6DCce] pb-3">
          <div>
            <span className="text-[10px] font-bold text-[#A07038] uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3 h-3" /> Control de Asistencia Diferenciada por Momento
            </span>
            <h3 className="text-sm sm:text-base font-serif-luxury font-bold text-[#2A241C]">
              Eventos del Fin de Semana de Bodas en Cartagena
            </h3>
          </div>
          <span className="text-[11px] text-[#7A7061] italic">
            Haz clic en un evento para filtrar la lista instantáneamente
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {/* Event 1: Sunset Welcome Cocktail */}
          <div 
            onClick={() => setSelectedSubEvent(selectedSubEvent === 'welcomeCocktail' ? 'all' : 'welcomeCocktail')}
            className={`cursor-pointer p-3.5 rounded-xl border-2 transition-all relative overflow-hidden ${
              selectedSubEvent === 'welcomeCocktail'
                ? 'bg-[#FEF7EC] border-[#B88E3E] shadow-sm'
                : 'bg-white border-[#E8E2D5] hover:border-[#DDCDB4] hover:bg-[#FAF8F5]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
                  <Sunset className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#D97706] uppercase tracking-wider block">Día 1 · Viernes</span>
                  <h4 className="text-xs font-bold text-[#2A241C] leading-tight">Cóctel Sunset en Barco</h4>
                </div>
              </div>
              {selectedSubEvent === 'welcomeCocktail' && (
                <span className="text-[10px] font-bold text-[#B88E3E] bg-white px-2 py-0.5 rounded-full border border-[#DDCDB4]">
                  Filtrando
                </span>
              )}
            </div>
            <div className="mt-3 pt-2 border-t border-[#F3ECE0] flex items-baseline justify-between">
              <div className="text-[11px] text-[#7A7061]">
                Confirmados: <strong className="text-[#2A241C]">{cocktailConfirmedGuests.length} titulares</strong>
              </div>
              <div className="text-sm font-mono font-bold text-[#B88E3E]">
                {cocktailTotalPersons} <span className="text-[10px] font-normal text-[#7A7061]">personas</span>
              </div>
            </div>
          </div>

          {/* Event 2: Main Ceremony & Gala Dinner */}
          <div 
            onClick={() => setSelectedSubEvent(selectedSubEvent === 'mainWedding' ? 'all' : 'mainWedding')}
            className={`cursor-pointer p-3.5 rounded-xl border-2 transition-all relative overflow-hidden ${
              selectedSubEvent === 'mainWedding'
                ? 'bg-[#E8F4EC] border-[#3A7D44] shadow-sm'
                : 'bg-white border-[#E8E2D5] hover:border-[#DDCDB4] hover:bg-[#FAF8F5]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider block">Día 2 · Sábado (Central)</span>
                  <h4 className="text-xs font-bold text-[#2A241C] leading-tight">Ceremonia & Banquete Gala</h4>
                </div>
              </div>
              {selectedSubEvent === 'mainWedding' && (
                <span className="text-[10px] font-bold text-[#2F6637] bg-white px-2 py-0.5 rounded-full border border-[#BDE0C7]">
                  Filtrando
                </span>
              )}
            </div>
            <div className="mt-3 pt-2 border-t border-[#E1F1E6] flex items-baseline justify-between">
              <div className="text-[11px] text-[#7A7061]">
                Confirmados: <strong className="text-[#2A241C]">{mainWeddingConfirmedGuests.length} titulares</strong>
              </div>
              <div className="text-sm font-mono font-bold text-[#2F6637]">
                {mainWeddingTotalPersons} <span className="text-[10px] font-normal text-[#7A7061]">comensales</span>
              </div>
            </div>
          </div>

          {/* Event 3: Farewell Brunch & Beach Day */}
          <div 
            onClick={() => setSelectedSubEvent(selectedSubEvent === 'postWeddingBrunch' ? 'all' : 'postWeddingBrunch')}
            className={`cursor-pointer p-3.5 rounded-xl border-2 transition-all relative overflow-hidden ${
              selectedSubEvent === 'postWeddingBrunch'
                ? 'bg-[#E0F2FE] border-[#0284C7] shadow-sm'
                : 'bg-white border-[#E8E2D5] hover:border-[#DDCDB4] hover:bg-[#FAF8F5]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                  <Palmtree className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#0284C7] uppercase tracking-wider block">Día 3 · Domingo</span>
                  <h4 className="text-xs font-bold text-[#2A241C] leading-tight">Brunch & Día de Playa</h4>
                </div>
              </div>
              {selectedSubEvent === 'postWeddingBrunch' && (
                <span className="text-[10px] font-bold text-[#0369A1] bg-white px-2 py-0.5 rounded-full border border-[#BAE6FD]">
                  Filtrando
                </span>
              )}
            </div>
            <div className="mt-3 pt-2 border-t border-[#E0F2FE] flex items-baseline justify-between">
              <div className="text-[11px] text-[#7A7061]">
                Confirmados: <strong className="text-[#2A241C]">{brunchConfirmedGuests.length} titulares</strong>
              </div>
              <div className="text-sm font-mono font-bold text-[#0284C7]">
                {brunchTotalPersons} <span className="text-[10px] font-normal text-[#7A7061]">asistentes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Status Filter Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div 
          onClick={() => setSelectedRsvp('all')}
          className={`cursor-pointer p-3 rounded-xl border transition-all ${
            selectedRsvp === 'all' 
              ? 'bg-[#EFE9DD] border-[#B88E3E] text-[#2A241C]' 
              : 'bg-white border-[#E8E2D5] text-[#5C5449] hover:bg-[#FAF8F5]'
          }`}
        >
          <div className="text-xs uppercase font-medium text-[#7A7061]">Todos en Lista</div>
          <div className="text-xl font-serif-luxury font-bold mt-0.5">{guests.length}</div>
        </div>

        <div 
          onClick={() => setSelectedRsvp('confirmed')}
          className={`cursor-pointer p-3 rounded-xl border transition-all ${
            selectedRsvp === 'confirmed' 
              ? 'bg-[#E8F4EC] border-[#3A7D44] text-[#1E4D2B]' 
              : 'bg-white border-[#E8E2D5] text-[#3A7D44] hover:bg-[#FAF8F5]'
          }`}
        >
          <div className="text-xs uppercase font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-[#3A7D44]" /> Confirmados Global
          </div>
          <div className="text-xl font-serif-luxury font-bold mt-0.5">{confirmedCount}</div>
        </div>

        <div 
          onClick={() => setSelectedRsvp('pending')}
          className={`cursor-pointer p-3 rounded-xl border transition-all ${
            selectedRsvp === 'pending' 
              ? 'bg-[#FEF7EC] border-[#D4AF37] text-[#8C6621]' 
              : 'bg-white border-[#E8E2D5] text-[#B28228] hover:bg-[#FAF8F5]'
          }`}
        >
          <div className="text-xs uppercase font-medium flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#B28228]" /> Pendientes RSVP
          </div>
          <div className="text-xl font-serif-luxury font-bold mt-0.5">{pendingCount}</div>
        </div>

        <div 
          onClick={() => setSelectedRsvp('declined')}
          className={`cursor-pointer p-3 rounded-xl border transition-all ${
            selectedRsvp === 'declined' 
              ? 'bg-[#FBEAEB] border-[#9C3D3D] text-[#781E1E]' 
              : 'bg-white border-[#E8E2D5] text-[#9C3D3D] hover:bg-[#FAF8F5]'
          }`}
        >
          <div className="text-xs uppercase font-medium flex items-center gap-1">
            <XCircle className="w-3 h-3 text-[#9C3D3D]" /> Declinados
          </div>
          <div className="text-xl font-serif-luxury font-bold mt-0.5">{declinedCount}</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E8E2D5] shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Search box */}
          <div className="sm:col-span-4 relative">
            <Search className="w-4 h-4 text-[#8E7E6B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nombre, email o teléfono..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
            />
          </div>

          {/* Group dropdown */}
          <div className="sm:col-span-3">
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
            >
              <option value="all">Todos los grupos / familias</option>
              {groupsList.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* Sub-event Filter dropdown */}
          <div className="sm:col-span-3">
            <select
              value={selectedSubEvent}
              onChange={(e) => setSelectedSubEvent(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E] font-medium text-[#2A241C]"
            >
              <option value="all">Todos los eventos</option>
              <option value="welcomeCocktail">🌅 Cóctel Sunset (Día 1)</option>
              <option value="mainWedding">💍 Boda Principal (Día 2)</option>
              <option value="postWeddingBrunch">🥥 Brunch Playa (Día 3)</option>
              <option value="allWeekend">✨ Asisten a los 3 eventos</option>
            </select>
          </div>

          {/* Diet dropdown */}
          <div className="sm:col-span-2">
            <select
              value={selectedDietary}
              onChange={(e) => setSelectedDietary(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#DDCDB4] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B88E3E]"
            >
              <option value="all">Todas las dietas</option>
              <option value="standard">Estándar</option>
              <option value="vegetarian">Vegetariano</option>
              <option value="vegan">Vegano</option>
              <option value="celiac">Celíaco (Sin gluten)</option>
              <option value="child">Infantil</option>
              <option value="dairy_free">Sin lactosa</option>
              <option value="other">Otros / Notas</option>
            </select>
          </div>
        </div>

        {/* Bulk Action Toolbar if items selected */}
        {selectedGuestIds.length > 0 && (
          <div className="flex flex-wrap items-center justify-between p-2.5 bg-[#FAF5EB] rounded-lg border border-[#DDCDB4] text-xs gap-2">
            <span className="font-semibold text-[#8C6621]">
              {selectedGuestIds.length} invitados seleccionados
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => handleBulkRsvp('confirmed')}
                className="px-2.5 py-1 rounded-md bg-[#3A7D44] text-white text-[11px] font-medium hover:bg-[#2F6637]"
              >
                ✓ Confirmar RSVP
              </button>
              <button
                onClick={() => handleBulkSetSubEvent('welcomeCocktail', true)}
                className="px-2.5 py-1 rounded-md bg-[#D97706] text-white text-[11px] font-medium hover:bg-[#B45309]"
                title="Añadir masivamente al Cóctel Sunset"
              >
                + Cóctel Sunset
              </button>
              <button
                onClick={() => handleBulkSetSubEvent('postWeddingBrunch', true)}
                className="px-2.5 py-1 rounded-md bg-[#0284C7] text-white text-[11px] font-medium hover:bg-[#0369A1]"
                title="Añadir masivamente al Brunch de Despedida"
              >
                + Brunch Playa
              </button>
              <button
                onClick={() => handleBulkRsvp('pending')}
                className="px-2.5 py-1 rounded-md bg-[#B28228] text-white text-[11px] font-medium hover:bg-[#976D1F]"
              >
                Pendientes
              </button>
              <button
                onClick={handleBulkDelete}
                className="px-2.5 py-1 rounded-md bg-[#9C3D3D] text-white text-[11px] font-medium hover:bg-[#823232]"
              >
                Eliminar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* View Switcher & Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div className="flex items-center gap-1.5 p-1 bg-[#EADFCF] rounded-2xl border border-[#D6C4B0] shadow-2xs">
          <button
            type="button"
            onClick={() => setViewMode('household')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'household'
                ? 'bg-[#2E241E] text-[#FAF6F0] shadow-xs'
                : 'text-[#5C4838] hover:text-[#2E241E] hover:bg-[#FAF6F0]/60'
            }`}
          >
            <Home className="w-4 h-4 text-[#D9A86C]" />
            <span>👨‍👩‍👧‍👦 Vista por Núcleos Familiares / Hogares</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
              viewMode === 'household' ? 'bg-[#5C4533] text-[#FAF6F0]' : 'bg-[#D6C4B0] text-[#5C4838]'
            }`}>
              {existingHouseholds.length} familias
            </span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('flat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'flat'
                ? 'bg-[#2E241E] text-[#FAF6F0] shadow-xs'
                : 'text-[#5C4838] hover:text-[#2E241E] hover:bg-[#FAF6F0]/60'
            }`}
          >
            <Users className="w-4 h-4 text-[#D9A86C]" />
            <span>📋 Vista Individual Completa</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
              viewMode === 'flat' ? 'bg-[#5C4533] text-[#FAF6F0]' : 'bg-[#D6C4B0] text-[#5C4838]'
            }`}>
              {filteredGuests.length}
            </span>
          </button>
        </div>

        <div className="text-xs text-[#7D6B5E] flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#A07038]" />
          <span>Confirmaciones en 1-clic para grupos familiares completos</span>
        </div>
      </div>

      {/* VIEW MODE 1: NÚCLEOS FAMILIARES CON CONFIRMACIÓN EN CASCADA */}
      {viewMode === 'household' ? (
        <div className="space-y-4">
          {(() => {
            // Group filtered guests
            const householdMap = new Map<string, { id: string; name: string; isHousehold: boolean; householdId?: string; members: Guest[] }>();
            
            filteredGuests.forEach(guest => {
              const key = guest.householdId || `single-${guest.id}`;
              const name = guest.householdName || `${guest.firstName} ${guest.lastName} (Individual)`;
              const isHousehold = !!guest.householdId;
              
              if (!householdMap.has(key)) {
                householdMap.set(key, { id: key, name, isHousehold, householdId: guest.householdId, members: [] });
              }
              householdMap.get(key)!.members.push(guest);
            });

            const householdList = Array.from(householdMap.values()).sort((a, b) => {
              if (a.isHousehold && !b.isHousehold) return -1;
              if (!a.isHousehold && b.isHousehold) return 1;
              return b.members.length - a.members.length;
            });

            if (householdList.length === 0) {
              return (
                <div className="bg-white p-12 rounded-2xl border border-[#E8E2D5] text-center text-[#7A7061]">
                  No se encontraron familias o invitados con los filtros seleccionados.
                </div>
              );
            }

            return householdList.map(group => {
              const totalMembers = group.members.length;
              const confirmedMembers = group.members.filter(m => m.rsvpStatus === 'confirmed').length;
              const pendingMembers = group.members.filter(m => m.rsvpStatus === 'pending').length;
              const declinedMembers = group.members.filter(m => m.rsvpStatus === 'declined').length;
              
              const head = group.members.find(m => m.isHeadOfHousehold) || group.members[0];
              const sharedTableId = group.members.find(m => m.tableId)?.tableId;
              const sharedTable = tables.find(t => t.id === sharedTableId);

              const allConfirmed = totalMembers > 0 && confirmedMembers === totalMembers;
              const allDeclined = totalMembers > 0 && declinedMembers === totalMembers;

              return (
                <div 
                  key={group.id} 
                  className={`bg-white rounded-2xl border-2 transition-all shadow-xs overflow-hidden ${
                    group.isHousehold ? 'border-[#D6C4B0] bg-[#FAF8F5]' : 'border-[#E8E2D5]'
                  }`}
                >
                  {/* Household Header */}
                  <div className="p-4 bg-[#F2ECE4] border-b border-[#D6C4B0] flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg shrink-0 shadow-2xs ${
                        group.isHousehold ? 'bg-[#2E241E] text-[#D9A86C]' : 'bg-[#EADFCF] text-[#5C4838]'
                      }`}>
                        {group.isHousehold ? <Home className="w-5 h-5" /> : <Users className="w-5 h-5" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-[#2E241E]">
                            {group.name}
                          </h3>
                          {group.isHousehold && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D9A86C]/20 text-[#6E4B27] border border-[#D9A86C]/50">
                              Núcleo Familiar ({totalMembers} integrantes)
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 mt-1 text-[11px] text-[#7D6B5E]">
                          <span>Grupo: <strong className="text-[#2E241E]">{head?.group || 'Invitados'}</strong></span>
                          <span>•</span>
                          <span className="text-[#2F6637] font-semibold">{confirmedMembers} confirmados</span>
                          {pendingMembers > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-[#8C6621] font-semibold">{pendingMembers} pendientes</span>
                            </>
                          )}
                          {declinedMembers > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-[#9C3D3D] font-semibold">{declinedMembers} declinados</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Household Cascading Action Controls */}
                    {group.isHousehold && (
                      <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-[#D6C4B0]">
                        {/* Cascade Confirm Button */}
                        <button
                          type="button"
                          onClick={() => handleApplyCascadeStatus(group.householdId!, 'confirmed')}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold shadow-2xs transition-all ${
                            allConfirmed 
                              ? 'bg-[#15803D] text-white ring-2 ring-[#22C55E]' 
                              : 'bg-[#2F6637] text-white hover:bg-[#1E4D2B] active:scale-95'
                          }`}
                          title="Confirmar a todos los miembros de esta familia en un solo clic"
                        >
                          <CheckCheck className="w-3.5 h-3.5 text-[#86EFAC]" />
                          <span>✓ Confirmar Familia Completa</span>
                        </button>

                        {/* Cascade Decline Button */}
                        <button
                          type="button"
                          onClick={() => handleApplyCascadeStatus(group.householdId!, 'declined')}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold shadow-2xs transition-all ${
                            allDeclined 
                              ? 'bg-[#9C3D3D] text-white ring-2 ring-[#EF4444]' 
                              : 'bg-[#FAF6F0] text-[#9C3D3D] hover:bg-[#FBEAEB] border border-[#F2C2C2]'
                          }`}
                          title="Declinar a todos los miembros de esta familia en un solo clic"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>✕ Declinar Familia</span>
                        </button>

                        {/* Family Table Quick Assign */}
                        <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-xl border border-[#D6C4B0] text-xs">
                          <span className="text-[10px] font-bold text-[#7D6B5E]">Mesa Familia:</span>
                          <select
                            value={sharedTableId || ''}
                            onChange={(e) => handleCascadeHouseholdTable(group.householdId!, e.target.value)}
                            className="text-xs font-semibold text-[#2E241E] bg-transparent focus:outline-hidden cursor-pointer"
                          >
                            <option value="">Sin asignar</option>
                            {tables.map(t => (
                              <option key={t.id} value={t.id}>{t.name} ({t.capacity}p)</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Members Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-white/80 border-b border-[#E8E2D5] text-[#7D6B5E] uppercase tracking-wider text-[10px]">
                          <th className="p-3 font-semibold">Integrante / Rol</th>
                          <th className="p-3 font-semibold">Estado RSVP</th>
                          <th className="p-3 font-semibold">Eventos Fin de Semana</th>
                          <th className="p-3 font-semibold">Menú & Alergias</th>
                          <th className="p-3 font-semibold">Mesa Asignada</th>
                          <th className="p-3 font-semibold text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE9DD] bg-white">
                        {group.members.map(member => {
                          const memberTable = tables.find(t => t.id === member.tableId);
                          const attendsCocktail = !!member.subEvents?.welcomeCocktail;
                          const attendsMain = !!(member.subEvents?.dinner || member.subEvents?.ceremony);
                          const attendsBrunch = !!member.subEvents?.postWeddingBrunch;

                          return (
                            <tr key={member.id} className="hover:bg-[#FAF8F5] transition-colors">
                              {/* Name & Role */}
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <div className="font-bold text-[#2E241E]">
                                    {member.firstName} {member.lastName}
                                  </div>
                                  {member.isHeadOfHousehold && (
                                    <span className="px-2 py-0.5 rounded-md text-[9.5px] font-bold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] flex items-center gap-0.5">
                                      <ShieldCheck className="w-3 h-3 text-[#D97706]" /> Titular / Cabeza
                                    </span>
                                  )}
                                  {member.relationshipInHousehold && !member.isHeadOfHousehold && (
                                    <span className="px-2 py-0.5 rounded-md text-[9.5px] font-medium bg-[#EADFCF] text-[#5C4838]">
                                      {member.relationshipInHousehold}
                                    </span>
                                  )}
                                </div>

                                {member.hasPlusOne && (
                                  <div className="text-[11px] text-[#8C6621] flex items-center gap-1 mt-0.5">
                                    <UserPlus className="w-3 h-3" />
                                    +1: {member.plusOneName || 'Acompañante'}
                                  </div>
                                )}
                                {member.notes && (
                                  <div className="text-[10px] text-[#7A7061] italic mt-0.5 line-clamp-1">
                                    "{member.notes}"
                                  </div>
                                )}
                              </td>

                              {/* RSVP Status with Cascade trigger */}
                              <td className="p-3 whitespace-nowrap">
                                <div className="inline-flex items-center gap-1">
                                  <select
                                    value={member.rsvpStatus}
                                    onChange={(e) => handleTriggerStatusChange(member, e.target.value as RSVPStatus)}
                                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border cursor-pointer focus:outline-hidden transition-all ${
                                      member.rsvpStatus === 'confirmed' 
                                        ? 'bg-[#E8F4EC] text-[#2F6637] border-[#BDE0C7]' :
                                      member.rsvpStatus === 'pending'
                                        ? 'bg-[#FEF7EC] text-[#8C6621] border-[#EEDBBA]' :
                                        'bg-[#FBEAEB] text-[#9C3D3D] border-[#F2C2C2]'
                                    }`}
                                  >
                                    <option value="confirmed">✓ Confirmado</option>
                                    <option value="pending">⏳ Pendiente</option>
                                    <option value="declined">✕ Declinado</option>
                                  </select>
                                </div>
                              </td>

                              {/* Multi-Event Attendance */}
                              <td className="p-3 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleSubEvent(member, 'welcomeCocktail')}
                                    title="Día 1: Cóctel Sunset"
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                                      attendsCocktail
                                        ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                                        : 'bg-[#F5F5F4] text-[#A8A29E] border-[#E7E5E4] opacity-50'
                                    }`}
                                  >
                                    <Sunset className="w-3 h-3" />
                                    Cóctel
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleToggleSubEvent(member, 'dinner')}
                                    title="Día 2: Boda Principal"
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                                      attendsMain
                                        ? 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]'
                                        : 'bg-[#F5F5F4] text-[#A8A29E] border-[#E7E5E4] opacity-50'
                                    }`}
                                  >
                                    <HeartHandshake className="w-3 h-3" />
                                    Boda Gala
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleToggleSubEvent(member, 'postWeddingBrunch')}
                                    title="Día 3: Brunch Playa"
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                                      attendsBrunch
                                        ? 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]'
                                        : 'bg-[#F5F5F4] text-[#A8A29E] border-[#E7E5E4] opacity-50'
                                    }`}
                                  >
                                    <Palmtree className="w-3 h-3" />
                                    Brunch
                                  </button>
                                </div>
                              </td>

                              {/* Dietary */}
                              <td className="p-3">
                                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase ${
                                  member.dietary === 'standard' ? 'bg-[#FAF8F5] text-[#5C5449]' :
                                  member.dietary === 'celiac' ? 'bg-[#FEF7EC] text-[#8C6621] border border-[#D4AF37]' :
                                  member.dietary === 'vegetarian' || member.dietary === 'vegan' ? 'bg-[#E8F4EC] text-[#2F6637] border border-[#BDE0C7]' :
                                  'bg-[#FAF0E6] text-[#7A5230]'
                                }`}>
                                  {member.dietary === 'standard' ? 'Estándar' :
                                   member.dietary === 'celiac' ? 'Celíaco' :
                                   member.dietary === 'vegetarian' ? 'Vegetariano' :
                                   member.dietary === 'vegan' ? 'Vegano' :
                                   member.dietary === 'child' ? 'Infantil' :
                                   member.dietary === 'dairy_free' ? 'Sin Lactosa' : 'Especial'}
                                </span>
                                {member.dietaryNotes && (
                                  <div className="text-[10px] text-[#9C3D3D] font-medium mt-0.5 line-clamp-1">
                                    ⚠️ {member.dietaryNotes}
                                  </div>
                                )}
                              </td>

                              {/* Assigned Table */}
                              <td className="p-3 whitespace-nowrap">
                                {memberTable ? (
                                  <span className="font-semibold text-[#8C6621]">
                                    {memberTable.name}
                                  </span>
                                ) : (
                                  <span className="text-[#8E7E6B] italic">Sin asignar</span>
                                )}
                              </td>

                              {/* Actions */}
                              <td className="p-3 text-right whitespace-nowrap space-x-1">
                                <button
                                  onClick={() => setViewingGuest(member)}
                                  className="p-1.5 rounded-lg text-[#5C5449] hover:text-[#B88E3E] hover:bg-[#FAF8F5]"
                                  title="Ver Ficha"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleOpenEditModal(member)}
                                  className="p-1.5 rounded-lg text-[#5C5449] hover:text-[#B88E3E] hover:bg-[#FAF8F5]"
                                  title="Editar"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setGuestToDelete(member)}
                                  className="p-1.5 rounded-lg text-[#5C5449] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                                  title="Eliminar"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            });
          })()}
        </div>
      ) : (
        /* VIEW MODE 2: FLAT TABLE */
        <div className="bg-white rounded-xl border border-[#E8E2D5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E8E2D5] text-[#7A7061] uppercase tracking-wider text-[11px]">
                  <th className="p-3 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={filteredGuests.length > 0 && selectedGuestIds.length === filteredGuests.length}
                      onChange={toggleSelectAll}
                      className="rounded border-[#DDCDB4] text-[#B88E3E] focus:ring-[#B88E3E]"
                    />
                  </th>
                  <th className="p-3 font-semibold">Invitado / Pareja</th>
                  <th className="p-3 font-semibold">Grupo</th>
                  <th className="p-3 font-semibold">Estado RSVP</th>
                  <th className="p-3 font-semibold">Eventos Asistirá (Cartagena)</th>
                  <th className="p-3 font-semibold">Menú & Alergias</th>
                  <th className="p-3 font-semibold">Mesa</th>
                  <th className="p-3 font-semibold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DD]">
                {filteredGuests.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-[#7A7061]">
                      No se encontraron invitados con los filtros seleccionados.
                    </td>
                  </tr>
                ) : (
                  filteredGuests.map((guest) => {
                    const assignedTable = tables.find(t => t.id === guest.tableId);
                    const isSelected = selectedGuestIds.includes(guest.id);

                    const attendsCocktail = !!guest.subEvents?.welcomeCocktail;
                    const attendsMain = !!(guest.subEvents?.dinner || guest.subEvents?.ceremony);
                    const attendsBrunch = !!guest.subEvents?.postWeddingBrunch;

                    return (
                      <tr 
                        key={guest.id} 
                        className={`hover:bg-[#FAF8F5] transition-colors ${isSelected ? 'bg-[#FAF5EB]' : ''}`}
                      >
                        <td className="p-3 text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectGuest(guest.id)}
                            className="rounded border-[#DDCDB4] text-[#B88E3E] focus:ring-[#B88E3E]"
                          />
                        </td>

                        {/* Name & Plus One */}
                        <td className="p-3">
                          <div className="font-semibold text-[#2A241C] flex items-center gap-1.5">
                            {guest.firstName} {guest.lastName}
                            {guest.isHeadOfHousehold && (
                              <span title="Titular del Hogar" className="text-amber-600">👑</span>
                            )}
                          </div>
                          {guest.hasPlusOne && (
                            <div className="text-[11px] text-[#8C6621] flex items-center gap-1 mt-0.5">
                              <UserPlus className="w-3 h-3" />
                              +1: {guest.plusOneName || 'Acompañante'}
                            </div>
                          )}
                          {guest.notes && (
                            <div className="text-[10px] text-[#7A7061] italic mt-0.5 line-clamp-1">
                              "{guest.notes}"
                            </div>
                          )}
                        </td>

                        {/* Group */}
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#EFE9DD] text-[#5C5449] border border-[#DDCDB4] whitespace-nowrap">
                            {guest.group}
                          </span>
                        </td>

                        {/* RSVP Status with cascade check */}
                        <td className="p-3 whitespace-nowrap">
                          <select
                            value={guest.rsvpStatus}
                            onChange={(e) => handleTriggerStatusChange(guest, e.target.value as RSVPStatus)}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer focus:outline-hidden ${
                              guest.rsvpStatus === 'confirmed' ? 'bg-[#E8F4EC] text-[#2F6637] border-[#BDE0C7]' :
                              guest.rsvpStatus === 'pending' ? 'bg-[#FEF7EC] text-[#8C6621] border-[#EEDBBA]' :
                              'bg-[#FBEAEB] text-[#9C3D3D] border-[#F2C2C2]'
                            }`}
                          >
                            <option value="confirmed">✓ Confirmado</option>
                            <option value="pending">⏳ Pendiente</option>
                            <option value="declined">✕ Declinado</option>
                          </select>
                        </td>

                        {/* Multi-Event Attendance Badges */}
                        <td className="p-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleSubEvent(guest, 'welcomeCocktail')}
                              title="Día 1: Cóctel Sunset"
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                                attendsCocktail
                                  ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                                  : 'bg-[#F5F5F4] text-[#A8A29E] border-[#E7E5E4] opacity-50'
                              }`}
                            >
                              <Sunset className="w-3 h-3" />
                              Cóctel
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleSubEvent(guest, 'dinner')}
                              title="Día 2: Boda Principal"
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                                attendsMain
                                  ? 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]'
                                  : 'bg-[#F5F5F4] text-[#A8A29E] border-[#E7E5E4] opacity-50'
                              }`}
                            >
                              <HeartHandshake className="w-3 h-3" />
                              Boda Gala
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleSubEvent(guest, 'postWeddingBrunch')}
                              title="Día 3: Brunch Playa"
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                                attendsBrunch
                                  ? 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]'
                                  : 'bg-[#F5F5F4] text-[#A8A29E] border-[#E7E5E4] opacity-50'
                              }`}
                            >
                              <Palmtree className="w-3 h-3" />
                              Brunch
                            </button>
                          </div>
                        </td>

                        {/* Dietary */}
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase ${
                            guest.dietary === 'standard' ? 'bg-[#FAF8F5] text-[#5C5449]' :
                            guest.dietary === 'celiac' ? 'bg-[#FEF7EC] text-[#8C6621] border border-[#D4AF37]' :
                            guest.dietary === 'vegetarian' || guest.dietary === 'vegan' ? 'bg-[#E8F4EC] text-[#2F6637] border border-[#BDE0C7]' :
                            'bg-[#FAF0E6] text-[#7A5230]'
                          }`}>
                            {guest.dietary === 'standard' ? 'Estándar' :
                             guest.dietary === 'celiac' ? 'Celíaco' :
                             guest.dietary === 'vegetarian' ? 'Vegetariano' :
                             guest.dietary === 'vegan' ? 'Vegano' :
                             guest.dietary === 'child' ? 'Infantil' :
                             guest.dietary === 'dairy_free' ? 'Sin Lactosa' : 'Especial'}
                          </span>
                          {guest.dietaryNotes && (
                            <div className="text-[10px] text-[#9C3D3D] font-medium mt-0.5 line-clamp-1">
                              ⚠️ {guest.dietaryNotes}
                            </div>
                          )}
                        </td>

                        {/* Table */}
                        <td className="p-3 whitespace-nowrap">
                          {assignedTable ? (
                            <span className="font-semibold text-[#8C6621]">
                              {assignedTable.name}
                            </span>
                          ) : (
                            <span className="text-[#8E7E6B] italic">Sin asignar</span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="p-3 text-right whitespace-nowrap space-x-1">
                          <button
                            onClick={() => setViewingGuest(guest)}
                            className="p-1.5 rounded-lg text-[#5C5449] hover:text-[#B88E3E] hover:bg-[#FAF8F5]"
                            title="Ver Ficha"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleOpenEditModal(guest)}
                            className="p-1.5 rounded-lg text-[#5C5449] hover:text-[#B88E3E] hover:bg-[#FAF8F5]"
                            title="Editar"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setGuestToDelete(guest)}
                            className="p-1.5 rounded-lg text-[#5C5449] hover:text-[#9C3D3D] hover:bg-[#FBEAEB] transition-colors cursor-pointer"
                            title="Eliminar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 👨‍👩‍👧‍👦 CASCADE CONFIRMATION DIALOG MODAL */}
      {cascadeModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCascadeModal(null);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-lg rounded-3xl border-2 border-[#D6C4B0] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-start justify-between pb-3 border-b border-[#D6C4B0]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#2E241E] text-[#D9A86C] flex items-center justify-center">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A07038]">
                    Confirmación en Cascada
                  </span>
                  <h3 className="text-lg font-natural-title font-bold text-[#2E241E]">
                    {cascadeModal.guest.householdName || 'Núcleo Familiar'}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setCascadeModal(null)}
                className="p-1.5 rounded-xl text-[#7D6B5E] hover:bg-[#EADFCF] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-[#5C4838] leading-relaxed">
                Has cambiado el estado de <strong>{cascadeModal.guest.firstName} {cascadeModal.guest.lastName}</strong> a{' '}
                <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[11px] ${
                  cascadeModal.targetStatus === 'confirmed' ? 'bg-[#E8F4EC] text-[#2F6637]' :
                  cascadeModal.targetStatus === 'declined' ? 'bg-[#FBEAEB] text-[#9C3D3D]' :
                  'bg-[#FEF7EC] text-[#8C6621]'
                }`}>
                  {cascadeModal.targetStatus === 'confirmed' ? 'Confirmado' :
                   cascadeModal.targetStatus === 'declined' ? 'Declinado' : 'Pendiente'}
                </span>.
              </p>

              <div className="p-3 bg-white rounded-2xl border border-[#D6C4B0] space-y-2">
                <span className="text-[11px] font-bold text-[#2E241E] block">
                  Integrantes de esta familia ({cascadeModal.householdMembers.length}):
                </span>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {cascadeModal.householdMembers.map(m => (
                    <div key={m.id} className="flex items-center justify-between text-xs p-1.5 rounded-lg bg-[#FAF6F0]">
                      <span className="font-semibold text-[#2E241E]">
                        {m.firstName} {m.lastName} {m.isHeadOfHousehold ? '👑' : ''}
                      </span>
                      <span className="text-[10px] text-[#7D6B5E]">
                        Estado actual: {m.rsvpStatus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs font-semibold text-[#2E241E]">
                ¿Deseas aplicar este cambio a todos los integrantes de la familia en cascada?
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-[#D6C4B0]">
              <button
                type="button"
                onClick={() => handleApplyCascadeStatus(cascadeModal.guest.householdId!, cascadeModal.targetStatus)}
                className="w-full sm:flex-1 py-2.5 rounded-xl bg-[#2F6637] text-white text-xs font-bold hover:bg-[#1E4D2B] shadow-xs flex items-center justify-center gap-1.5"
              >
                <CheckCheck className="w-4 h-4 text-[#86EFAC]" />
                <span>Sí, aplicar a toda la familia ({cascadeModal.householdMembers.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateGuest({
                    ...cascadeModal.guest,
                    rsvpStatus: cascadeModal.targetStatus
                  });
                  setCascadeModal(null);
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#EADFCF] text-[#5C4838] text-xs font-semibold hover:bg-[#D6C4B0]"
              >
                Solo a {cascadeModal.guest.firstName}
              </button>

              <button
                type="button"
                onClick={() => setCascadeModal(null)}
                className="w-full sm:w-auto px-3 py-2.5 text-xs text-[#7D6B5E] hover:text-[#2E241E]"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Guest Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-2xl rounded-3xl border-2 border-[#D6C4B0] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-start justify-between pb-3 border-b border-[#D6C4B0]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A07038]">
                  Cartagena Destination Wedding
                </span>
                <h3 className="text-xl font-natural-title font-bold text-[#2E241E]">
                  {editingGuest ? 'Editar Ficha de Invitado' : 'Añadir Nuevo Invitado'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-xl text-[#7D6B5E] hover:bg-[#EADFCF] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveGuest} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Nombre *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                    placeholder="Ej. Sofía"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Apellidos</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                    placeholder="Ej. de la Riva"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Grupo / Afinidad</label>
                  <select
                    value={formData.group}
                    onChange={(e) => setFormData({ ...formData, group: e.target.value as GuestGroup })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  >
                    {groupsList.map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Estado de Confirmación (RSVP Global)</label>
                  <select
                    value={formData.rsvpStatus}
                    onChange={(e) => setFormData({ ...formData, rsvpStatus: e.target.value as RSVPStatus })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  >
                    <option value="pending">⏳ Pendiente</option>
                    <option value="confirmed">✓ Confirmado</option>
                    <option value="declined">✕ Declinado</option>
                  </select>
                </div>
              </div>

              {/* 👨‍👩‍👧‍👦 NÚCLEO FAMILIAR / HOGAR CONFIGURATION */}
              <div className="p-3.5 bg-white rounded-2xl border border-[#D6C4B0] space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#2E241E] flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5 text-[#A07038]" /> Núcleo Familiar / Hogar (Gestión en Cascada)
                  </label>
                  <span className="text-[10px] text-[#A07038] font-medium">Agrupación Familiar</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5C4838] mb-1">Familia / Hogar Asignado</label>
                    <select
                      value={isNewHouseholdInput ? '__new__' : (formData.householdId || '')}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === '__new__') {
                          setIsNewHouseholdInput(true);
                          setFormData({ ...formData, householdId: '', householdName: '' });
                        } else if (val === '') {
                          setIsNewHouseholdInput(false);
                          setFormData({ ...formData, householdId: '', householdName: '' });
                        } else {
                          setIsNewHouseholdInput(false);
                          const hh = existingHouseholds.find(h => h.id === val);
                          setFormData({ ...formData, householdId: val, householdName: hh ? hh.name : '' });
                        }
                      }}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                    >
                      <option value="">Sin núcleo familiar (Individual)</option>
                      {existingHouseholds.map(h => (
                        <option key={h.id} value={h.id}>👨‍👩‍👦 {h.name}</option>
                      ))}
                      <option value="__new__">➕ Crear Nuevo Núcleo Familiar...</option>
                    </select>
                  </div>

                  {isNewHouseholdInput ? (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5C4838] mb-1">Nombre de la Nueva Familia / Hogar *</label>
                      <input
                        type="text"
                        value={customHouseholdName}
                        onChange={(e) => setCustomHouseholdName(e.target.value)}
                        placeholder="Ej. Familia Rodríguez Gómez"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5C4838] mb-1">Rol / Relación en el Hogar</label>
                      <input
                        type="text"
                        value={formData.relationshipInHousehold || ''}
                        onChange={(e) => setFormData({ ...formData, relationshipInHousehold: e.target.value })}
                        placeholder="Ej. Titular, Pareja, Hijo/a (8 años), Madre"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                      />
                    </div>
                  )}
                </div>

                {(formData.householdId || isNewHouseholdInput) && (
                  <div className="flex items-center gap-2 pt-1 border-t border-[#F0E6D8]">
                    <input
                      type="checkbox"
                      id="chk-head-of-household"
                      checked={formData.isHeadOfHousehold}
                      onChange={(e) => setFormData({ ...formData, isHeadOfHousehold: e.target.checked })}
                      className="rounded border-[#D6C4B0] text-[#A07038] focus:ring-[#A07038]"
                    />
                    <label htmlFor="chk-head-of-household" className="text-[11px] font-semibold text-[#2E241E] cursor-pointer flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#B88E3E]" /> Es el Representante / Titular Principal de este Hogar
                    </label>
                  </div>
                )}
              </div>

              {/* 🛥️ MULTI-EVENT ATTENDANCE CONFIGURATION IN MODAL */}
              <div className="p-3.5 bg-white rounded-2xl border border-[#D6C4B0] space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#2E241E] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#A07038]" /> Asistencia a Eventos del Fin de Semana
                  </label>
                  <span className="text-[10px] text-[#A07038] font-medium">Boda de Destino</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  {/* Event 1: Sunset Cocktail */}
                  <label className={`p-2.5 rounded-xl border cursor-pointer flex items-start gap-2 transition-all ${
                    formData.subEvents?.welcomeCocktail ? 'bg-[#FEF3C7]/40 border-[#F59E0B]' : 'bg-[#FAF6F0] border-[#E6DCce]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={!!formData.subEvents?.welcomeCocktail}
                      onChange={(e) => setFormData({
                        ...formData,
                        subEvents: { ...formData.subEvents, welcomeCocktail: e.target.checked }
                      })}
                      className="mt-0.5 rounded border-[#D6C4B0] text-[#D97706] focus:ring-[#D97706]"
                    />
                    <div>
                      <div className="text-[11px] font-bold text-[#2E241E] flex items-center gap-1">
                        <Sunset className="w-3 h-3 text-[#D97706]" /> Cóctel Sunset
                      </div>
                      <div className="text-[9.5px] text-[#7D6B5E]">Día 1 · Barco / Terraza</div>
                    </div>
                  </label>

                  {/* Event 2: Main Ceremony & Dinner */}
                  <label className={`p-2.5 rounded-xl border cursor-pointer flex items-start gap-2 transition-all ${
                    (formData.subEvents?.dinner || formData.subEvents?.ceremony) ? 'bg-[#DCFCE7]/40 border-[#16A34A]' : 'bg-[#FAF6F0] border-[#E6DCce]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={!!(formData.subEvents?.dinner || formData.subEvents?.ceremony)}
                      onChange={(e) => setFormData({
                        ...formData,
                        subEvents: { 
                          ...formData.subEvents, 
                          dinner: e.target.checked,
                          ceremony: e.target.checked,
                          cocktail: e.target.checked,
                          party: e.target.checked
                        }
                      })}
                      className="mt-0.5 rounded border-[#D6C4B0] text-[#16A34A] focus:ring-[#16A34A]"
                    />
                    <div>
                      <div className="text-[11px] font-bold text-[#2E241E] flex items-center gap-1">
                        <HeartHandshake className="w-3 h-3 text-[#16A34A]" /> Boda & Banquete
                      </div>
                      <div className="text-[9.5px] text-[#7D6B5E]">Día 2 · Hotel Las Américas</div>
                    </div>
                  </label>

                  {/* Event 3: Farewell Brunch */}
                  <label className={`p-2.5 rounded-xl border cursor-pointer flex items-start gap-2 transition-all ${
                    formData.subEvents?.postWeddingBrunch ? 'bg-[#E0F2FE]/40 border-[#0284C7]' : 'bg-[#FAF6F0] border-[#E6DCce]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={!!formData.subEvents?.postWeddingBrunch}
                      onChange={(e) => setFormData({
                        ...formData,
                        subEvents: { ...formData.subEvents, postWeddingBrunch: e.target.checked }
                      })}
                      className="mt-0.5 rounded border-[#D6C4B0] text-[#0284C7] focus:ring-[#0284C7]"
                    />
                    <div>
                      <div className="text-[11px] font-bold text-[#2E241E] flex items-center gap-1">
                        <Palmtree className="w-3 h-3 text-[#0284C7]" /> Brunch Playa
                      </div>
                      <div className="text-[9.5px] text-[#7D6B5E]">Día 3 · Beach Club</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Plus one config */}
              <div className="p-3.5 bg-white rounded-2xl border border-[#D6C4B0] space-y-3 shadow-2xs">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="chk-has-plusone"
                    checked={formData.hasPlusOne}
                    onChange={(e) => setFormData({ ...formData, hasPlusOne: e.target.checked })}
                    className="rounded border-[#D6C4B0] text-[#A07038] focus:ring-[#A07038]"
                  />
                  <label htmlFor="chk-has-plusone" className="text-xs font-semibold text-[#2E241E] cursor-pointer">
                    Tiene acompañante (+1 incluido en invitación)
                  </label>
                </div>

                {formData.hasPlusOne && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5C4838] mb-1">Nombre del Acompañante</label>
                      <input
                        type="text"
                        value={formData.plusOneName || ''}
                        onChange={(e) => setFormData({ ...formData, plusOneName: e.target.value })}
                        className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                        placeholder="Nombre completo"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5C4838] mb-1">Menú del Acompañante</label>
                      <select
                        value={formData.plusOneDietary || 'standard'}
                        onChange={(e) => setFormData({ ...formData, plusOneDietary: e.target.value as DietaryType })}
                        className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] focus:outline-hidden focus:border-[#A07038]"
                      >
                        <option value="standard">Estándar</option>
                        <option value="vegetarian">Vegetariano</option>
                        <option value="vegan">Vegano</option>
                        <option value="celiac">Celíaco</option>
                        <option value="child">Infantil</option>
                        <option value="dairy_free">Sin lactosa</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Dietary specifics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Requisito de Menú (Titular)</label>
                  <select
                    value={formData.dietary}
                    onChange={(e) => setFormData({ ...formData, dietary: e.target.value as DietaryType })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  >
                    <option value="standard">Estándar (Carne / Pescado)</option>
                    <option value="vegetarian">Vegetariano</option>
                    <option value="vegan">Vegano</option>
                    <option value="celiac">Celíaco (Gluten Free)</option>
                    <option value="child">Menú Infantil</option>
                    <option value="dairy_free">Sin Lactosa</option>
                    <option value="other">Otras alergias / requerimientos</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Notas Médicas o Alergias Específicas</label>
                  <input
                    type="text"
                    value={formData.dietaryNotes || ''}
                    onChange={(e) => setFormData({ ...formData, dietaryNotes: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                    placeholder="Ej. Alergia severa a frutos secos / mariscos"
                  />
                </div>
              </div>

              {/* Table assignment and Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Mesa Asignada</label>
                  <select
                    value={formData.tableId || ''}
                    onChange={(e) => setFormData({ ...formData, tableId: e.target.value || undefined })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  >
                    <option value="">Sin asignar</option>
                    {tables.map(t => (
                      <option key={t.id} value={t.id}>{t.name} (Cap: {t.capacity})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Teléfono (WhatsApp)</label>
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                    placeholder="+57 300 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4838] mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                    placeholder="email@ejemplo.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Canción Sugerida para el DJ</label>
                <input
                  type="text"
                  value={formData.songSuggestion || ''}
                  onChange={(e) => setFormData({ ...formData, songSuggestion: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  placeholder="Artista - Título de canción"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C4838] mb-1">Notas Internas</label>
                <textarea
                  rows={2}
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038]"
                  placeholder="Detalles sobre hotel de estadía en Cartagena, traslados, etc."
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
                  Guardar Invitado
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 👁️ VIEW GUEST DETAILS POPUP MODAL (Closes on outside click) */}
      {viewingGuest && (
        <div
          id="modal-view-guest-details"
          onClick={() => setViewingGuest(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-lg rounded-3xl border-2 border-[#D6C4B0] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#D6C4B0]">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EADFCF] text-[#5C4028] border border-[#D6C4B0] text-[10.5px] font-semibold">
                    {viewingGuest.group}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${
                    viewingGuest.rsvpStatus === 'confirmed'
                      ? 'bg-[#E8F4EC] text-[#2F6637] border-[#BDE0C7]'
                      : viewingGuest.rsvpStatus === 'pending'
                      ? 'bg-[#FEF7EC] text-[#8C6621] border-[#EEDBBA]'
                      : 'bg-[#FBEAEB] text-[#9C3D3D] border-[#F2C2C2]'
                  }`}>
                    {viewingGuest.rsvpStatus === 'confirmed' ? '✓ Asistencia Confirmada' : viewingGuest.rsvpStatus === 'pending' ? '⏳ RSVP Pendiente' : '✕ No Asistirá'}
                  </span>
                </div>
                <h3 className="text-xl font-natural-title font-bold text-[#2E241E]">
                  {viewingGuest.firstName} {viewingGuest.lastName}
                </h3>
              </div>

              <button
                onClick={() => setViewingGuest(null)}
                className="p-2 rounded-xl text-[#7D6B5E] hover:text-[#2E241E] hover:bg-[#EADFCF] transition-colors shrink-0"
                title="Cerrar (o haz clic fuera)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Multi-Evento Cartagena Status Section */}
            <div className="bg-white p-4 rounded-2xl border border-[#D6C4B0] space-y-3 shadow-2xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#A07038] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Asistencia a Eventos del Destino (Cartagena)
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className={`p-2.5 rounded-xl border ${
                  viewingGuest.subEvents?.welcomeCocktail ? 'bg-[#FEF3C7]/50 border-[#F59E0B] text-[#92400E]' : 'bg-[#FAF6F0] border-[#E6DCce] text-[#A8A29E]'
                }`}>
                  <Sunset className="w-4 h-4 mx-auto mb-1" />
                  <div className="font-bold text-[11px]">Cóctel Sunset</div>
                  <div className="text-[9.5px] mt-0.5">{viewingGuest.subEvents?.welcomeCocktail ? '✓ Asistirá' : '— No asistirá'}</div>
                </div>

                <div className={`p-2.5 rounded-xl border ${
                  (viewingGuest.subEvents?.dinner || viewingGuest.subEvents?.ceremony) ? 'bg-[#DCFCE7]/50 border-[#16A34A] text-[#166534]' : 'bg-[#FAF6F0] border-[#E6DCce] text-[#A8A29E]'
                }`}>
                  <HeartHandshake className="w-4 h-4 mx-auto mb-1" />
                  <div className="font-bold text-[11px]">Boda Gala</div>
                  <div className="text-[9.5px] mt-0.5">{(viewingGuest.subEvents?.dinner || viewingGuest.subEvents?.ceremony) ? '✓ Asistirá' : '— No asistirá'}</div>
                </div>

                <div className={`p-2.5 rounded-xl border ${
                  viewingGuest.subEvents?.postWeddingBrunch ? 'bg-[#E0F2FE]/50 border-[#0284C7] text-[#075985]' : 'bg-[#FAF6F0] border-[#E6DCce] text-[#A8A29E]'
                }`}>
                  <Palmtree className="w-4 h-4 mx-auto mb-1" />
                  <div className="font-bold text-[11px]">Brunch Playa</div>
                  <div className="text-[9.5px] mt-0.5">{viewingGuest.subEvents?.postWeddingBrunch ? '✓ Asistirá' : '— No asistirá'}</div>
                </div>
              </div>
            </div>

            {/* Guest Attributes Grid */}
            <div className="bg-white rounded-2xl border border-[#D6C4B0] p-4 space-y-3 shadow-2xs text-xs">
              {/* Plus One */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-[#A07038]" /> Acompañante (+1):
                </span>
                <span className="font-semibold text-[#2E241E]">
                  {viewingGuest.hasPlusOne ? `${viewingGuest.plusOneName || 'Acompañante'} (${viewingGuest.plusOneDietary || 'Estándar'})` : 'No incluye +1'}
                </span>
              </div>

              {/* Table */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-[#A07038]" /> Mesa de Banquete:
                </span>
                <span className="font-bold text-[#A07038] bg-[#FAF6F0] px-2.5 py-1 rounded-lg border border-[#D6C4B0]">
                  {tables.find(t => t.id === viewingGuest.tableId)?.name || 'Sin mesa asignada'}
                </span>
              </div>

              {/* Dietary */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium">Requisito Dietético / Menú:</span>
                <span className="font-semibold text-[#2E241E] capitalize">
                  {viewingGuest.dietary} {viewingGuest.dietaryNotes ? `(⚠️ ${viewingGuest.dietaryNotes})` : ''}
                </span>
              </div>

              {/* Contact */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium">Teléfono / WhatsApp:</span>
                <span className="font-semibold text-[#2E241E]">{viewingGuest.phone || 'No registrado'}</span>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between py-1.5 border-b border-[#E6DCce]">
                <span className="text-[#7D6B5E] font-medium">Correo Electrónico:</span>
                <span className="font-semibold text-[#2E241E]">{viewingGuest.email || 'No registrado'}</span>
              </div>

              {/* DJ Song */}
              {viewingGuest.songSuggestion && (
                <div className="py-1.5 border-b border-[#E6DCce]">
                  <span className="text-[#7D6B5E] font-medium block mb-0.5">🎵 Canción sugerida para el DJ:</span>
                  <span className="font-semibold text-[#8C6621] italic">{viewingGuest.songSuggestion}</span>
                </div>
              )}

              {/* Notes */}
              {viewingGuest.notes && (
                <div className="pt-1">
                  <span className="text-[#7D6B5E] font-semibold block mb-1">Notas Internas & Logística:</span>
                  <p className="text-[#2E241E] bg-[#FAF6F0] p-2.5 rounded-xl border border-[#D6C4B0] text-xs leading-relaxed italic">
                    {viewingGuest.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-[#D6C4B0]">
              <p className="text-[11px] text-[#7D6B5E]">
                Haz clic fuera de este cuadro para cerrar.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingGuest(null)}
                  className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#6B5A4D] hover:bg-[#EFE9DF] transition-colors"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const guestToEdit = viewingGuest;
                    setViewingGuest(null);
                    handleOpenEditModal(guestToEdit);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] text-white shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Editar Invitado
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mass Import Modal */}
      {isImportModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsImportModalOpen(false);
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] w-full max-w-xl rounded-3xl border border-[#D6C4B0] p-6 shadow-2xl space-y-4"
          >
            <h3 className="text-xl font-natural-title font-bold text-[#2E241E] flex items-center gap-2">
              <Upload className="w-5 h-5 text-[#A07038]" />
              Importador Masivo de Invitados (Texto / Excel / CSV)
            </h3>

            <p className="text-xs text-[#7A7061]">
              Pega aquí las filas de tu hoja de cálculo o lista de nombres. Puedes incluir una persona por línea, separando columnas con coma, punto y coma o tabulación:
              <br />
              <code className="bg-white px-2 py-1 rounded border border-[#D6C4B0] text-[11px] text-[#8C6621] mt-1.5 block">
                Nombre y Apellidos, Grupo, Teléfono, Email
              </code>
            </p>

            <textarea
              rows={8}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Ejemplo:&#10;Lucía Morales, Amigos Novia, +57 300 111 2222, lucia@ejemplo.com&#10;Marcos Torres, Compañeros de Trabajo, +57 300 333 4444&#10;Beatriz Ramos, Familia Novio"
              className="w-full p-3 text-xs rounded-2xl border border-[#D6C4B0] bg-white focus:outline-hidden focus:border-[#A07038] font-mono"
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-[#D6C4B0]">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 text-xs rounded-xl border border-[#D6C4B0] text-[#5C4838] hover:bg-[#FAF6F0]"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleParseImport}
                disabled={!importText.trim()}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A07038] text-white hover:bg-[#8C5E2E] disabled:opacity-50"
              >
                Procesar e Importar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Guest Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!guestToDelete}
        onClose={() => setGuestToDelete(null)}
        onConfirm={() => {
          if (guestToDelete) {
            onDeleteGuest(guestToDelete.id);
            setGuestToDelete(null);
          }
        }}
        title="¿Eliminar a este invitado?"
        message="Se eliminará su registro, confirmaciones RSVP y asignación de mesa."
        itemName={guestToDelete ? `${guestToDelete.firstName} ${guestToDelete.lastName} (${guestToDelete.group})` : undefined}
        confirmButtonText="Eliminar Invitado"
      />
    </div>
  );
};

