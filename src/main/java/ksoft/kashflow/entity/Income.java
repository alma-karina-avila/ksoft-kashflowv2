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
@Table(name = "incomes")
@Data
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Income {
    
    /**
     * 
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_income")
    private Integer idIncome;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_income_category", nullable = false, referencedColumnName = "id_income_category")
    private IncomeCategory incomeCategory;
    
    @Column(name = "registrydate", nullable = false)
    private LocalDate registryDate;
    
    @Column(name = "description", nullable = false, length = 50)
    private String description;
    
    @Column(name = "total", nullable = false, precision = 10, scale = 2)
    private BigDecimal total;
    
    @Column(name = "paidup", nullable = false)
    private Boolean paidUp;
}


