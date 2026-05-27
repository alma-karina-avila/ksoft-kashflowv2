export interface IncomeCategory {
  idIncomeCategory: number;
  name: string;
}

export interface Income {
  idIncome?: number;
  idIncomeCategory: number;
  incomeCategory?: IncomeCategory;
  registryDate: string;
  description: string;
  total: number;
  paidUp: boolean;
}

export interface IncomeDTO {
  idIncome?: number;
  idIncomeCategory: number;
  registryDate: string;
  description: string;
  total: number;
  paidUp: boolean;
}


