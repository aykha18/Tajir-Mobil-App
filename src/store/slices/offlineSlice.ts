import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SyncOperation, OfflineData } from '../../types';

interface OfflineState {
  syncQueue: SyncOperation[];
  offlineData: OfflineData | null;
  isSyncing: boolean;
  lastSyncAttempt: string | null;
  syncErrors: string[];
}

const initialState: OfflineState = {
  syncQueue: [],
  offlineData: null,
  isSyncing: false,
  lastSyncAttempt: null,
  syncErrors: [],
};

const offlineSlice = createSlice({
  name: 'offline',
  initialState,
  reducers: {
    addToSyncQueue: (state, action: PayloadAction<SyncOperation>) => {
      state.syncQueue.push(action.payload);
    },
    removeFromSyncQueue: (state, action: PayloadAction<string>) => {
      state.syncQueue = state.syncQueue.filter(op => op.id !== action.payload);
    },
    setOfflineData: (state, action: PayloadAction<OfflineData>) => {
      state.offlineData = action.payload;
    },
    setIsSyncing: (state, action: PayloadAction<boolean>) => {
      state.isSyncing = action.payload;
    },
    setLastSyncAttempt: (state, action: PayloadAction<string>) => {
      state.lastSyncAttempt = action.payload;
    },
    addSyncError: (state, action: PayloadAction<string>) => {
      state.syncErrors.push(action.payload);
    },
    clearSyncErrors: (state) => {
      state.syncErrors = [];
    },
  },
});

export const {
  addToSyncQueue,
  removeFromSyncQueue,
  setOfflineData,
  setIsSyncing,
  setLastSyncAttempt,
  addSyncError,
  clearSyncErrors,
} = offlineSlice.actions;

export default offlineSlice.reducer;
