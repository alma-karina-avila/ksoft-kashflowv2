import { useTranslation } from 'react-i18next';
import MonthlySummaryView from './MonthlySummaryView';
import { useMonthlySummary } from './useMonthlySummary';

const MonthlySummaryPage = () => {
  const { t } = useTranslation();
  const model = useMonthlySummary(t);

  return <MonthlySummaryView t={t} {...model} />;
};

export default MonthlySummaryPage;
