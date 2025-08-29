import { API_CONFIG, STORAGE_KEYS } from '../constants/config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ApiResponse, PaginatedResponse } from '../types';

class ApiService {
  private baseURL: string;
  private timeout: number;

  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  private async getAuthHeaders(): Promise<Record<string, string>> {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const headers = await this.getAuthHeaders();

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        ...options,
        headers: {
          ...headers,
          ...options.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('API Request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Authentication endpoints
  async login(credentials: { email: string; password: string }) {
    return this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async refreshToken(refreshToken: string) {
    return this.makeRequest('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  }

  async logout() {
    return this.makeRequest('/auth/logout', {
      method: 'POST',
    });
  }

  // Products endpoints
  async getProducts(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.makeRequest<PaginatedResponse<any>>(`/products${queryString}`);
  }

  async getProduct(id: number) {
    return this.makeRequest(`/products/${id}`);
  }

  async createProduct(productData: any) {
    return this.makeRequest('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(id: number, productData: any) {
    return this.makeRequest(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(id: number) {
    return this.makeRequest(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Product Types endpoints
  async getProductTypes() {
    return this.makeRequest('/product-types');
  }

  async createProductType(typeData: any) {
    return this.makeRequest('/product-types', {
      method: 'POST',
      body: JSON.stringify(typeData),
    });
  }

  // Customers endpoints
  async getCustomers(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.makeRequest<PaginatedResponse<any>>(`/customers${queryString}`);
  }

  async getCustomer(id: number) {
    return this.makeRequest(`/customers/${id}`);
  }

  async createCustomer(customerData: any) {
    return this.makeRequest('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData),
    });
  }

  async updateCustomer(id: number, customerData: any) {
    return this.makeRequest(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customerData),
    });
  }

  async deleteCustomer(id: number) {
    return this.makeRequest(`/customers/${id}`, {
      method: 'DELETE',
    });
  }

  // Bills endpoints
  async getBills(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.makeRequest<PaginatedResponse<any>>(`/bills${queryString}`);
  }

  async getBill(id: number) {
    return this.makeRequest(`/bills/${id}`);
  }

  async createBill(billData: any) {
    return this.makeRequest('/bills', {
      method: 'POST',
      body: JSON.stringify(billData),
    });
  }

  async updateBill(id: number, billData: any) {
    return this.makeRequest(`/bills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(billData),
    });
  }

  async deleteBill(id: number) {
    return this.makeRequest(`/bills/${id}`, {
      method: 'DELETE',
    });
  }

  async processPayment(billId: number, paymentData: any) {
    return this.makeRequest(`/bills/${billId}/payment`, {
      method: 'PUT',
      body: JSON.stringify(paymentData),
    });
  }

  // Dashboard endpoints
  async getDashboardStats() {
    return this.makeRequest('/dashboard');
  }

  async getRecentTransactions() {
    return this.makeRequest('/bills?limit=10');
  }

  // Employees endpoints
  async getEmployees() {
    return this.makeRequest('/employees');
  }

  async getEmployee(id: number) {
    return this.makeRequest(`/employees/${id}`);
  }

  async createEmployee(employeeData: any) {
    return this.makeRequest('/employees', {
      method: 'POST',
      body: JSON.stringify(employeeData),
    });
  }

  async updateEmployee(id: number, employeeData: any) {
    return this.makeRequest(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employeeData),
    });
  }

  async deleteEmployee(id: number) {
    return this.makeRequest(`/employees/${id}`, {
      method: 'DELETE',
    });
  }

  // Shop Settings endpoints
  async getShopSettings() {
    return this.makeRequest('/shop-settings');
  }

  async updateShopSettings(settingsData: any) {
    return this.makeRequest('/shop-settings', {
      method: 'PUT',
      body: JSON.stringify(settingsData),
    });
  }

  // VAT Rates endpoints
  async getVatRates() {
    return this.makeRequest('/vat-rates');
  }

  async createVatRate(vatData: any) {
    return this.makeRequest('/vat-rates', {
      method: 'POST',
      body: JSON.stringify(vatData),
    });
  }

  async deleteVatRate(id: number) {
    return this.makeRequest(`/vat-rates/${id}`, {
      method: 'DELETE',
    });
  }

  // Reports endpoints
  async getInvoiceReport(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.makeRequest(`/reports/invoices${queryString}`);
  }

  async getEmployeeReport(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.makeRequest(`/reports/employees${queryString}`);
  }

  async getProductReport(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return this.makeRequest(`/reports/products${queryString}`);
  }

  // Utility endpoints
  async getNextBillNumber() {
    return this.makeRequest('/next-bill-number');
  }

  async getAreas() {
    return this.makeRequest('/areas');
  }

  async getCities() {
    return this.makeRequest('/cities');
  }
}

export const apiService = new ApiService();
export default apiService;
