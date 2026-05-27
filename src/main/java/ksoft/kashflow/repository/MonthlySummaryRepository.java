package ksoft.kashflow.repository;

import ksoft.kashflow.dto.MonthlyExpenseCategorySummaryDTO;
import ksoft.kashflow.dto.MonthlyIncomeSummaryDTO;
import ksoft.kashflow.dto.MonthlyPaymentSummaryDTO;
import ksoft.kashflow.entity.ExpenseCategorySummaryView;
import ksoft.kashflow.entity.IncomeSummaryView;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
@RequiredArgsConstructor
public class MonthlySummaryRepository {

    private final IncomeSummaryViewRepository incomeSummaryViewRepository;
    private final PaymentRepository paymentRepository;
    private final ExpenseCategorySummaryViewRepository expenseCategorySummaryViewRepository;

    public List<MonthlyIncomeSummaryDTO> findIncomeSummary(LocalDate startDate, LocalDate endDate) {
        return incomeSummaryViewRepository
                .findByIncomeDateGreaterThanEqualAndIncomeDateLessThanOrderByIncomeDateDesc(startDate, endDate)
                .stream()
                .map(this::toIncomeSummary)
                .toList();
    }

    public List<MonthlyPaymentSummaryDTO> findPaymentSummary(LocalDate startDate, LocalDate endDate) {
        return paymentRepository
                .findPaymentSummaryByMonth(startDate, endDate)
                .stream()
                .map(this::toPaymentSummary)
                .toList();
    }

    public List<MonthlyExpenseCategorySummaryDTO> findExpensesByCategory(LocalDate startDate, LocalDate endDate) {
        return expenseCategorySummaryViewRepository
                .findByRegistryMonthGreaterThanEqualAndRegistryMonthLessThanOrderByExpenseTotalDesc(startDate, endDate)
                .stream()
                .map(this::toExpenseCategorySummary)
                .toList();
    }

    private MonthlyIncomeSummaryDTO toIncomeSummary(IncomeSummaryView incomeSummaryView) {
        return new MonthlyIncomeSummaryDTO(
                incomeSummaryView.getIncomeDesc(),
                incomeSummaryView.getIncomeDate(),
                getBigDecimal(incomeSummaryView.getIncomeTotal())
        );
    }

    private MonthlyPaymentSummaryDTO toPaymentSummary(PaymentRepository.PaymentSummaryProjection projection) {
        return new MonthlyPaymentSummaryDTO(
                projection.getPaymentDesc(),
                projection.getPaymentDate(),
                projection.getPaymentTotal() != null ? projection.getPaymentTotal() : BigDecimal.ZERO,
                projection.getPaymentPaidUp()
        );
    }

    private MonthlyExpenseCategorySummaryDTO toExpenseCategorySummary(ExpenseCategorySummaryView expenseCategorySummaryView) {
        return new MonthlyExpenseCategorySummaryDTO(
                expenseCategorySummaryView.getExpenseCategory(),
                getBigDecimal(expenseCategorySummaryView.getExpenseTotal())
        );
    }

    private BigDecimal getBigDecimal(Object value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        if (value instanceof BigDecimal) {
            return (BigDecimal) value;
        }
        if (value instanceof Number) {
            return BigDecimal.valueOf(((Number) value).doubleValue());
        }
        return new BigDecimal(value.toString());
    }
}
