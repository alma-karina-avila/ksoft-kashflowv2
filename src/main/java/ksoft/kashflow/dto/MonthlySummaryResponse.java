package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MonthlySummaryResponse {
    private List<MonthlyIncomeSummaryDTO> incomes;
    private List<MonthlyPaymentSummaryDTO> payments;
    private List<MonthlyExpenseCategorySummaryDTO> expensesByCategory;
}
