import type { TFunction } from 'i18next';
import AlertMessage from '../../components/feedback/AlertMessage';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface ExpenseCategoryModalProps {
  t: TFunction;
  title: string;
  status: StatusMessage;
  name: string;
  onNameChange: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: React.FormEvent) => void;
  onCloseStatus?: () => void;
}

const ExpenseCategoryModal = ({
  t,
  title,
  status,
  name,
  onNameChange,
  onClose,
  onSubmit,
  onCloseStatus,
}: ExpenseCategoryModalProps) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2 className="modal-title">{title}</h2>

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
              {t('forms.name')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder={t('forms.namePlaceholder')}
              className="form-input"
              autoFocus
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
              className="btn btn-save"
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

export default ExpenseCategoryModal;
