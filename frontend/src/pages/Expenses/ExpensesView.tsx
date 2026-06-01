import { useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { Expense } from '../../types/expense';
import type { ExpenseCategory, PaymentCategory } from '../../types/categories';
import type { ExpenseFormData } from '../../types/expense';
import AlertMessage from '../../components/feedback/AlertMessage';
import ExpensesModal from './ExpensesModal';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface ExpensesViewProps {
  t: TFunction;
  expenses: Expense[];
  paymentCategories: PaymentCategory[];
  expenseCategories: ExpenseCategory[];
  loading: boolean;
  showModal: boolean;
  editingExpense: Expense | null;
  formData: ExpenseFormData;
  status: StatusMessage;
  onOpenModal: (expense?: Expense) => void;
  onCloseModal: () => void;
  onFormChange: <Field extends keyof ExpenseFormData>(
    field: Field,
    value: ExpenseFormData[Field]
  ) => void;
  onSubmit: (event: React.FormEvent) => void;
  onDelete: (id: number) => void;
  onCloseStatus: () => void;
}

const ExpensesView = ({
  t,
  expenses,
  paymentCategories,
  expenseCategories,
  loading,
  showModal,
  editingExpense,
  formData,
  status,
  onOpenModal,
  onCloseModal,
  onFormChange,
  onSubmit,
  onDelete,
  onCloseStatus,
}: ExpensesViewProps) => {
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

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const registryDate = parseLocalDate(expense.registryDate);
      const monthKey = `${registryDate.getFullYear()}-${String(
        registryDate.getMonth() + 1
      ).padStart(2, '0')}`;
      const paymentCategoryId = expense.paymentCategory?.idPaymentCategory;
      const matchesCategory =
        filterPaymentCategoryId === 'all' ||
        paymentCategoryId === Number(filterPaymentCategoryId);

      const matchesPaidUp =
        filterPaidUp === 'all' ||
        expense.paidUp === (filterPaidUp === 'true');

      return monthKey === filterMonth && matchesPaidUp && matchesCategory;
    });
  }, [expenses, filterMonth, filterPaidUp, filterPaymentCategoryId]);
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
              <h1>{t('menu.expenses')}</h1>
            </div>
            <p className="page-subtitle">
              {t('messages.expensesSubtitle')}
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

          {filteredExpenses.length === 0 ? (
            <div className="empty-state">
              {t('messages.noData')}
            </div>
          ) : (
            <div className="modernlist-list">
              {filteredExpenses.map((expense) => (
                <div className="modernlist-row" key={expense.idExpense}>
                  <div className="modernlist-date">
                    <span className="modernlist-day">
                      {parseLocalDate(expense.registryDate).getDate()}
                    </span>
                    <span className="modernlist-month">
                      {parseLocalDate(expense.registryDate)
                        .toLocaleString('en', { month: 'short' })}
                    </span>
                  </div>
                  <div className="modernlist-main">
                    <div className="modernlist-title">{expense.description}</div>
                    <div className="modernlist-meta">
                      <span className="chip">
                        {expense.paymentCategory?.name || '-'}
                      </span>
                      <span className="chip chip-soft">
                        {expense.expenseCategory?.name || '-'}
                      </span>
                    </div>
                  </div>

                  <div className="modernlist-details expense-details">
                    <div className="modernlist-total">
                      ${expense.total.toFixed(2)}
                    </div>

                    <span
                      className={`status-pill ${
                        expense.paidUp
                          ? 'status-success'
                          : 'status-pending'
                      }`}
                    >
                      {expense.paidUp ? t('status.paid') : t('status.pending')}
                    </span>

                    <div className="table-actions">
                      <button
                        onClick={() => onOpenModal(expense)}
                        className="btn btn-ghost btn-sm btn-edit"
                      >
                        <span className="button-icon icon-edit" aria-hidden="true" />
                        <span>{t('buttons.edit')}</span>
                      </button>
                      <button
                        onClick={() => onDelete(expense.idExpense!)}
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
        <ExpensesModal
          t={t}
          title={`${editingExpense ? t('buttons.edit') : t('buttons.add')} ${t('menu.expenses')}`}
          status={status}
          formData={formData}
          paymentCategories={paymentCategories}
          expenseCategories={expenseCategories}
          onFormChange={onFormChange}
          onClose={onCloseModal}
          onSubmit={onSubmit}
          onCloseStatus={onCloseStatus}
        />
      )}
    </>
  );
};

export default ExpensesView;
