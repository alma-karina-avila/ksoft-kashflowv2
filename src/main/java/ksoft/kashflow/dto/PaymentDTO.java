package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDTO {
    private Integer idPayment;
    private Integer idPaymentCategory;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate paymentDate;
    private Boolean paidUp;
}


