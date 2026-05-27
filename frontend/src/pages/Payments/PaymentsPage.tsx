import { useTranslation } from 'react-i18next';
import PaymentsView from './PaymentsView';
import { usePayments } from './usePayments';

const PaymentsPage = () => {
  const { t } = useTranslation();
  const model = usePayments(t);

  return <PaymentsView t={t} {...model} />;
};

export default PaymentsPage;
