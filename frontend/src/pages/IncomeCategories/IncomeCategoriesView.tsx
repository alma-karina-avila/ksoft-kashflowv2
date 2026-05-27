import { useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { IncomeCategory } from '../../types/categories';
import AlertMessage from '../../components/feedback/AlertMessage';
import IncomeCategoryModal from './IncomeCategoryModal';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface IncomeCategoriesViewProps {
  t: TFunction;
  categories: IncomeCategory[];
  loading: boolean;
  showModal: boolean;
  editingCategory: IncomeCategory | null;
  formData: IncomeCategory;
  status: StatusMessage;
  onOpenModal: (category?: IncomeCategory) => void;
  onCloseModal: () => void;
  onNameChange: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  onDelete: (id: number) => void;
  onCloseStatus: () => void;
}

const IncomeCategoriesView = ({
  t,
  categories,
  loading,
  showModal,
  editingCategory,
  formData,
  status,
  onOpenModal,
  onCloseModal,
  onNameChange,
  onSubmit,
  onDelete,
  onCloseStatus,
}: IncomeCategoriesViewProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [categories, searchTerm]);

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
              <h1>{t('menu.incomecategories')}</h1>
            </div>
            <p className="page-subtitle">
              {t('messages.incomecategoriesSubtitle')}
            </p>
          </div>
          <button onClick={() => onOpenModal()} className="btn btn-primary btn-add">
            <span className="button-icon icon-add" aria-hidden="true" />
            <span>{t('buttons.add')}</span>
          </button>
        </div>

        <div className="card">
          <div className="filters-card">
            <h3 className="filters-title">{t('filters.title')}</h3>
            <div className="filters-grid">
              <div className="filter-group">
                <label className="filter-label">{t('forms.search')}</label>
                <input
                  type="text"
                  className="filter-input"
                  placeholder={t('forms.namePlaceholder')}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="empty-state">
              {t('messages.noData')}
            </div>
          ) : (
            <div className="modernlist-list">
              {filteredCategories.map((category) => (
                <div className="modernlist-row" key={category.idIncomeCategory}>
                  <div className="modernlist-main">
                    <div className="modernlist-title">{category.name}</div>
                  </div>

                  <div className="modernlist-details">
                    <div className="table-actions">
                      <button
                        onClick={() => onOpenModal(category)}
                        className="btn btn-ghost btn-sm btn-edit"
                      >
                        <span className="button-icon icon-edit" aria-hidden="true" />
                        <span>{t('buttons.edit')}</span>
                      </button>
                      <button
                        onClick={() => onDelete(category.idIncomeCategory!)}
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
        <IncomeCategoryModal
          t={t}
          title={
            editingCategory ? t('categories.editCategory') : t('categories.addNew')
          }
          status={status}
          name={formData.name}
          onNameChange={onNameChange}
          onClose={onCloseModal}
          onSubmit={onSubmit}
          onCloseStatus={onCloseStatus}
        />
      )}
    </>
  );
};

export default IncomeCategoriesView;
