import { 
  WeddingFullData,
  LayoutPlan,
  WeddingProject
} from '../types';
import { 
  initialWeddingDetails, 
  initialGuests, 
  initialTables, 
  initialPlans, 
  initialBudgetItems, 
  initialTimelineEvents, 
  initialVendors, 
  initialMasterVendors,
  initialChecklistTasks 
} from '../data/initialData';
import { sampleProjects } from '../data/initialProjects';

const STORAGE_KEY = 'infinity_wedding_planner_data_v2';
const PROJECTS_STORAGE_KEY = 'infinity_wedding_projects_v2';
const ACTIVE_PROJECT_ID_KEY = 'infinity_active_project_id_v2';

export function normalizeWeddingData(rawData?: Partial<WeddingFullData> | null): WeddingFullData {
  if (!rawData) {
    return {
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
  }

  const plans: LayoutPlan[] = Array.isArray(rawData.plans) && rawData.plans.length > 0
    ? rawData.plans
    : initialPlans;

  return {
    details: {
      ...initialWeddingDetails,
      ...(rawData.details || {})
    },
    guests: Array.isArray(rawData.guests) ? rawData.guests : initialGuests,
    tables: Array.isArray(rawData.tables) ? rawData.tables : initialTables,
    plans,
    activePlanId: rawData.activePlanId || plans[0]?.id || 'plan-reception-1',
    budget: Array.isArray(rawData.budget) ? rawData.budget : initialBudgetItems,
    timeline: Array.isArray(rawData.timeline) ? rawData.timeline : initialTimelineEvents,
    vendors: Array.isArray(rawData.vendors) ? rawData.vendors : initialVendors,
    masterVendors: Array.isArray(rawData.masterVendors) && rawData.masterVendors.length > 0 
      ? rawData.masterVendors 
      : initialMasterVendors,
    tasks: Array.isArray(rawData.tasks) ? rawData.tasks : initialChecklistTasks
  };
}

export function getStoredProjects(): WeddingProject[] {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) {
      saveStoredProjects(sampleProjects);
      return sampleProjects;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((p, idx) => {
        const normData = normalizeWeddingData(p?.data);
        const c1 = p?.coupleName1 || normData.details?.coupleName1 || 'Novia';
        const c2 = p?.coupleName2 || normData.details?.coupleName2 || 'Novio';
        return {
          id: p?.id || `proj-${idx}-${Date.now()}`,
          name: p?.name || `Boda ${c1} & ${c2}`,
          coupleName1: c1,
          coupleName2: c2,
          weddingDate: p?.weddingDate || normData.details?.weddingDate || '2026-11-14',
          weddingTime: p?.weddingTime || normData.details?.weddingTime || '17:30',
          venueName: p?.venueName || normData.details?.venueName || 'Cartagena de Indias',
          city: p?.city || normData.details?.city || 'Cartagena de Indias',
          style: p?.style || 'Boda Destino & Sunset Celebration',
          totalBudgetGoal: Number(p?.totalBudgetGoal || normData.details?.totalBudgetGoal || 85000000),
          currency: p?.currency || normData.details?.currency || 'COP',
          guestCount: Number(p?.guestCount || normData.guests?.length || 0),
          status: p?.status || 'planning',
          coverImage: p?.coverImage || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
          createdAt: p?.createdAt || new Date().toISOString(),
          ownerEmail: p?.ownerEmail || 'gerencia@infinityweddingcartagena.com',
          data: normData
        };
      });
    }
    saveStoredProjects(sampleProjects);
    return sampleProjects;
  } catch (err) {
    console.error('Error loading stored projects:', err);
    return sampleProjects;
  }
}

export function saveStoredProjects(projects: WeddingProject[]): void {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    console.error('Error saving projects to localStorage:', err);
  }
}

export function getActiveProjectId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_PROJECT_ID_KEY);
  } catch {
    return null;
  }
}

export function saveActiveProjectId(id: string | null): void {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_PROJECT_ID_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_PROJECT_ID_KEY);
    }
  } catch (err) {
    console.error('Error saving active project id:', err);
  }
}

export function getStoredWeddingData(): WeddingFullData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return normalizeWeddingData(null);
    }
    const parsed = JSON.parse(raw);
    return normalizeWeddingData(parsed);
  } catch (err) {
    console.error('Error loading stored wedding data:', err);
    return normalizeWeddingData(null);
  }
}

export function saveWeddingData(data: WeddingFullData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving wedding data to localStorage:', err);
  }
}

export function resetToInitialData(): WeddingFullData {
  const initial = normalizeWeddingData(null);
  saveWeddingData(initial);
  return initial;
}

export function exportBackupJSON(data: WeddingFullData): void {
  const payload = {
    app: 'Infinity Wedding Planner Cartagena',
    version: '2.0',
    exportedAt: new Date().toISOString(),
    ...data
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `infinity-wedding-backup-cartagena-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
