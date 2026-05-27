package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyExpenseCategorySummaryDTO {
    private String expenseCategory;
    private BigDecimal expenseTotal;
}
