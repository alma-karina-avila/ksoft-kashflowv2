package ksoft.kashflow.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "paymentscategories")
@Data
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentCategory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_payment_category")
    private Integer idPaymentCategory;
    
    @Column(name = "name", nullable = false, length = 40)
    private String name;
}


