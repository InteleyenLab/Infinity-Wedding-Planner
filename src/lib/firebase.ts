import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  onSnapshot, 
  collection, 
  query, 
  updateDoc 
} from 'firebase/firestore';
import firebaseConfigData from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: firebaseConfigData.apiKey,
  authDomain: firebaseConfigData.authDomain,
  projectId: firebaseConfigData.projectId,
  storageBucket: firebaseConfigData.storageBucket,
  messagingSenderId: firebaseConfigData.messagingSenderId,
  appId: firebaseConfigData.appId,
  measurementId: firebaseConfigData.measurementId
};

// Initialize Firebase App
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore with custom databaseId if configured
export const db = firebaseConfigData.firestoreDatabaseId 
  ? getFirestore(app, firebaseConfigData.firestoreDatabaseId)
  : getFirestore(app);

export type UserRole = 'super_admin' | 'staff' | 'client';

export interface AdminUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  assignedProjectId?: string;
  isCorporate: boolean;
  phone?: string;
  createdAt?: string;
  status?: 'active' | 'inactive';
}

// Predefined accounts seed for initial setup / private system management
export const INITIAL_SYSTEM_USERS: AdminUser[] = [
  {
    uid: 'user-super-admin-carolina',
    email: 'gerencia@infinityweddingcartagena.com',
    displayName: 'Carolina Restrepo (Dirección General)',
    photoURL: null,
    role: 'super_admin',
    isCorporate: true,
    phone: '+57 300 889 9122',
    createdAt: '2026-01-10',
    status: 'active'
  },
  {
    uid: 'user-staff-planner-senior',
    email: 'staff@infinityweddingcartagena.com',
    displayName: 'Valentina Morales (Wedding Planner Senior)',
    photoURL: null,
    role: 'staff',
    isCorporate: true,
    phone: '+57 301 450 7890',
    createdAt: '2026-01-15',
    status: 'active'
  },
  {
    uid: 'user-client-valentina-alejandro',
    email: 'novios@infinityweddingcartagena.com',
    displayName: 'Valentina & Alejandro',
    photoURL: null,
    role: 'client',
    assignedProjectId: 'proj-valentina-alejandro',
    isCorporate: false,
    phone: '+57 315 780 4432',
    createdAt: '2026-02-01',
    status: 'active'
  }
];

const USERS_STORAGE_KEY = 'infinity_system_users_v2';

export function getStoredSystemUsers(): AdminUser[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_SYSTEM_USERS));
      return INITIAL_SYSTEM_USERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SYSTEM_USERS;
  } catch {
    return INITIAL_SYSTEM_USERS;
  }
}

export function saveStoredSystemUsers(users: AdminUser[]): void {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Error saving system users', e);
  }
}

// Helper to determine role from email if not in list
export function getCorporateRole(email?: string | null): UserRole {
  if (!email) return 'client';
  const lower = email.toLowerCase();
  if (lower.includes('gerencia') || lower.includes('admin') || lower.includes('carolina')) {
    return 'super_admin';
  }
  if (lower.includes('staff') || lower.includes('planner') || lower.includes('coord') || lower.includes('infinityweddingcartagena.com')) {
    return 'staff';
  }
  return 'client';
}

// Logout
export async function logoutCorporateUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
  }
}
