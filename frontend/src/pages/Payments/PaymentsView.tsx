import { useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { Payment } from '../../types/payment';
import type { PaymentCategory } from '../../types/categories';
import PaymentModal from './PaymentModal';
import AlertMessage from '../../components/feedback/AlertMessage';

interface PaymentsViewProps {
  t: TFunction;
  payments: Payment[];
  paymentCategories: PaymentCategory[];
  loading: boolean;
  showModal: boolean;
  editingPayment: Payment | null;
  formData: Payment;
  status: {
    type: 'success' | 'error' | 'warning' | 'info';
    text: string;
  } | null;
  onOpenModal: (payment?: Payment) => void;
  onCloseModal: () => void;
  onFormChange: <Field extends keyof Payment>(field: Field, value: Payment[Field]) => void;
  onSubmit: (event: React.FormEvent) => void;
  onDelete: (id: number) => void;
  onCloseStatus?: () => void;
}

const PaymentsView = ({
  t,
  payments,
  paymentCategories,
  loading,
  showModal,
  editingPayment,
  formData,
  status,
  onOpenModal,
  onCloseModal,
  onFormChange,
  onSubmit,
  onDelete,
  onCloseStatus,
}: PaymentsViewProps) => {
  const parseLocalDate = (value: string) => {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) {
      const [, year, monthValue, day] = match;
      return new Date(Number(year), Number(monthValue) - 1, Number(day));
    }
    return new Date(value);
  };

  const [filterMonth, setFilterMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );
  const [filterPaidUp, setFilterPaidUp] = useState<'all' | 'true' | 'false'>('false');
  const [filterPaymentCategoryId, setFilterPaymentCategoryId] = useState('all');

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const paymentDate = parseLocalDate(payment.paymentDate);
      const monthKey = `${paymentDate.getFullYear()}-${String(
        paymentDate.getMonth() + 1
      ).padStart(2, '0')}`;
      const paymentCategoryId =
        payment.paymentCategory?.idPaymentCategory ??
        payment.idPaymentCategory;
      const matchesCategory =
        filterPaymentCategoryId === 'all' ||
        paymentCategoryId === Number(filterPaymentCategoryId);

      const matchesPaidUp =
        filterPaidUp === 'all' ||
        payment.paidUp === (filterPaidUp === 'true');

      return monthKey === filterMonth && matchesPaidUp && matchesCategory;
    });
  }, [payments, filterMonth, filterPaidUp, filterPaymentCategoryId]);
  if (loading) {
    return (
      <div className="page-shell">
        <div className="loading-state">{t('messages.loading')}</div>
      </div>
    );
  }

  return (
    <>
      <div className="page-shell">
        <div className="page-header">
          <div>
            <div className="page-title">
              <h1>{t('menu.payments')}</h1>
            </div>
            <p className="page-subtitle">
              {t('subtitles.payments')}
            </p>
          </div>
          <button onClick={() => onOpenModal()} className="btn  btn-add">
            <span className="button-icon icon-add" aria-hidden="true" />
            <span>{t('buttons.add')}</span>
          </button>
        </div>

        <div className="card">
          <div className="filters-card">
            <h3 className="filters-title">{t('filters.title')}</h3>
            <div className="filters-grid">
              <div className="filter-group">
                <label className="filter-label">{t('forms.month')}</label>
                <input
                  type="month"
                  className="filter-input"
                  value={filterMonth}
                  onChange={(event) => setFilterMonth(event.target.value)}
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">{t('forms.paidUp')}</label>
                <select
                  className="filter-input"
                  value={filterPaidUp}
                  onChange={(event) =>
                    setFilterPaidUp(event.target.value as 'all' | 'true' | 'false')
                  }
                >
                  <option value="all">{t('forms.allPaidUp')}</option>
                  <option value="true">{t('status.paid')}</option>
                  <option value="false">{t('status.pending')}</option>
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">{t('forms.paymentCategory')}</label>
                <select
                  className="filter-input"
                  value={filterPaymentCategoryId}
                  onChange={(event) => setFilterPaymentCategoryId(event.target.value)}
                >
                  <option value="all">{t('forms.allCategories')}</option>
                  {paymentCategories.map((category) => (
                    <option
                      key={category.idPaymentCategory}
                      value={category.idPaymentCategory}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {filteredPayments.length === 0 ? (
            <div className="empty-state">
              {t('messages.noData')}
            </div>
          ) : (
            <div className="modernlist-list">
              {filteredPayments.map((payment) => (
                <div className="modernlist-row" key={payment.idPayment}>
                  <div className="modernlist-date">
                    <span className="modernlist-day">
                      {parseLocalDate(payment.paymentDate).getDate()}
                    </span>
                    <span className="modernlist-month">
                      {parseLocalDate(payment.paymentDate)
                        .toLocaleString('en', { month: 'short' })}
                    </span>
                  </div>
                  <div className="modernlist-main">
                    <div className="modernlist-title">
                      {payment.paymentCategory?.name || '-'}
                    </div>
                    <div className="modernlist-meta">
                      <span className="chip chip-soft">
                        {payment.startDate} → {payment.endDate}
                      </span>
                      <span className="chip chip-soft">
                        {payment.paymentDate}
                      </span>
                    </div>
                  </div>

                  <div className="modernlist-details">
                    <span
                      className={`status-pill ${
                        payment.paidUp
                          ? 'status-success'
                          : 'status-pending'
                      }`}
                    >
                      {payment.paidUp ? t('status.paid') : t('status.pending')}
                    </span>

                    <div className="table-actions">
                      <button
                        onClick={() => onOpenModal(payment)}
                        className="btn btn-ghost btn-sm btn-edit"
                      >
                        <span className="button-icon icon-edit" aria-hidden="true" />
                        <span>{t('buttons.edit')}</span>
                      </button>
                      <button
                        onClick={() => onDelete(payment.idPayment!)}
                        className="btn btn-ghost btn-sm btn-delete"
                      >
                        <span className="button-icon icon-delete" aria-hidden="true" />
                        <span>{t('buttons.delete')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {status && !showModal && (
        <AlertMessage
          type={status.type}
          message={status.text}
          onClose={onCloseStatus}
        />
      )}

      {showModal && (
        <PaymentModal
          t={t}
          title={`${editingPayment ? t('buttons.edit') : t('buttons.add')} ${t('menu.payments')}`}
          status={status}
          formData={formData}
          paymentCategories={paymentCategories}
          onFormChange={onFormChange}
          onClose={onCloseModal}
          onSubmit={onSubmit}
          onCloseStatus={onCloseStatus}
        />
      )}
    </>
  );
};

export default PaymentsView;
