import { useCallback, useEffect, useState } from 'react';
import type { TFunction } from 'i18next';
import type {
  MonthlyExpenseCategorySummary,
  MonthlyIncomeSummary,
  MonthlyPaymentSummary,
} from '../../types/monthlySummary';
import { monthlySummaryService } from '../../services/monthlySummaryService';

const getCurrentMonthValue = () => new Date().toISOString().slice(0, 7);

export const useMonthlySummary = (t: TFunction) => {
  const [month, setMonth] = useState(getCurrentMonthValue());
  const [incomes, setIncomes] = useState<MonthlyIncomeSummary[]>([]);
  const [payments, setPayments] = useState<MonthlyPaymentSummary[]>([]);
  const [expensesByCategory, setExpensesByCategory] = useState<MonthlyExpenseCategorySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSummary = useCallback(async () => {
    try {
      setLoading(true);
      const data = await monthlySummaryService.getMonthlySummary(month);
      setIncomes(data.incomes || []);
      setPayments(data.payments || []);
      setExpensesByCategory(data.expensesByCategory || []);
      setError('');
    } catch (err) {
      console.error('Error loading monthly summary:', err);
      setError(t('messages.errorLoad'));
    } finally {
      setLoading(false);
    }
  }, [month, t]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  const handleMonthChange = useCallback((value: string) => {
    setMonth(value);
  }, []);

  return {
    month,
    incomes,
    payments,
    expensesByCategory,
    loading,
    error,
    onMonthChange: handleMonthChange,
  };
};
