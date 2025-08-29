import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppState } from '../../types';

const initialState: AppState = {
  isOnline: true,
  syncStatus: 'idle',
  lastSync: null,
  pendingOperations: 0,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    setSyncStatus: (state, action: PayloadAction<'idle' | 'syncing' | 'error'>) => {
      state.syncStatus = action.payload;
    },
    setLastSync: (state, action: PayloadAction<string>) => {
      state.lastSync = action.payload;
    },
    setPendingOperations: (state, action: PayloadAction<number>) => {
      state.pendingOperations = action.payload;
    },
    incrementPendingOperations: (state) => {
      state.pendingOperations += 1;
    },
    decrementPendingOperations: (state) => {
      state.pendingOperations = Math.max(0, state.pendingOperations - 1);
    },
  },
});

export const {
  setOnlineStatus,
  setSyncStatus,
  setLastSync,
  setPendingOperations,
  incrementPendingOperations,
  decrementPendingOperations,
} = appSlice.actions;

export default appSlice.reducer;
