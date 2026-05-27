package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyIncomeSummaryDTO {
    private String incomeDesc;
    private LocalDate incomeDate;
    private BigDecimal incomeTotal;
}
