import type { TFunction } from 'i18next';
import type {
  MonthlyExpenseCategorySummary,
  MonthlyIncomeSummary,
  MonthlyPaymentSummary,
} from '../../types/monthlySummary';

interface MonthlySummaryViewProps {
  t: TFunction;
  month: string;
  incomes: MonthlyIncomeSummary[];
  payments: MonthlyPaymentSummary[];
  expensesByCategory: MonthlyExpenseCategorySummary[];
  loading: boolean;
  error: string;
  onMonthChange: (value: string) => void;
}

const MonthlySummaryView = ({
  t,
  month,
  incomes,
  payments,
  expensesByCategory,
  loading,
  error,
  onMonthChange,
}: MonthlySummaryViewProps) => {
  const parseLocalDate = (value: string) => {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) {
      const [, year, monthValue, day] = match;
      return new Date(Number(year), Number(monthValue) - 1, Number(day));
    }
    return new Date(value);
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 2,
    }).format(value || 0);

  const formatDate = (value: string) => {
    const parsed = parseLocalDate(value);
    if (Number.isNaN(parsed.getTime())) {
      return value;
    }
    return parsed.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  };

  const getDayName = (value: string) => {
    const parsed = parseLocalDate(value);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return parsed.toLocaleDateString('es-MX', {
      weekday: 'short',
    });
  };

  const getDayNumber = (value: string) => {
    const parsed = parseLocalDate(value);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return parsed.getDate().toString();
  };

  const getPaymentStatus = (paidUp: boolean | null) => {
    if (paidUp === null || paidUp === undefined) {
      return { label: t('status.pending'), className: 'status-pending' };
    }
    return paidUp
      ? { label: t('status.paid'), className: 'status-success' }
      : { label: t('status.pending'), className: 'status-pending' };
  };

  const incomesTotal = incomes.reduce(
    (sum, item) => sum + (item.incomeTotal || 0),
    0
  );
  const paymentsTotal = payments.reduce(
    (sum, item) => sum + (item.paymentTotal || 0),
    0
  );
  const pendingPaymentsTotal = payments.reduce(
    (sum, item) => sum + (item.paymentPaidUp === true ? 0 : (item.paymentTotal || 0)),
    0
  );
  const paidPaymentsTotal = payments.reduce(
    (sum, item) => sum + (item.paymentPaidUp === true ? (item.paymentTotal || 0) : 0),
    0
  );
  const expensesTotal = expensesByCategory.reduce(
    (sum, item) => sum + (item.expenseTotal || 0),
    0
  );
  const freeTotal = incomesTotal - pendingPaymentsTotal;

  const donutPalette = [
    '#2f855a',
    '#10b981',
    '#84cc16',
    '#22c55e',
    '#06b6d4',
    '#14b8a6',
  ];

  const sortedPayments = [...payments].sort((a, b) =>
    a.paymentDate.localeCompare(b.paymentDate)
  );

  // Agrupar pagos por fecha para el calendario
  const paymentsByDate = sortedPayments.reduce((acc, payment) => {
    const date = payment.paymentDate;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(payment);
    return acc;
  }, {} as Record<string, MonthlyPaymentSummary[]>);

  // Ordenar fechas y calcular totales por día
  const calendarDays = Object.entries(paymentsByDate)
    .map(([date, dayPayments]) => ({
      date,
      payments: dayPayments,
      total: dayPayments.reduce((sum, p) => sum + (p.paymentTotal || 0), 0),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const topExpenses = expensesByCategory.slice(0, 6);
  const donutGradient = topExpenses.length
    ? `conic-gradient(${topExpenses
        .map((item, index) => {
          const percent = expensesTotal
            ? (item.expenseTotal || 0) / expensesTotal
            : 0;
          const start = topExpenses
            .slice(0, index)
            .reduce((sum, entry) => sum + (entry.expenseTotal || 0), 0);
          const startPercent = expensesTotal ? (start / expensesTotal) * 100 : 0;
          const endPercent = startPercent + percent * 100;
          return `${donutPalette[index % donutPalette.length]} ${startPercent}% ${endPercent}%`;
        })
        .join(', ')})`
    : 'conic-gradient(#e5e7eb 0% 100%)';

  if (loading) {
    return (
      <div className="page-shell">
        <div className="loading-state">{t('messages.loading')}</div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="page-header summary-header">
        <div>
          <div className="page-title">
            <h1>{t('menu.monthlysummary')}</h1>
          </div>
          <p className="page-subtitle">
            {t('messages.selectMonth')}
          </p>
        </div>
        <div className="card summary-filter">
          <label className="form-label" htmlFor="monthly-summary-month">
            {t('forms.month')}
          </label>
          <input
            id="monthly-summary-month"
            className="form-input"
            type="month"
            value={month}
            onChange={(event) => onMonthChange(event.target.value)}
          />
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <div className="summary-kpis">
        <div className="card kpi-card">
          <div className="kpi-label">{t('forms.incomes')}</div>
          <div className="kpi-value">{formatCurrency(incomesTotal)}</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">{t('forms.payments')}</div>
          <div className="kpi-value">{formatCurrency(paymentsTotal)}</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">{t('forms.expensesByCategory')}</div>
          <div className="kpi-value">{formatCurrency(expensesTotal)}</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">{t('forms.pendingPayments')}</div>
          <div className="kpi-value">{formatCurrency(pendingPaymentsTotal)}</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">{t('forms.paidPayments')}</div>
          <div className="kpi-value">{formatCurrency(paidPaymentsTotal)}</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">{t('forms.freeAmount')}</div>
          <div className="kpi-value">{formatCurrency(freeTotal)}</div>
        </div>
      </div>

      

      <div className="card summary-section">
        <div className="summary-section-header">
          <h2>{t('forms.paymentsCalendar')}</h2>
          <span className="summary-total">
            {calendarDays.length} {t('forms.duePayments')}
          </span>
        </div>
        {calendarDays.length === 0 ? (
          <div className="empty-state">{t('messages.noData')}</div>
        ) : (
          <div className="calendar-container">
            <div className="calendar-day-list">
              {calendarDays.map((day, dayIndex) => (
                <div
                  className="calendar-day-card"
                  key={`${day.date}-${dayIndex}`}
                >
                  <div className="calendar-day-badge">
                    <div className="calendar-day-number">
                      {getDayNumber(day.date)}
                    </div>
                    <div className="calendar-day-name">
                      {getDayName(day.date)}
                    </div>
                  </div>
                  <div className="calendar-day-content">
                    <div className="calendar-day-header">
                      <span className="calendar-day-count">
                        {day.payments.length} {day.payments.length === 1 ? t('forms.payments').toLowerCase().slice(0, -1) : t('forms.payments').toLowerCase()}
                      </span>
                      <span className="calendar-day-total">
                        {formatCurrency(day.total)}
                      </span>
                    </div>
                    <div className="calendar-payments-list">
                      {day.payments.map((payment, paymentIndex) => {
                        const status = getPaymentStatus(payment.paymentPaidUp);
                        return (
                          <div
                            className="calendar-payment-item"
                            key={`${payment.paymentDesc}-${paymentIndex}`}
                          >
                            <div className="calendar-payment-desc">
                              {payment.paymentDesc}
                            </div>
                            <div className="calendar-payment-amount">
                              {formatCurrency(payment.paymentTotal)}
                            </div>
                            <div className="calendar-payment-status">
                              <span className={`status-pill ${status.className}`}>
                                {status.label}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="summary-grid">
        <div className="card summary-section">
          <div className="summary-section-header">
            <h2>{t('forms.incomes')}</h2>
            <span className="summary-total">{formatCurrency(incomesTotal)}</span>
          </div>
          {incomes.length === 0 ? (
            <div className="empty-state">{t('messages.noData')}</div>
          ) : (
            <div className="activity-list">
              {incomes.map((income, index) => (
                <div
                  className="activity-card"
                  key={`${income.incomeDesc}-${income.incomeDate}-${index}`}
                >
                  <div className="activity-title">{income.incomeDesc}</div>
                  <div className="activity-meta">{formatDate(income.incomeDate)}</div>
                  <div className="activity-total">
                    {formatCurrency(income.incomeTotal)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card summary-section">
          <div className="summary-section-header">
            <h2>{t('forms.payments')}</h2>
            <span className="summary-total">{formatCurrency(paymentsTotal)}</span>
          </div>
          {payments.length === 0 ? (
            <div className="empty-state">{t('messages.noData')}</div>
          ) : (
            <div className="activity-list">
              {payments.map((payment, index) => {
                const status = getPaymentStatus(payment.paymentPaidUp);
                return (
                  <div
                    className="activity-card"
                    key={`${payment.paymentDesc}-${payment.paymentDate}-${index}`}
                  >
                    <div className="activity-title">{payment.paymentDesc}</div>
                    <div className="activity-meta">{formatDate(payment.paymentDate)}</div>
                    <div className="activity-status">
                      <span className={`status-pill ${status.className}`}>
                        {status.label}
                      </span>
                    </div>
                    <div className="activity-total">
                      {formatCurrency(payment.paymentTotal)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>



        <div className="card summary-section">
          <div className="summary-section-header">
            <h2>{t('forms.expensesByCategory')}</h2>
            <span className="summary-total">{formatCurrency(expensesTotal)}</span>
          </div>
          {expensesByCategory.length === 0 ? (
            <div className="empty-state">{t('messages.noData')}</div>
          ) : (
            <div className="activity-list">
              {expensesByCategory.map((expense, index) => (
                <div className="activity-card" key={`${expense.expenseCategory}-${index}`}>
                  <div className="activity-title">{expense.expenseCategory}</div>
                  <div className="activity-meta">{t('forms.total')}</div>
                  <div className="activity-total">
                    {formatCurrency(expense.expenseTotal)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="card summary-section">
        <div className="summary-section-header">
          <h2>{t('forms.expensesDistribution')}</h2>
          <span className="summary-total">{formatCurrency(expensesTotal)}</span>
        </div>
        {expensesByCategory.length === 0 ? (
          <div className="empty-state">{t('messages.noData')}</div>
        ) : (
          <div className="donut-layout">
            <div className="donut" style={{ background: donutGradient }}>
              <div className="donut-hole">
                <span className="donut-label">Total</span>
                <span className="donut-value">{formatCurrency(expensesTotal)}</span>
              </div>
            </div>
            <div className="donut-legend">
              {topExpenses.map((item, index) => (
                <div className="donut-legend-item" key={`${item.expenseCategory}-${index}`}>
                  <span
                    className="donut-swatch"
                    style={{ background: donutPalette[index % donutPalette.length] }}
                  />
                  <div className="donut-legend-text">
                    <span className="donut-legend-title">{item.expenseCategory}</span>
                    <span className="donut-legend-value">
                      {formatCurrency(item.expenseTotal)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default MonthlySummaryView;
