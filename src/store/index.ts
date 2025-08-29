import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authReducer from './slices/authSlice';
import appReducer from './slices/appSlice';
import productsReducer from './slices/productsSlice';
import customersReducer from './slices/customersSlice';
import salesReducer from './slices/salesSlice';
import inventoryReducer from './slices/inventorySlice';
import offlineReducer from './slices/offlineSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'app', 'offline'], // Only persist these reducers
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);
const persistedAppReducer = persistReducer(persistConfig, appReducer);
const persistedOfflineReducer = persistReducer(persistConfig, offlineReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    app: persistedAppReducer,
    products: productsReducer,
    customers: customersReducer,
    sales: salesReducer,
    inventory: inventoryReducer,
    offline: persistedOfflineReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
