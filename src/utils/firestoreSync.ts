import { doc, setDoc, onSnapshot, disableNetwork } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { WeddingFullData } from '../types';

const WEDDING_DOC_ID = 'infinity_cartagena_wedding_main';

let lastSavedPayloadHash = '';
let saveTimeout: ReturnType<typeof setTimeout> | null = null;
let isQuotaExceeded = typeof window !== 'undefined' && (
  localStorage.getItem('firestore_quota_exceeded') === 'true' || 
  sessionStorage.getItem('firestore_quota_exceeded') === 'true'
);

if (isQuotaExceeded) {
  try {
    disableNetwork(db).catch(() => {});
  } catch {}
}

// Simple fast hashing for comparison
function computeHash(data: WeddingFullData): string {
  try {
    return JSON.stringify({
      details: data.details,
      guests: data.guests,
      tables: data.tables,
      plans: data.plans,
      activePlanId: data.activePlanId,
      budget: data.budget,
      timeline: data.timeline,
      vendors: data.vendors,
      masterVendors: data.masterVendors,
      tasks: data.tasks
    });
  } catch {
    return '';
  }
}

function handleQuotaExceeded() {
  if (!isQuotaExceeded) {
    isQuotaExceeded = true;
    try {
      localStorage.setItem('firestore_quota_exceeded', 'true');
      sessionStorage.setItem('firestore_quota_exceeded', 'true');
      disableNetwork(db).catch(() => {});
    } catch {}
    console.info('Firestore: Cuota diaria gratuita agotada. Operando en modo offline de alto rendimiento (localStorage).');
  }
}

export async function saveWeddingDataToFirestore(data: WeddingFullData, immediate = false): Promise<void> {
  if (isQuotaExceeded) {
    return;
  }

  const currentHash = computeHash(data);
  if (!currentHash || currentHash === lastSavedPayloadHash) {
    return;
  }

  const performSave = async () => {
    if (isQuotaExceeded) return;
    try {
      lastSavedPayloadHash = currentHash;
      const docRef = doc(db, 'weddings', WEDDING_DOC_ID);
      await setDoc(docRef, {
        ...data,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (error: any) {
      if (
        error?.code === 'resource-exhausted' || 
        error?.message?.includes('Quota limit exceeded') ||
        error?.message?.includes('resource-exhausted')
      ) {
        handleQuotaExceeded();
      } else {
        console.warn('Sincronización Firestore en pausa (datos seguros en localStorage):', error);
      }
    }
  };

  if (immediate) {
    if (saveTimeout) clearTimeout(saveTimeout);
    await performSave();
    return;
  }

  // Debounce saves by 2000ms to avoid unnecessary cloud writes
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    performSave();
  }, 2000);
}

export function subscribeToWeddingDataFromFirestore(
  onDataReceived: (data: WeddingFullData) => void,
  onError?: (err: any) => void
): () => void {
  if (isQuotaExceeded) {
    return () => {};
  }

  try {
    const docRef = doc(db, 'weddings', WEDDING_DOC_ID);
    const unsubscribe = onSnapshot(
      docRef,
      { includeMetadataChanges: false },
      (snapshot) => {
        // Prevent feedback loop: If writes are pending from local client, do not re-emit
        if (snapshot.metadata.hasPendingWrites) {
          return;
        }

        if (snapshot.exists()) {
          const cloudData = snapshot.data() as any;
          if (cloudData.details && cloudData.guests) {
            const remoteHash = computeHash(cloudData);
            if (remoteHash && remoteHash !== lastSavedPayloadHash) {
              lastSavedPayloadHash = remoteHash;
              onDataReceived(cloudData as WeddingFullData);
            }
          }
        }
      },
      (error: any) => {
        if (
          error?.code === 'resource-exhausted' || 
          error?.message?.includes('Quota limit exceeded') ||
          error?.message?.includes('resource-exhausted')
        ) {
          handleQuotaExceeded();
        }
        if (onError) onError(error);
      }
    );

    return unsubscribe;
  } catch (error) {
    console.warn('Firestore snapshot listener skipped:', error);
    return () => {};
  }
}
