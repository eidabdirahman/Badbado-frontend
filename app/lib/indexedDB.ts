// IndexedDB utilities for offline data storage

const DB_NAME = 'BadbadoAidDB';
const DB_VERSION = 1;
const OFFLINE_DATA_STORE = 'offlineData';

export interface OfflineData {
  id: string;
  type: 'beneficiary' | 'distribution' | 'assessment';
  data: any;
  timestamp: number;
  synced: boolean;
}

// Initialize IndexedDB
export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Create offline data store
      if (!db.objectStoreNames.contains(OFFLINE_DATA_STORE)) {
        const store = db.createObjectStore(OFFLINE_DATA_STORE, { keyPath: 'id' });
        store.createIndex('type', 'type', { unique: false });
        store.createIndex('synced', 'synced', { unique: false });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };
  });
};

// Save data for offline sync
export const saveOfflineData = async (data: OfflineData): Promise<void> => {
  try {
    const db = await initDB();
    const transaction = db.transaction([OFFLINE_DATA_STORE], 'readwrite');
    const store = transaction.objectStore(OFFLINE_DATA_STORE);

    await new Promise<void>((resolve, reject) => {
      const request = store.put(data);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });

    db.close();
  } catch (error) {
    console.error('Failed to save offline data:', error);
    throw error;
  }
};

// Get all offline data
export const getOfflineData = async (): Promise<OfflineData[]> => {
  try {
    const db = await initDB();
    const transaction = db.transaction([OFFLINE_DATA_STORE], 'readonly');
    const store = transaction.objectStore(OFFLINE_DATA_STORE);

    return new Promise<OfflineData[]>((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error('Failed to get offline data:', error);
    return [];
  }
};

// Get unsynced data
export const getUnsyncedData = async (): Promise<OfflineData[]> => {
  try {
    const db = await initDB();
    const transaction = db.transaction([OFFLINE_DATA_STORE], 'readonly');
    const store = transaction.objectStore(OFFLINE_DATA_STORE);
    const index = store.index('synced');

    return new Promise<OfflineData[]>((resolve, reject) => {
      const request = index.getAll(IDBKeyRange.only(false)); // false = not synced
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error('Failed to get unsynced data:', error);
    return [];
  }
};

// Mark data as synced
export const markAsSynced = async (id: string): Promise<void> => {
  try {
    const db = await initDB();
    const transaction = db.transaction([OFFLINE_DATA_STORE], 'readwrite');
    const store = transaction.objectStore(OFFLINE_DATA_STORE);

    // Get the data first
    const data = await new Promise<OfflineData>((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    if (data) {
      data.synced = true;
      await new Promise<void>((resolve, reject) => {
        const request = store.put(data);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }

    db.close();
  } catch (error) {
    console.error('Failed to mark data as synced:', error);
    throw error;
  }
};

// Delete synced data
export const deleteSyncedData = async (): Promise<void> => {
  try {
    const db = await initDB();
    const transaction = db.transaction([OFFLINE_DATA_STORE], 'readwrite');
    const store = transaction.objectStore(OFFLINE_DATA_STORE);
    const index = store.index('synced');

    const syncedData = await new Promise<OfflineData[]>((resolve, reject) => {
      const request = index.getAll(IDBKeyRange.only(true)); // true = synced
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    // Delete each synced item
    for (const item of syncedData) {
      await new Promise<void>((resolve, reject) => {
        const request = store.delete(item.id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }

    db.close();
  } catch (error) {
    console.error('Failed to delete synced data:', error);
    throw error;
  }
};

// Clear all data (for testing)
export const clearAllData = async (): Promise<void> => {
  try {
    const db = await initDB();
    const transaction = db.transaction([OFFLINE_DATA_STORE], 'readwrite');
    const store = transaction.objectStore(OFFLINE_DATA_STORE);

    await new Promise<void>((resolve, reject) => {
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });

    db.close();
  } catch (error) {
    console.error('Failed to clear data:', error);
    throw error;
  }
};