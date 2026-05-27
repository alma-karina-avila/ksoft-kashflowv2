import type { TFunction } from 'i18next';
import type { ExpenseFormData } from '../../types/expense';
import type { ExpenseCategory, PaymentCategory } from '../../types/categories';
import AlertMessage from '../../components/feedback/AlertMessage';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface ExpensesModalProps {
  t: TFunction;
  title: string;
  status: StatusMessage;
  formData: ExpenseFormData;
  paymentCategories: PaymentCategory[];
  expenseCategories: ExpenseCategory[];
  onFormChange: <Field extends keyof ExpenseFormData>(
    field: Field,
    value: ExpenseFormData[Field]
  ) => void;
  onClose: () => void;
  onSubmit: (event: React.FormEvent) => void;
  onCloseStatus?: () => void;
}

const ExpensesModal = ({
  t,
  title,
  status,
  formData,
  paymentCategories,
  expenseCategories,
  onFormChange,
  onClose,
  onSubmit,
  onCloseStatus,
}: ExpensesModalProps) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-card modal-card-lg">
        <h2 className="modal-title">{title}</h2>

        {status && (
          <AlertMessage
            type={status.type}
            message={status.text}
            onClose={onCloseStatus}
          />
        )}

        <form onSubmit={onSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                {t('forms.paymentCategory')} *
              </label>
              <select
                value={formData.idPaymentCategory}
                onChange={(event) =>
                  onFormChange(
                    'idPaymentCategory',
                    Number(event.target.value) || ''
                  )
                }
                className="form-input"
                required
              >
                <option value="">{t('forms.selectCategory')}</option>
                {paymentCategories.map((cat) => (
                  <option key={cat.idPaymentCategory} value={cat.idPaymentCategory}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                {t('forms.expenseCategory')} *
              </label>
              <select
                value={formData.idExpenseCategory}
                onChange={(event) =>
                  onFormChange(
                    'idExpenseCategory',
                    Number(event.target.value) || ''
                  )
                }
                className="form-input"
                required
              >
                <option value="">{t('forms.selectCategory')}</option>
                {expenseCategories.map((cat) => (
                  <option key={cat.idExpenseCategory} value={cat.idExpenseCategory}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                {t('forms.registryDate')} *
              </label>
              <input
                type="date"
                value={formData.registryDate}
                onChange={(event) => onFormChange('registryDate', event.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {t('forms.total')} *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.total}
                onChange={(event) =>
                  onFormChange('total', Number(event.target.value) || '')
                }
                placeholder={t('forms.totalPlaceholder')}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {t('forms.msi')}
              </label>
              <input
                type="number"
                min="1"
                value={formData.msi}
                onChange={(event) =>
                  onFormChange('msi', Number(event.target.value) || 1)
                }
                placeholder={t('forms.msiPlaceholder')}
                className="form-input"
              />
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={formData.paidUp}
                  onChange={(event) => onFormChange('paidUp', event.target.checked)}
                />
                <span>{t('forms.paidUp')}</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('forms.description')} *
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(event) => onFormChange('description', event.target.value)}
              placeholder={t('forms.descriptionPlaceholder')}
              className="form-input"
              required
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost btn-cancel"
            >
              <span className="button-icon icon-cancel" aria-hidden="true" />
              {t('buttons.cancel')}
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-save"
            >
              <span className="button-icon icon-save" aria-hidden="true" />
              {t('buttons.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpensesModal;
