package ksoft.kashflow.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "expenses")
@Data
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Expense {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_expense")
    private Integer idExpense;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_payment_category", nullable = false, referencedColumnName = "id_payment_category")
    private PaymentCategory paymentCategory;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_expense_category", nullable = false, referencedColumnName = "id_expense_category")
    private ExpenseCategory expenseCategory;
    
    @Column(name = "registrydate", nullable = false)
    private LocalDate registryDate;
    
    @Column(name = "description", nullable = false, length = 50)
    private String description;
    
    @Column(name = "total", nullable = false, precision = 10, scale = 2)
    private BigDecimal total;
    
    @Column(name = "msi", nullable = false)
    private Integer msi = 1;
    
    @Column(name = "paidup", nullable = false)
    private Boolean paidUp;
}


