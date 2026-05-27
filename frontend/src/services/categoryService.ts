import api from '../api/api';
import type { ExpenseCategory, PaymentCategory, IncomeCategory } from '../types/categories';

// Expense Categories
export const expenseCategoryService = {
  getAll: async (): Promise<ExpenseCategory[]> => {
    const response = await api.get('/expense-categories');
    return response.data;
  },

  getById: async (id: number): Promise<ExpenseCategory> => {
    const response = await api.get(`/expense-categories/${id}`);
    return response.data;
  },

  create: async (category: ExpenseCategory): Promise<ExpenseCategory> => {
    const response = await api.post('/expense-categories', category);
    return response.data;
  },

  update: async (id: number, category: ExpenseCategory): Promise<ExpenseCategory> => {
    const response = await api.put(`/expense-categories/${id}`, category);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/expense-categories/${id}`);
  }
};

// Payment Categories
export const paymentCategoryService = {
  getAll: async (): Promise<PaymentCategory[]> => {
    const response = await api.get('/payment-categories');
    return response.data;
  },

  getById: async (id: number): Promise<PaymentCategory> => {
    const response = await api.get(`/payment-categories/${id}`);
    return response.data;
  },

  create: async (category: PaymentCategory): Promise<PaymentCategory> => {
    const response = await api.post('/payment-categories', category);
    return response.data;
  },

  update: async (id: number, category: PaymentCategory): Promise<PaymentCategory> => {
    const response = await api.put(`/payment-categories/${id}`, category);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/payment-categories/${id}`);
  }
};

// Income Categories
export const incomeCategoryService = {
  getAll: async (): Promise<IncomeCategory[]> => {
    const response = await api.get('/income-categories');
    return response.data;
  },

  getById: async (id: number): Promise<IncomeCategory> => {
    const response = await api.get(`/income-categories/${id}`);
    return response.data;
  },

  create: async (category: IncomeCategory): Promise<IncomeCategory> => {
    const response = await api.post('/income-categories', category);
    return response.data;
  },

  update: async (id: number, category: IncomeCategory): Promise<IncomeCategory> => {
    const response = await api.put(`/income-categories/${id}`, category);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/income-categories/${id}`);
  }
};


