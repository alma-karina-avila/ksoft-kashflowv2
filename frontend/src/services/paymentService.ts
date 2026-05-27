import axios from 'axios';
import type { Payment, PaymentDTO } from '../types/payment';

const API_URL = 'http://localhost:8080/api/payments';

// Convert Payment to PaymentDTO for API requests
const toDTO = (payment: Payment): PaymentDTO => ({
  idPayment: payment.idPayment,
  idPaymentCategory: payment.idPaymentCategory,
  startDate: payment.startDate,
  endDate: payment.endDate,
  paymentDate: payment.paymentDate,
  paidUp: payment.paidUp
});

export const paymentService = {
  getAll: async (): Promise<Payment[]> => {
    const response = await axios.get<Payment[]>(API_URL);
    return response.data;
  },

  getById: async (id: number): Promise<Payment> => {
    const response = await axios.get<Payment>(`${API_URL}/${id}`);
    return response.data;
  },

  create: async (payment: Payment): Promise<Payment> => {
    const dto = toDTO(payment);
    const response = await axios.post<Payment>(API_URL, dto);
    return response.data;
  },

  update: async (id: number, payment: Payment): Promise<Payment> => {
    const dto = toDTO(payment);
    const response = await axios.put<Payment>(`${API_URL}/${id}`, dto);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  }
};


