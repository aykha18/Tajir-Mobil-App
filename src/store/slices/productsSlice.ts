import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, SearchFilters, PaginatedResponse } from '../../types';

interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  searchFilters: SearchFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  categories: any[];
  lowStockProducts: Product[];
}

const initialState: ProductsState = {
  products: [],
  filteredProducts: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  searchFilters: {},
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  },
  categories: [],
  lowStockProducts: [],
};

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (filters: SearchFilters = {}, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });

      const response = await fetch(`/api/products?${queryParams}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data: PaginatedResponse<Product> = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch products');
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId: number, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/products/${productId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch product');
      }

      const data: Product = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch product');
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData: Partial<Product>, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error('Failed to create product');
      }

      const data: Product = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create product');
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data }: { id: number; data: Partial<Product> }, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to update product');
      }

      const updatedProduct: Product = await response.json();
      return updatedProduct;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update product');
    }
  }
);

export const updateStock = createAsyncThunk(
  'products/updateStock',
  async ({ productId, quantity, operation }: { productId: number; quantity: number; operation: 'add' | 'remove' | 'set' }, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/products/${productId}/stock`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity, operation }),
      });

      if (!response.ok) {
        throw new Error('Failed to update stock');
      }

      const data = await response.json();
      return { productId, ...data };
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update stock');
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setSearchFilters: (state, action: PayloadAction<SearchFilters>) => {
      state.searchFilters = action.payload;
    },
    clearSearchFilters: (state) => {
      state.searchFilters = {};
    },
    filterProducts: (state) => {
      let filtered = [...state.products];

      // Apply search filter
      if (state.searchFilters.search) {
        const searchTerm = state.searchFilters.search.toLowerCase();
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.description?.toLowerCase().includes(searchTerm) ||
          product.sku?.toLowerCase().includes(searchTerm) ||
          product.barcode?.includes(searchTerm)
        );
      }

      // Apply category filter
      if (state.searchFilters.category_id) {
        filtered = filtered.filter(product => product.category_id === state.searchFilters.category_id);
      }

      // Apply stock filter
      if (state.searchFilters.in_stock !== undefined) {
        filtered = filtered.filter(product => 
          state.searchFilters.in_stock ? product.stock_quantity > 0 : product.stock_quantity === 0
        );
      }

      // Apply price filters
      if (state.searchFilters.min_price !== undefined) {
        filtered = filtered.filter(product => product.price >= state.searchFilters.min_price!);
      }
      if (state.searchFilters.max_price !== undefined) {
        filtered = filtered.filter(product => product.price <= state.searchFilters.max_price!);
      }

      // Apply sorting
      if (state.searchFilters.sort_by) {
        filtered.sort((a, b) => {
          const aValue = a[state.searchFilters.sort_by as keyof Product];
          const bValue = b[state.searchFilters.sort_by as keyof Product];
          
          if (typeof aValue === 'string' && typeof bValue === 'string') {
            return state.searchFilters.sort_order === 'desc' 
              ? bValue.localeCompare(aValue)
              : aValue.localeCompare(bValue);
          }
          
          if (typeof aValue === 'number' && typeof bValue === 'number') {
            return state.searchFilters.sort_order === 'desc' 
              ? bValue - aValue
              : aValue - bValue;
          }
          
          return 0;
        });
      }

      state.filteredProducts = filtered;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.data;
        state.filteredProducts = action.payload.data;
        state.pagination = {
          page: action.payload.pagination.page,
          limit: action.payload.pagination.limit,
          total: action.payload.pagination.total,
          totalPages: action.payload.pagination.total_pages,
        };
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Product
      .addCase(createProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products.push(action.payload);
        state.filteredProducts.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Product
      .addCase(updateProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.products.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
          state.filteredProducts[index] = action.payload;
        }
        if (state.selectedProduct?.id === action.payload.id) {
          state.selectedProduct = action.payload;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Stock
      .addCase(updateStock.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateStock.fulfilled, (state, action) => {
        state.isLoading = false;
        const { productId, stock_quantity } = action.payload;
        const product = state.products.find(p => p.id === productId);
        if (product) {
          product.stock_quantity = stock_quantity;
        }
        const filteredProduct = state.filteredProducts.find(p => p.id === productId);
        if (filteredProduct) {
          filteredProduct.stock_quantity = stock_quantity;
        }
        if (state.selectedProduct?.id === productId) {
          state.selectedProduct.stock_quantity = stock_quantity;
        }
      })
      .addCase(updateStock.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setSelectedProduct,
  setSearchFilters,
  clearSearchFilters,
  filterProducts,
  clearError,
} = productsSlice.actions;

export default productsSlice.reducer;
