import { useTranslation } from 'react-i18next';
import IncomesView from './IncomesView';
import { useIncomes } from './useIncomes';

const IncomesPage = () => {
  const { t } = useTranslation();
  const model = useIncomes(t);

  return <IncomesView t={t} {...model} />;
};

export default IncomesPage;
