import type { TFunction } from 'i18next';
import type { Payment } from '../../types/payment';
import type { PaymentCategory } from '../../types/categories';
import AlertMessage from '../../components/feedback/AlertMessage';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface PaymentModalProps {
  t: TFunction;
  title: string;
  status: StatusMessage;
  formData: Payment;
  paymentCategories: PaymentCategory[];
  onFormChange: <Field extends keyof Payment>(field: Field, value: Payment[Field]) => void;
  onClose: () => void;
  onSubmit: (event: React.FormEvent) => void;
  onCloseStatus?: () => void;
}

const PaymentModal = ({
  t,
  title,
  status,
  formData,
  paymentCategories,
  onFormChange,
  onClose,
  onSubmit,
  onCloseStatus,
}: PaymentModalProps) => {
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
              {t('forms.paymentCategory')}
            </label>
            <select
              value={formData.idPaymentCategory}
              onChange={(event) =>
                onFormChange('idPaymentCategory', parseInt(event.target.value, 10))
              }
              className="form-input"
              required
            >
              <option value={0}>{t('forms.selectCategory')}</option>
              {paymentCategories.map((category) => (
                <option key={category.idPaymentCategory} value={category.idPaymentCategory}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('forms.startDate')}
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(event) => onFormChange('startDate', event.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('forms.endDate')}
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(event) => onFormChange('endDate', event.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              {t('forms.paymentDate')}
            </label>
            <input
              type="date"
              value={formData.paymentDate}
              onChange={(event) => onFormChange('paymentDate', event.target.value)}
              className="form-input"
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

export default PaymentModal;
