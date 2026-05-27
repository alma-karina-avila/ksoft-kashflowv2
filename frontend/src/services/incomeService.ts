import axios from 'axios';
import type { Income, IncomeDTO } from '../types/income';

const API_URL = 'http://localhost:8080/api/incomes';

// Convert Income to IncomeDTO for API requests
const toDTO = (income: Income): IncomeDTO => ({
  idIncome: income.idIncome,
  idIncomeCategory: income.idIncomeCategory,
  registryDate: income.registryDate,
  description: income.description,
  total: income.total,
  paidUp: income.paidUp
});

export const incomeService = {
  getAll: async (): Promise<Income[]> => {
    const response = await axios.get<Income[]>(API_URL);
    return response.data;
  },

  getById: async (id: number): Promise<Income> => {
    const response = await axios.get<Income>(`${API_URL}/${id}`);
    return response.data;
  },

  create: async (income: Income): Promise<Income> => {
    const dto = toDTO(income);
    const response = await axios.post<Income>(API_URL, dto);
    return response.data;
  },

  update: async (id: number, income: Income): Promise<Income> => {
    const dto = toDTO(income);
    const response = await axios.put<Income>(`${API_URL}/${id}`, dto);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  }
};


