import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { TFunction } from 'i18next';
import type { Income } from '../../types/income';
import type { IncomeCategory } from '../../types/categories';
import { incomeService } from '../../services/incomeService';
import { incomeCategoryService } from '../../services/categoryService';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

export const useIncomes = (t: TFunction) => {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [incomeCategories, setIncomeCategories] = useState<IncomeCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingIncome, setEditingIncome] = useState<Income | null>(null);
  const [formData, setFormData] = useState<Income>({
    idIncomeCategory: 0,
    registryDate: new Date().toISOString().split('T')[0],
    description: '',
    total: 0,
    paidUp: false,
  });
  const [status, setStatus] = useState<StatusMessage>(null);

  const loadIncomes = useCallback(async (clearStatus = true) => {
    try {
      setLoading(true);
      const data = await incomeService.getAll();
      setIncomes(data);
      if (clearStatus) {
        setStatus(null);
      }
    } catch (error) {
      setStatus({
        type: 'error',
        text: t('messages.errorLoad'),
      });
      console.error('Error loading incomes:', error);
    } finally {
      setLoading(false);
    }
  }, [t]);

  const loadIncomeCategories = useCallback(async () => {
    try {
      const data = await incomeCategoryService.getAll();
      setIncomeCategories(data);
    } catch (error) {
      setStatus({
        type: 'error',
        text: 'Error al cargar las categorias de ingresos. Verifica que el backend este corriendo en http://localhost:8080',
      });
      console.error('Error loading income categories:', error);
    }
  }, []);

  useEffect(() => {
    loadIncomes();
    loadIncomeCategories();
  }, [loadIncomes, loadIncomeCategories]);

  const handleOpenModal = useCallback((income?: Income) => {
    setStatus(null);
    if (income) {
      setEditingIncome(income);
      setFormData({
        idIncomeCategory:
          income.incomeCategory?.idIncomeCategory || income.idIncomeCategory || 0,
        registryDate: income.registryDate,
        description: income.description,
        total: income.total,
        paidUp: income.paidUp,
      });
    } else {
      setEditingIncome(null);
      setFormData({
        idIncomeCategory: 0,
        registryDate: new Date().toISOString().split('T')[0],
        description: '',
        total: 0,
        paidUp: false,
      });
    }
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setEditingIncome(null);
    setFormData({
      idIncomeCategory: 0,
      registryDate: new Date().toISOString().split('T')[0],
      description: '',
      total: 0,
      paidUp: false,
    });
  }, []);

  const handleFormChange = useCallback(
    <Field extends keyof Income>(field: Field, value: Income[Field]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      try {
        if (editingIncome) {
          await incomeService.update(editingIncome.idIncome!, formData);
          setStatus({
            type: 'success',
            text: t('messages.successUpdate'),
          });
        } else {
          await incomeService.create(formData);
          setStatus({
            type: 'success',
            text: t('messages.successCreate'),
          });
        }
        handleCloseModal();
        await loadIncomes(false);
      } catch (error) {
        setStatus({
          type: 'error',
          text: t('messages.errorSave'),
        });
        console.error('Error saving income:', error);
      }
    },
    [editingIncome, formData, handleCloseModal, loadIncomes, t]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (window.confirm(t('messages.confirmDelete'))) {
        try {
          await incomeService.delete(id);
          setStatus({
            type: 'success',
            text: t('messages.successDelete'),
          });
          await loadIncomes(false);
        } catch (error) {
          setStatus({
            type: 'error',
            text: t('messages.errorDelete'),
          });
          console.error('Error deleting income:', error);
        }
      }
    },
    [loadIncomes, t]
  );

  return {
    incomes,
    incomeCategories,
    loading,
    showModal,
    editingIncome,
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
