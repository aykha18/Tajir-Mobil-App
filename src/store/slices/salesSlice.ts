import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Bill, BillItem, Product, Customer, PaymentMethod } from '../../types';

interface SalesState {
  currentBill: Bill | null;
  cart: BillItem[];
  selectedCustomer: Customer | null;
  isLoading: boolean;
  error: string | null;
  bills: Bill[];
  recentBills: Bill[];
}

const initialState: SalesState = {
  currentBill: null,
  cart: [],
  selectedCustomer: null,
  isLoading: false,
  error: null,
  bills: [],
  recentBills: [],
};

export const createBill = createAsyncThunk(
  'sales/createBill',
  async (billData: Partial<Bill>, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/bills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(billData),
      });
      if (!response.ok) throw new Error('Failed to create bill');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create bill');
    }
  }
);

export const processPayment = createAsyncThunk(
  'sales/processPayment',
  async ({ billId, payment }: { billId: number; payment: { method: PaymentMethod; amount: number } }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/bills/${billId}/payment`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payment),
      });
      if (!response.ok) throw new Error('Failed to process payment');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to process payment');
    }
  }
);

const salesSlice = createSlice({
  name: 'sales',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
      const { product, quantity } = action.payload;
      const existingItem = state.cart.find(item => item.product_id === product.id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.total_price = existingItem.quantity * existingItem.unit_price;
      } else {
        state.cart.push({
          id: Date.now(), // Temporary ID
          bill_id: 0,
          product_id: product.id,
          product: product,
          quantity: quantity,
          unit_price: product.price,
          total_price: product.price * quantity,
          discount_amount: 0,
        });
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter(item => item.product_id !== action.payload);
    },
    updateCartItemQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const { productId, quantity } = action.payload;
      const item = state.cart.find(item => item.product_id === productId);
      if (item) {
        item.quantity = quantity;
        item.total_price = item.quantity * item.unit_price;
      }
    },
    clearCart: (state) => {
      state.cart = [];
      state.selectedCustomer = null;
    },
    setSelectedCustomer: (state, action: PayloadAction<Customer | null>) => {
      state.selectedCustomer = action.payload;
    },
    setCurrentBill: (state, action: PayloadAction<Bill | null>) => {
      state.currentBill = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBill.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBill.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBill = action.payload;
        state.bills.push(action.payload);
        state.recentBills.unshift(action.payload);
        if (state.recentBills.length > 10) {
          state.recentBills.pop();
        }
      })
      .addCase(createBill.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(processPayment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.currentBill) {
          state.currentBill.payment_status = 'completed';
          state.currentBill.payment_method = action.payload.method;
        }
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
  setSelectedCustomer,
  setCurrentBill,
  clearError,
} = salesSlice.actions;

export default salesSlice.reducer;
