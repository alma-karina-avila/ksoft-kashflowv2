import type { ExpenseCategory, PaymentCategory } from './categories';

export interface Expense {
  idExpense?: number;
  paymentCategory?: PaymentCategory;
  expenseCategory?: ExpenseCategory;
  registryDate: string;
  description: string;
  total: number;
  msi: number;
  paidUp: boolean;
}

export interface ExpenseFormData {
  idPaymentCategory: number | '';
  idExpenseCategory: number | '';
  registryDate: string;
  description: string;
  total: number | '';
  msi: number | '';
  paidUp: boolean;
}


