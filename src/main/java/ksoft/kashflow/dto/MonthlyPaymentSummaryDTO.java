package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyPaymentSummaryDTO {
    private String paymentDesc;
    private LocalDate paymentDate;
    private BigDecimal paymentTotal;
    private Boolean paymentPaidUp;
}
