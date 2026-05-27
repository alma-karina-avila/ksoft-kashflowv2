import { useTranslation } from 'react-i18next';
import ExpenseCategoriesView from './ExpenseCategoriesView';
import { useExpenseCategories } from './useExpenseCategories';

const ExpenseCategoriesPage = () => {
  const { t } = useTranslation();
  const model = useExpenseCategories(t);

  return <ExpenseCategoriesView t={t} {...model} />;
};

export default ExpenseCategoriesPage;
