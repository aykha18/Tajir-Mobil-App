import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StockMovement } from '../../types';

interface InventoryState {
  stockMovements: StockMovement[];
  isLoading: boolean;
  error: string | null;
}

const initialState: InventoryState = {
  stockMovements: [],
  isLoading: false,
  error: null,
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    addStockMovement: (state, action: PayloadAction<StockMovement>) => {
      state.stockMovements.unshift(action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { addStockMovement, clearError } = inventorySlice.actions;
export default inventorySlice.reducer;
