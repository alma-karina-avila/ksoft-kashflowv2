package ksoft.kashflow.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "payments")
@Data
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Payment {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_payment")
    private Integer idPayment;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_payment_category", referencedColumnName = "id_payment_category", nullable = false)
    private PaymentCategory paymentCategory;
    
    @Column(name = "startdate", nullable = false)
    private LocalDate startDate;
    
    @Column(name = "enddate", nullable = false)
    private LocalDate endDate;
    
    @Column(name = "paymentdate", nullable = false)
    private LocalDate paymentDate;
    
    @Column(name = "paidup", nullable = false)
    private Boolean paidUp;
}


