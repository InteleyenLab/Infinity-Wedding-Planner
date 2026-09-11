import { WeddingProject, WeddingFullData } from '../types';
import { 
  initialWeddingDetails, 
  initialGuests, 
  initialTables, 
  initialBudgetItems, 
  initialTimelineEvents, 
  initialVendors, 
  initialMasterVendors, 
  initialChecklistTasks, 
  initialPlans 
} from './initialData';

export const initialWeddingData: WeddingFullData = {
  details: initialWeddingDetails,
  guests: initialGuests,
  tables: initialTables,
  plans: initialPlans,
  activePlanId: initialPlans[0]?.id || 'plan-reception-1',
  budget: initialBudgetItems,
  timeline: initialTimelineEvents,
  vendors: initialVendors,
  masterVendors: initialMasterVendors,
  tasks: initialChecklistTasks
};

export const sampleProjects: WeddingProject[] = [
  {
    id: 'proj-valentina-alejandro',
    name: 'Boda Valentina & Alejandro',
    coupleName1: 'Valentina',
    coupleName2: 'Alejandro',
    weddingDate: '2026-11-14',
    weddingTime: '17:30',
    venueName: 'Hotel Las Américas Resort & Casa de Playa',
    city: 'Cartagena de Indias',
    style: 'Boda Destino & Sunset Beach Party',
    totalBudgetGoal: 85000000,
    currency: 'COP',
    guestCount: 65,
    status: 'in_progress',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-01-10',
    ownerEmail: 'gerencia@infinityweddingcartagena.com',
    data: initialWeddingData
  },
  {
    id: 'proj-camila-santiago',
    name: 'Boda Camila & Santiago',
    coupleName1: 'Camila',
    coupleName2: 'Santiago',
    weddingDate: '2027-03-20',
    weddingTime: '18:00',
    venueName: 'Sofitel Legend Santa Clara (Claustro & Capilla)',
    city: 'Cartagena de Indias (Centro Histórico)',
    style: 'Colonial Luxury & Grand Gala Histórica',
    totalBudgetGoal: 130000000,
    currency: 'COP',
    guestCount: 140,
    status: 'planning',
    coverImage: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-02-01',
    ownerEmail: 'gerencia@infinityweddingcartagena.com',
    data: {
      ...initialWeddingData,
      details: {
        ...initialWeddingDetails,
        coupleName1: 'Camila',
        coupleName2: 'Santiago',
        weddingDate: '2027-03-20',
        weddingTime: '18:00',
        venueName: 'Sofitel Legend Santa Clara (Claustro San Jerónimo)',
        venueAddress: 'Calle del Torno # 39-29, Barrio San Diego',
        city: 'Cartagena de Indias, Colombia',
        welcomeTitle: 'Nuestra Gran Noche en el Claustro Santa Clara',
        welcomeMessage: 'Los muros históricos del siglo XVII serán testigos de nuestro amor eterno. Acompáñanos a brindar bajo el cielo caribeño.',
        dressCode: 'Black Tie & Guayabera de Gala',
        totalBudgetGoal: 130000000,
        currency: 'COP',
        rsvpDeadline: '2027-02-15'
      }
    }
  },
  {
    id: 'proj-isabella-mateo',
    name: 'Boda Isabella & Mateo',
    coupleName1: 'Isabella',
    coupleName2: 'Mateo',
    weddingDate: '2026-12-18',
    weddingTime: '16:45',
    venueName: 'Casa 1537 & Murallas de San Pedro Claver',
    city: 'Cartagena de Indias',
    style: 'Tropical Chic & Arquitectura Colonial',
    totalBudgetGoal: 38000,
    currency: 'USD',
    guestCount: 95,
    status: 'planning',
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-02-15',
    ownerEmail: 'gerencia@infinityweddingcartagena.com',
    data: {
      ...initialWeddingData,
      details: {
        ...initialWeddingDetails,
        coupleName1: 'Isabella',
        coupleName2: 'Mateo',
        weddingDate: '2026-12-18',
        weddingTime: '16:45',
        venueName: 'Casa 1537 & Murallas Coloniales',
        venueAddress: 'Calle del Colegio # 34-60',
        city: 'Cartagena de Indias, Colombia',
        welcomeTitle: 'Celebration of Love in Cartagena',
        welcomeMessage: 'Welcome to our destination wedding weekend in the magical walled city.',
        dressCode: 'Tropical Elegance & Linen Suits',
        totalBudgetGoal: 38000,
        currency: 'USD',
        rsvpDeadline: '2026-11-01'
      }
    }
  }
];
