import { useTranslation } from 'react-i18next';
import ExpensesView from './ExpensesView';
import { useExpenses } from './useExpenses';

const ExpensesPage = () => {
  const { t } = useTranslation();
  const model = useExpenses(t);

  return <ExpensesView t={t} {...model} />;
};

export default ExpensesPage;
