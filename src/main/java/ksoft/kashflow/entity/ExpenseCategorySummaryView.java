package ksoft.kashflow.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Immutable;
import org.hibernate.annotations.Subselect;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Immutable
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Subselect("""
        select row_number() over (order by vec.registrymonth desc, vec.expensetotal desc, vec.expensecategory) as id,
               vec.registrymonth,
               vec.expensecategory,
               vec.expensetotal
        from view_expensesbycategories vec
        """)
public class ExpenseCategorySummaryView {

    @Id
    @Column(name = "id")
    private Long id;

    @Column(name = "registrymonth")
    private LocalDate registryMonth;

    @Column(name = "expensecategory")
    private String expenseCategory;

    @Column(name = "expensetotal")
    private BigDecimal expenseTotal;
}