import { useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { ExpenseCategory } from '../../types/categories';
import AlertMessage from '../../components/feedback/AlertMessage';
import ExpenseCategoryModal from './ExpenseCategoryModal';

type StatusMessage = {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
} | null;

interface ExpenseCategoriesViewProps {
  t: TFunction;
  categories: ExpenseCategory[];
  loading: boolean;
  showModal: boolean;
  editingCategory: ExpenseCategory | null;
  formData: ExpenseCategory;
  status: StatusMessage;
  onOpenModal: (category?: ExpenseCategory) => void;
  onCloseModal: () => void;
  onNameChange: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  onDelete: (id: number) => void;
  onCloseStatus: () => void;
}

const ExpenseCategoriesView = ({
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
}: ExpenseCategoriesViewProps) => {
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
              <h1>{t('menu.expensescategories')}</h1>
            </div>
            <p className="page-subtitle">
              {t('messages.expensescategoriesSubtitle')}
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
                <div className="modernlist-row" key={category.idExpenseCategory}>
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
                        onClick={() => onDelete(category.idExpenseCategory!)}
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
        <ExpenseCategoryModal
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

export default ExpenseCategoriesView;
