export interface MonthlyIncomeSummary {
  incomeDesc: string;
  incomeDate: string;
  incomeTotal: number;
}

export interface MonthlyPaymentSummary {
  paymentDesc: string;
  paymentDate: string;
  paymentTotal: number;
  paymentPaidUp: boolean | null;
}

export interface MonthlyExpenseCategorySummary {
  expenseCategory: string;
  expenseTotal: number;
}

export interface MonthlySummaryResponse {
  incomes: MonthlyIncomeSummary[];
  payments: MonthlyPaymentSummary[];
  expensesByCategory: MonthlyExpenseCategorySummary[];
}
