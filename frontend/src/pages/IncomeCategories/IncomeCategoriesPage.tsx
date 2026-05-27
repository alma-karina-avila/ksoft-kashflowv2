import { useTranslation } from 'react-i18next';
import IncomeCategoriesView from './IncomeCategoriesView';
import { useIncomeCategories } from './useIncomeCategories';

const IncomeCategoriesPage = () => {
  const { t } = useTranslation();
  const model = useIncomeCategories(t);

  return <IncomeCategoriesView t={t} {...model} />;
};

export default IncomeCategoriesPage;
