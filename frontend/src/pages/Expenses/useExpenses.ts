import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { TFunction } from 'i18next';
import { expenseService } from '../../services/expenseService';
import { expenseCategoryService, paymentCategoryService } from '../../services/categoryService';
import type { Expense, ExpenseFormData } from '../../types/expense';
import type { ExpenseCategory, PaymentCategory } from '../../types/categories';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

export const useExpenses = (t: TFunction) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [paymentCategories, setPaymentCategories] = useState<PaymentCategory[]>([]);
  const [expenseCategories, setExpenseCategories] = useState<ExpenseCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [formData, setFormData] = useState<ExpenseFormData>({
    idPaymentCategory: '',
    idExpenseCategory: '',
    registryDate: new Date().toISOString().split('T')[0],
    description: '',
    total: '',
    msi: 1,
    paidUp: false,
  });
  const [status, setStatus] = useState<StatusMessage>(null);

  const loadData = useCallback(async (clearStatus = true) => {
    try {
      setLoading(true);
      const [expensesData, paymentCatsData, expenseCatsData] = await Promise.all([
        expenseService.getAll(),
        paymentCategoryService.getAll(),
        expenseCategoryService.getAll(),
      ]);
      setExpenses(expensesData);
      setPaymentCategories(paymentCatsData);
      setExpenseCategories(expenseCatsData);
      if (clearStatus) {
        setStatus(null);
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: t('messages.errorLoad'),
      });
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleOpenModal = useCallback((expense?: Expense) => {
    setStatus(null);
    if (expense) {
      setEditingExpense(expense);
      setFormData({
        idPaymentCategory: expense.paymentCategory?.idPaymentCategory || '',
        idExpenseCategory: expense.expenseCategory?.idExpenseCategory || '',
        registryDate: expense.registryDate,
        description: expense.description,
        total: expense.total,
        msi: expense.msi,
        paidUp: expense.paidUp,
      });
    } else {
      setEditingExpense(null);
      setFormData({
        idPaymentCategory: '',
        idExpenseCategory: '',
        registryDate: new Date().toISOString().split('T')[0],
        description: '',
        total: '',
        msi: 1,
        paidUp: false,
      });
    }
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setEditingExpense(null);
    setFormData({
      idPaymentCategory: '',
      idExpenseCategory: '',
      registryDate: new Date().toISOString().split('T')[0],
      description: '',
      total: '',
      msi: 1,
      paidUp: false,
    });
  }, []);

  const handleFormChange = useCallback(
    <Field extends keyof ExpenseFormData>(
      field: Field,
      value: ExpenseFormData[Field]
    ) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();

      if (
        !formData.idPaymentCategory ||
        !formData.idExpenseCategory ||
        !formData.description ||
        !formData.total
      ) {
        setStatus({
          type: 'error',
          text: t('forms.required'),
        });
        return;
      }

      try {
        const expenseData = {
          paymentCategory: { idPaymentCategory: Number(formData.idPaymentCategory) },
          expenseCategory: { idExpenseCategory: Number(formData.idExpenseCategory) },
          registryDate: formData.registryDate,
          description: formData.description,
          total: Number(formData.total),
          msi: Number(formData.msi),
          paidUp: formData.paidUp,
        };

        if (editingExpense && editingExpense.idExpense) {
          await expenseService.update(editingExpense.idExpense, expenseData);
          setStatus({
            type: 'success',
            text: t('messages.successUpdate'),
          });
        } else {
          await expenseService.create(expenseData);
          setStatus({
            type: 'success',
            text: t('messages.successCreate'),
          });
        }
        handleCloseModal();
        await loadData(false);
      } catch (err) {
        setStatus({
          type: 'error',
          text: editingExpense
            ? t('messages.errorUpdate')
            : t('messages.errorCreate'),
        });
        console.error('Error saving expense:', err);
      }
    },
    [editingExpense, formData, handleCloseModal, loadData, t]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (!window.confirm(t('messages.confirmDelete'))) {
        return;
      }

      try {
        await expenseService.delete(id);
        setStatus({
          type: 'success',
          text: t('messages.successDelete'),
        });
        await loadData(false);
      } catch (err) {
        setStatus({
          type: 'error',
          text: t('messages.errorDelete'),
        });
        console.error('Error deleting expense:', err);
      }
    },
    [loadData, t]
  );

  return {
    expenses,
    paymentCategories,
    expenseCategories,
    loading,
    showModal,
    editingExpense,
    formData,
    status,
    onOpenModal: handleOpenModal,
    onCloseModal: handleCloseModal,
    onFormChange: handleFormChange,
    onSubmit: handleSubmit,
    onDelete: handleDelete,
    onCloseStatus: () => setStatus(null),
  };
};
