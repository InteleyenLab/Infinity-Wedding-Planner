export type RSVPStatus = 'confirmed' | 'pending' | 'declined';

export type DietaryType = 'standard' | 'vegetarian' | 'vegan' | 'celiac' | 'child' | 'dairy_free' | 'other';

export type GuestGroup = 
  | 'Familia Novia'
  | 'Familia Novio'
  | 'Amigos Novia'
  | 'Amigos Novio'
  | 'Amigos en Común'
  | 'Compañeros de Trabajo'
  | 'Corte de Honor'
  | 'Compromiso / Varios';

export interface SubEventsAttendance {
  welcomeCocktail?: boolean; // 🌅 Cóctel de Bienvenida / Sunset Boat Party (Día 1)
  ceremony: boolean;        // 💍 Ceremonia Religiosa / Simbólica
  cocktail: boolean;        // 🍸 Cóctel de Recepción
  dinner: boolean;          // 🍽️ Banquete & Cena de Gala (Día 2)
  party: boolean;           // 🎉 Fiesta & Hora Loca
  postWeddingBrunch: boolean; // 🥥 Brunch de Despedida / Día de Playa (Día 3)
}

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  group: GuestGroup;
  rsvpStatus: RSVPStatus;
  dietary: DietaryType;
  dietaryNotes?: string;
  hasPlusOne: boolean;
  plusOneName?: string;
  plusOneDietary?: DietaryType;
  tableId?: string;
  subEvents: SubEventsAttendance;
  songSuggestion?: string;
  notes?: string;
  // 👨‍👩‍👧‍👦 Gestión de Núcleos Familiares / Hogares
  householdId?: string;
  householdName?: string;
  isHeadOfHousehold?: boolean;
  relationshipInHousehold?: string;
  createdAt: string;
}

export type TableShape = 
  | 'round' 
  | 'rectangular' 
  | 'imperial' 
  | 'square'
  | 'sweetheart' 
  | 'dessert_table'
  | 'dj_sound'
  | 'lighting_truss'
  | 'stage'
  | 'dance_floor' 
  | 'bar' 
  | 'lounge'
  | 'floral_arch'
  | 'photobooth'
  | 'welcome_table';

export interface TableItem {
  id: string;
  name: string;
  shape: TableShape;
  capacity: number;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number; // 0 - 360 degrees
  assignedGuestIds: string[];
  notes?: string;
  customColor?: string;
  isLocked?: boolean;
  category?: 'tables' | 'production' | 'decor' | 'amenities';
}

export interface LayoutPlan {
  id: string;
  name: string;
  description?: string;
  type: 'ceremony' | 'reception' | 'party' | 'cocktail' | 'custom';
  tables: TableItem[];
  createdAt: string;
}

export type BudgetCategory = 
  | 'venue' 
  | 'catering' 
  | 'photo_video' 
  | 'attire_beauty' 
  | 'music_entertainment' 
  | 'flowers_decor' 
  | 'stationery_gifts' 
  | 'transport_lodging' 
  | 'ceremony_rings' 
  | 'other';

export type PaymentStatus = 'paid' | 'partial' | 'unpaid';

export type PaymentMethod = 
  | 'Transferencia Bancaria'
  | 'Consignación'
  | 'Tarjeta de Crédito / Débito'
  | 'Efectivo'
  | 'PSE / Nequi / Daviplata'
  | 'Pendiente';

export interface BudgetItem {
  id: string;
  name: string;
  category: BudgetCategory;
  estimatedCost: number;
  actualCost: number;
  paidAmount: number;
  dueDate: string;
  status: PaymentStatus;
  payer: 'Pareja' | 'Familia Novia' | 'Familia Novio' | 'Otro';
  paymentMethod: PaymentMethod;
  vendorId?: string;
  notes?: string;
}

export interface TimelineEvent {
  id: string;
  time: string; // HH:MM format e.g. "17:30"
  endTime?: string;
  title: string;
  description: string;
  category: 'prep' | 'ceremony' | 'cocktail' | 'dinner' | 'party' | 'logistics';
  location: string;
  responsiblePerson: string;
  isCompleted: boolean;
}

export type VendorCategory = 
  | 'Lugar & Espacios'
  | 'Catering & Bebidas'
  | 'Fotografía & Vídeo'
  | 'Música & DJ'
  | 'Sonido & Iluminación'
  | 'Decoración & Flores'
  | 'Vestuario & Belleza'
  | 'Mesa de Postres & Torta'
  | 'Papelería & Detalles'
  | 'Transporte & Coches'
  | 'Oficiante & Ceremonia'
  | 'Otro';

export type ContractStatus = 'draft' | 'sent' | 'signed';

export interface VendorPaymentReceipt {
  id: string;
  receiptNumber: string;
  date: string;
  amount: number;
  concept: string;
  paymentMethod: PaymentMethod;
  referenceNumber?: string;
  notes?: string;
  receivedBy?: string;
}

export interface MasterVendor {
  id: string;
  businessName: string; // Razón Social oficial
  tradeName: string; // Nombre comercial / Marca
  taxId: string; // NIT / RUT / Cédula
  legalRepresentative: string; // Representante Legal
  category: VendorCategory;
  contactName: string;
  phone: string;
  email: string;
  city: string;
  website?: string;
  averageRate?: number;
  bankDetails?: string; // Banco, tipo y número de cuenta
  standardTerms?: string;
  rating?: number;
  notes?: string;
  createdAt: string;
}

export interface Vendor {
  id: string;
  masterVendorId?: string; // Vínculo al catálogo global
  name: string; // Nombre comercial / Razón social
  taxId?: string; // NIT o Cédula
  legalRepresentative?: string; // Representante Legal
  category: VendorCategory;
  contactName: string;
  phone: string;
  email: string;
  city?: string;
  website?: string;
  priceQuote: number;
  depositPaid: number;
  paymentDueDate?: string; // Fecha límite de pago / liquidación (YYYY-MM-DD)
  paymentTerms?: string; // Términos o condiciones de pago (ej. 50% anticipo, saldo 15 días antes)
  contractNumber?: string;
  contractStatus: ContractStatus; // Borrador, Enviado, Firmado
  contractSignedDate?: string;
  contractSignatureData?: string; // Firma digital del proveedor (trazo base64 o firma manuscrita)
  plannerSignatureData?: string; // Firma digital del wedding planner / novios
  technicalConcept: string; // Concepto técnico y alcance solicitado para esta boda específica
  deliverables?: string; // Entregables, horarios de montaje/desmontaje y cláusulas técnicas
  cancellationPolicy?: string; // Políticas de cancelación / fuerza mayor
  isBooked: boolean;
  notes?: string;
  rating?: number;
  payments?: VendorPaymentReceipt[]; // Historial de anticipos y recibos generados
}

export type TaskTimeframe = 
  | '12+_months' 
  | '9-11_months' 
  | '6-8_months' 
  | '3-5_months' 
  | '1-2_months' 
  | 'last_week' 
  | 'wedding_day' 
  | 'post_wedding';

export type TaskPriority = 'high' | 'medium' | 'low';

export interface ChecklistTask {
  id: string;
  title: string;
  description?: string;
  timeframe: TaskTimeframe;
  category: string;
  priority: TaskPriority;
  isCompleted: boolean;
  dueDate?: string;
  assignedTo: 'Novia' | 'Novio' | 'Ambos' | 'Wedding Planner' | 'Familia';
}

export type CurrencyCode = 'COP' | 'USD' | 'EUR';

export interface WeddingDetails {
  coupleName1: string;
  coupleName2: string;
  weddingDate: string; // YYYY-MM-DD
  weddingTime: string; // HH:MM
  venueName: string;
  venueAddress: string;
  city: string;
  welcomeTitle: string;
  welcomeMessage: string;
  dressCode: string;
  story: string;
  totalBudgetGoal: number;
  currency: CurrencyCode;
  heroImage?: string;
  rsvpDeadline: string;
  // 📁 Gestión Documental & Google Drive Corporativo de Infinity Wedding Planner
  driveFolderUrl?: string;
  corporateDriveEmail?: string;
  corporateDriveName?: string;
  plannerCompanyName?: string;
  plannerRepresentative?: string;
  plannerTaxId?: string;
  plannerPhone?: string;
  plannerEmail?: string;
  plannerAddress?: string;
  coupleContractNumber?: string;
  coupleContractStatus?: ContractStatus;
  coupleContractSignedDate?: string;
  coupleContractSignature?: string;
  coupleContractScope?: string;
  coupleContractTotalFee?: number;
}

export interface WeddingFullData {
  details: WeddingDetails;
  guests: Guest[];
  tables: TableItem[];
  plans?: LayoutPlan[];
  activePlanId?: string;
  budget: BudgetItem[];
  timeline: TimelineEvent[];
  vendors: Vendor[];
  masterVendors?: MasterVendor[]; // Catálogo Maestro Global de Proveedores
  tasks: ChecklistTask[];
}

export type WeddingProjectStatus = 'planning' | 'in_progress' | 'completed' | 'archived';

export interface WeddingProject {
  id: string;
  name: string;
  coupleName1: string;
  coupleName2: string;
  weddingDate: string;
  weddingTime?: string;
  venueName: string;
  city: string;
  style: string;
  totalBudgetGoal: number;
  currency: CurrencyCode;
  guestCount?: number;
  status: WeddingProjectStatus;
  coverImage?: string;
  createdAt: string;
  updatedAt?: string;
  ownerEmail?: string;
  data: WeddingFullData;
}
