import { useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { Income } from '../../types/income';
import type { IncomeCategory } from '../../types/categories';
import IncomeModal from './IncomeModal';
import AlertMessage from '../../components/feedback/AlertMessage';

interface IncomesViewProps {
  t: TFunction;
  incomes: Income[];
  incomeCategories: IncomeCategory[];
  loading: boolean;
  showModal: boolean;
  editingIncome: Income | null;
  formData: Income;
  status: {
    type: 'success' | 'error' | 'warning' | 'info';
    text: string;
  } | null;
  onOpenModal: (income?: Income) => void;
  onCloseModal: () => void;
  onFormChange: <Field extends keyof Income>(field: Field, value: Income[Field]) => void;
  onSubmit: (event: React.FormEvent) => void;
  onDelete: (id: number) => void;
  onCloseStatus?: () => void;
}

const IncomesView = ({
  t,
  incomes,
  incomeCategories,
  loading,
  showModal,
  editingIncome,
  formData,
  status,
  onOpenModal,
  onCloseModal,
  onFormChange,
  onSubmit,
  onDelete,
  onCloseStatus,
}: IncomesViewProps) => {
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

  const filteredIncomes = useMemo(() => {
    return incomes.filter((income) => {
      const registryDate = parseLocalDate(income.registryDate);
      const monthKey = `${registryDate.getFullYear()}-${String(
        registryDate.getMonth() + 1
      ).padStart(2, '0')}`;
      const matchesMonth = !filterMonth || monthKey === filterMonth;
      const matchesPaidUp =
        filterPaidUp === 'all' ||
        income.paidUp === (filterPaidUp === 'true');

      return matchesMonth && matchesPaidUp;
    });
  }, [incomes, filterMonth, filterPaidUp]);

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
              <h1>{t('menu.incomes')}</h1>
            </div>
            <p className="page-subtitle">
              {t('messages.incomesSubtitle')}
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
            </div>
          </div>

          {filteredIncomes.length === 0 ? (
            <div className="empty-state">
              {t('messages.noData')}
            </div>
          ) : (
            <div className="modernlist-list">
              {filteredIncomes.map((income) => (
                <div className="modernlist-row" key={income.idIncome}>
                  <div className="modernlist-date">
                    <span className="modernlist-day">
                      {parseLocalDate(income.registryDate).getDate()}
                    </span>
                    <span className="modernlist-month">
                      {parseLocalDate(income.registryDate)
                        .toLocaleString('en', { month: 'short' })}
                    </span>
                  </div>
                  <div className="modernlist-main">
                    <div className="modernlist-title">{income.description}</div>
                    <div className="modernlist-meta">
                      <span className="chip">
                        {income.incomeCategory?.name || '-'}
                      </span>
                    </div>
                  </div>

                  <div className="modernlist-details expense-details">
                    <div className="modernlist-total">
                      ${income.total.toFixed(2)}
                    </div>

                    <span
                      className={`status-pill ${
                        income.paidUp
                          ? 'status-success'
                          : 'status-pending'
                      }`}
                    >
                      {income.paidUp ? t('status.paid') : t('status.pending')}
                    </span>

                    <div className="table-actions">
                      <button
                        onClick={() => onOpenModal(income)}
                        className="btn btn-ghost btn-sm btn-edit"
                      >
                        <span className="button-icon icon-edit" aria-hidden="true" />
                        <span>{t('buttons.edit')}</span>
                      </button>
                      <button
                        onClick={() => onDelete(income.idIncome!)}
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
        <IncomeModal
          t={t}
          title={`${editingIncome ? t('buttons.edit') : t('buttons.add')} ${t('menu.incomes')}`}
          status={status}
          formData={formData}
          incomeCategories={incomeCategories}
          onFormChange={onFormChange}
          onClose={onCloseModal}
          onSubmit={onSubmit}
          onCloseStatus={onCloseStatus}
        />
      )}
    </>
  );
};

export default IncomesView;
