// Core Types for Tajir Mobile App

export interface User {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: UserRole;
  permissions: Permission[];
  created_at: string;
  updated_at: string;
}

export type UserRole = 'admin' | 'manager' | 'cashier' | 'employee';

export interface Permission {
  id: number;
  name: string;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  cost_price: number;
  category_id: number;
  category_name?: string;
  sku?: string;
  barcode?: string;
  stock_quantity: number;
  min_stock_level: number;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  parent_id?: number;
  is_active: boolean;
}

export interface Customer {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  loyalty_points: number;
  loyalty_tier: LoyaltyTier;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type LoyaltyTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

export interface Bill {
  id: number;
  customer_id?: number;
  customer?: Customer;
  employee_id: number;
  employee?: User;
  items: BillItem[];
  subtotal: number;
  vat_amount: number;
  total_amount: number;
  payment_status: PaymentStatus;
  payment_method?: PaymentMethod;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface BillItem {
  id: number;
  bill_id: number;
  product_id: number;
  product: Product;
  quantity: number;
  unit_price: number;
  total_price: number;
  discount_amount: number;
}

export type PaymentStatus = 'pending' | 'completed' | 'cancelled' | 'refunded';
export type PaymentMethod = 'cash' | 'card' | 'digital_wallet' | 'bank_transfer';

export interface Payment {
  id: number;
  bill_id: number;
  amount: number;
  method: PaymentMethod;
  reference?: string;
  status: PaymentStatus;
  created_at: string;
}

export interface Employee {
  id: number;
  user_id: number;
  user: User;
  position: string;
  salary?: number;
  hire_date: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Expense {
  id: number;
  category_id: number;
  category_name?: string;
  amount: number;
  description: string;
  receipt_url?: string;
  date: string;
  employee_id: number;
  employee?: User;
  created_at: string;
  updated_at: string;
}

export interface ExpenseCategory {
  id: number;
  name: string;
  description?: string;
  is_active: boolean;
}

export interface StockMovement {
  id: number;
  product_id: number;
  product?: Product;
  quantity: number;
  operation: 'add' | 'remove' | 'set';
  reason: string;
  notes?: string;
  employee_id: number;
  employee?: User;
  created_at: string;
}

export interface LoyaltyTransaction {
  id: number;
  customer_id: number;
  customer?: Customer;
  points: number;
  type: 'earn' | 'redeem';
  bill_id?: number;
  bill?: Bill;
  description: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AppState {
  isOnline: boolean;
  syncStatus: 'idle' | 'syncing' | 'error';
  lastSync: string | null;
  pendingOperations: number;
}

export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
    info: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
  typography: {
    h1: {
      fontSize: number;
      fontWeight: string;
    };
    h2: {
      fontSize: number;
      fontWeight: string;
    };
    h3: {
      fontSize: number;
      fontWeight: string;
    };
    body: {
      fontSize: number;
      fontWeight: string;
    };
    caption: {
      fontSize: number;
      fontWeight: string;
    };
  };
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

export interface SyncOperation {
  id: string;
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  payload?: any;
  headers?: Record<string, string>;
  priority: number;
  retryCount: number;
  createdAt: string;
  processedAt?: string;
}

export interface OfflineData {
  products: Product[];
  customers: Customer[];
  categories: Category[];
  employees: Employee[];
  lastSync: string;
}

export interface SearchFilters {
  search?: string;
  category_id?: number;
  in_stock?: boolean;
  min_price?: number;
  max_price?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface SalesFilters {
  start_date?: string;
  end_date?: string;
  employee_id?: number;
  customer_id?: number;
  payment_method?: PaymentMethod;
  payment_status?: PaymentStatus;
}

export interface DashboardStats {
  today_sales: number;
  today_transactions: number;
  total_products: number;
  low_stock_products: number;
  total_customers: number;
  monthly_revenue: number;
  top_products: Product[];
  recent_transactions: Bill[];
}
