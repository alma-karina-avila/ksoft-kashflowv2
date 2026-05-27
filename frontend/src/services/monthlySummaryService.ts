import api from '../api/api';
import type { MonthlySummaryResponse } from '../types/monthlySummary';

export const monthlySummaryService = {
  getMonthlySummary: async (month: string): Promise<MonthlySummaryResponse> => {
    const response = await api.get<MonthlySummaryResponse>('/monthly-summary', {
      params: { month },
    });
    return response.data;
  },
};
