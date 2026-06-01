import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { TFunction } from 'i18next';
import { expenseCategoryService } from '../../services/categoryService';
import type { ExpenseCategory } from '../../types/categories';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

export const useExpenseCategories = (t: TFunction) => {
  const [categories, setCategories] = useState<ExpenseCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ExpenseCategory | null>(null);
  const [formData, setFormData] = useState<ExpenseCategory>({ name: '' });
  const [status, setStatus] = useState<StatusMessage>(null);

  const loadCategories = useCallback(async (clearStatus = true) => {
    try {
      setLoading(true);
      const data = await expenseCategoryService.getAll();
      setCategories(data);
      if (clearStatus) {
        setStatus(null);
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: t('messages.errorLoad'),
      });
      console.error('Error loading categories:', err);
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleOpenModal = useCallback((category?: ExpenseCategory) => {    setStatus(null);    if (category) {
      setEditingCategory(category);
      setFormData(category);
    } else {
      setEditingCategory(null);
      setFormData({ name: '' });
    }
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setEditingCategory(null);
    setFormData({ name: '' });
  }, []);

  const handleNameChange = useCallback((name: string) => {
    setFormData((prev) => ({ ...prev, name }));
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();

      if (!formData.name.trim()) {
        setStatus({
          type: 'error',
          text: t('forms.required'),
        });
        return;
      }

      try {
        if (editingCategory && editingCategory.idExpenseCategory) {
          await expenseCategoryService.update(
            editingCategory.idExpenseCategory,
            formData
          );
          setStatus({
            type: 'success',
            text: t('messages.successUpdate'),
          });
        } else {
          await expenseCategoryService.create(formData);
          setStatus({
            type: 'success',
            text: t('messages.successCreate'),
          });
        }
        handleCloseModal();
        await loadCategories(false);
      } catch (err) {
        setStatus({
          type: 'error',
          text: editingCategory
            ? t('messages.errorUpdate')
            : t('messages.errorCreate'),
        });
        console.error('Error saving category:', err);
      }
    },
    [editingCategory, formData, handleCloseModal, loadCategories, t]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (!window.confirm(t('messages.confirmDelete'))) {
        return;
      }

      try {
        await expenseCategoryService.delete(id);
        setStatus({
          type: 'success',
          text: t('messages.successDelete'),
        });
        await loadCategories(false);
      } catch (err) {
        setStatus({
          type: 'error',
          text: t('messages.errorDelete'),
        });
        console.error('Error deleting category:', err);
      }
    },
    [loadCategories, t]
  );

  return {
    categories,
    loading,
    showModal,
    editingCategory,
    formData,
    status,
    onOpenModal: handleOpenModal,
    onCloseModal: handleCloseModal,
    onNameChange: handleNameChange,
    onSubmit: handleSubmit,
    onDelete: handleDelete,
    onCloseStatus: () => setStatus(null),
  };
};
