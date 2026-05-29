package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class IncomeDTO {
    private Integer idIncome;
    private Integer idIncomeCategory;
    private LocalDate registryDate;
    private String description;
    private BigDecimal total;
    private Boolean paidUp;
}


