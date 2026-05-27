package ksoft.kashflow.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "incomecategories")
@Data
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class IncomeCategory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_income_category")
    private Integer idIncomeCategory;
    
    @Column(name = "name", nullable = false, length = 40)
    private String name;
}


