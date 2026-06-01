import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { TFunction } from 'i18next';
import type { Payment } from '../../types/payment';
import type { PaymentCategory } from '../../types/categories';
import { paymentService } from '../../services/paymentService';
import { paymentCategoryService } from '../../services/categoryService';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

export const usePayments = (t: TFunction) => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [paymentCategories, setPaymentCategories] = useState<PaymentCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
  const [formData, setFormData] = useState<Payment>({
    idPaymentCategory: 0,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    paymentDate: new Date().toISOString().split('T')[0],
    paidUp: false,
  });
  const [status, setStatus] = useState<StatusMessage>(null);

  const loadPayments = useCallback(async (clearStatus = true) => {
    try {
      setLoading(true);
      const data = await paymentService.getAll();
      setPayments(data);
      if (clearStatus) {
        setStatus(null);
      }
    } catch (error) {
      setStatus({
        type: 'error',
        text: t('messages.errorLoad'),
      });
      console.error('Error loading payments:', error);
    } finally {
      setLoading(false);
    }
  }, [t]);

  const loadPaymentCategories = useCallback(async () => {
    try {
      const data = await paymentCategoryService.getAll();
      setPaymentCategories(data);
    } catch (error) {
      setStatus({
        type: 'error',
        text: 'Error al cargar las categorias de pagos. Verifica que el backend este corriendo en http://localhost:8080',
      });
      console.error('Error loading payment categories:', error);
    }
  }, []);

  useEffect(() => {
    loadPayments();
    loadPaymentCategories();
  }, [loadPayments, loadPaymentCategories]);

  const handleOpenModal = useCallback((payment?: Payment) => {
    setStatus(null);
    if (payment) {
      setEditingPayment(payment);
      setFormData({
        idPaymentCategory:
          payment.paymentCategory?.idPaymentCategory || payment.idPaymentCategory || 0,
        startDate: payment.startDate,
        endDate: payment.endDate,
        paymentDate: payment.paymentDate,
        paidUp: payment.paidUp,
      });
    } else {
      setEditingPayment(null);
      setFormData({
        idPaymentCategory: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        paymentDate: new Date().toISOString().split('T')[0],
        paidUp: false,
      });
    }
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setEditingPayment(null);
    setFormData({
      idPaymentCategory: 0,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      paymentDate: new Date().toISOString().split('T')[0],
      paidUp: false,
    });
  }, []);

  const handleFormChange = useCallback(
    <Field extends keyof Payment>(field: Field, value: Payment[Field]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      try {
        if (editingPayment) {
          await paymentService.update(editingPayment.idPayment!, formData);
          setStatus({
            type: 'success',
            text: t('messages.successUpdate'),
          });
        } else {
          await paymentService.create(formData);
          setStatus({
            type: 'success',
            text: t('messages.successCreate'),
          });
        }
        handleCloseModal();
        await loadPayments(false);
      } catch (error) {
        setStatus({
          type: 'error',
          text: editingPayment
            ? t('messages.errorUpdate')
            : t('messages.errorCreate'),
        });
        console.error('Error saving payment:', error);
      }
    },
    [editingPayment, formData, handleCloseModal, loadPayments, t]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (window.confirm(t('messages.confirmDelete'))) {
        try {
          await paymentService.delete(id);
          setStatus({
            type: 'success',
            text: t('messages.successDelete'),
          });
          await loadPayments(false);
        } catch (error) {
          setStatus({
            type: 'error',
            text: t('messages.errorDelete'),
          });
          console.error('Error deleting payment:', error);
        }
      }
    },
    [loadPayments, t]
  );

  return {
    payments,
    paymentCategories,
    loading,
    showModal,
    editingPayment,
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
