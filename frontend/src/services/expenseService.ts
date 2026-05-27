import api from '../api/api';
import type { Expense } from '../types/expense';

// DTO para enviar al backend
interface ExpenseDTO {
  idPaymentCategory: number;
  idExpenseCategory: number;
  registryDate: string;
  description: string;
  total: number;
  msi: number;
  paidUp: boolean;
}

export const expenseService = {
  getAll: async (): Promise<Expense[]> => {
    const response = await api.get('/expenses');
    return response.data;
  },

  getById: async (id: number): Promise<Expense> => {
    const response = await api.get(`/expenses/${id}`);
    return response.data;
  },

  create: async (expense: any): Promise<Expense> => {
    // Convertir a DTO
    const dto: ExpenseDTO = {
      idPaymentCategory: expense.paymentCategory?.idPaymentCategory || 0,
      idExpenseCategory: expense.expenseCategory?.idExpenseCategory || 0,
      registryDate: expense.registryDate || '',
      description: expense.description || '',
      total: expense.total || 0,
      msi: expense.msi || 1,
      paidUp: expense.paidUp || false
    };
    console.log('DTO being sent to backend:', dto);
    console.log('Original expense object:', expense);
    const response = await api.post('/expenses', dto);
    return response.data;
  },

  update: async (id: number, expense: any): Promise<Expense> => {
    // Convertir a DTO
    const dto: ExpenseDTO = {
      idPaymentCategory: expense.paymentCategory?.idPaymentCategory || 0,
      idExpenseCategory: expense.expenseCategory?.idExpenseCategory || 0,
      registryDate: expense.registryDate || '',
      description: expense.description || '',
      total: expense.total || 0,
      msi: expense.msi || 1,
      paidUp: expense.paidUp || false
    };
    const response = await api.put(`/expenses/${id}`, dto);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/expenses/${id}`);
  }
};


