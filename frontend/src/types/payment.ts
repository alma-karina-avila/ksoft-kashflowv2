export interface PaymentCategory {
  idPaymentCategory: number;
  name: string;
}

export interface Payment {
  idPayment?: number;
  idPaymentCategory: number;
  paymentCategory?: PaymentCategory;
  startDate: string;
  endDate: string;
  paymentDate: string;
  paidUp: boolean;
}

export interface PaymentDTO {
  idPayment?: number;
  idPaymentCategory: number;
  startDate: string;
  endDate: string;
  paymentDate: string;
  paidUp: boolean;
}


