import { useTranslation } from 'react-i18next';
import PaymentCategoriesView from './PaymentCategoriesView';
import { usePaymentCategories } from './usePaymentCategories';

const PaymentCategoriesPage = () => {
  const { t } = useTranslation();
  const model = usePaymentCategories(t);

  return <PaymentCategoriesView t={t} {...model} />;
};

export default PaymentCategoriesPage;
