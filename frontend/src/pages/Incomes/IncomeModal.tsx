import type { TFunction } from 'i18next';
import type { Income } from '../../types/income';
import type { IncomeCategory } from '../../types/categories';
import AlertMessage from '../../components/feedback/AlertMessage';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface IncomeModalProps {
  t: TFunction;
  title: string;
  status: StatusMessage;
  formData: Income;
  incomeCategories: IncomeCategory[];
  onFormChange: <Field extends keyof Income>(field: Field, value: Income[Field]) => void;
  onClose: () => void;
  onSubmit: (event: React.FormEvent) => void;
  onCloseStatus?: () => void;
}

const IncomeModal = ({
  t,
  title,
  status,
  formData,
  incomeCategories,
  onFormChange,
  onClose,
  onSubmit,
  onCloseStatus,
}: IncomeModalProps) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3 className="modal-title">{title}</h3>

        {status && (
          <AlertMessage
            type={status.type}
            message={status.text}
            onClose={onCloseStatus}
          />
        )}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label className="form-label">
              {t('forms.incomeCategory')}
            </label>
            <select
              value={formData.idIncomeCategory}
              onChange={(event) =>
                onFormChange('idIncomeCategory', parseInt(event.target.value, 10))
              }
              className="form-input"
              required
            >
              <option value={0}>{t('forms.selectCategory')}</option>
              {incomeCategories.map((category) => (
                <option key={category.idIncomeCategory} value={category.idIncomeCategory}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('forms.registryDate')}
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
              {t('forms.description')}
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(event) => onFormChange('description', event.target.value)}
              className="form-input"
              placeholder={t('forms.descriptionPlaceholder')}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('forms.total')}
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.total}
              onChange={(event) =>
                onFormChange('total', parseFloat(event.target.value))
              }
              className="form-input"
              placeholder={t('forms.totalPlaceholder')}
              required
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

export default IncomeModal;
