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
        select row_number() over (order by vi.incomedate desc, vi.incomedesc, vi.incometotal) as id,
               vi.incomedesc,
               vi.incomedate,
               vi.incometotal
        from view_incomes vi
        """)
public class IncomeSummaryView {

    @Id
    @Column(name = "id")
    private Long id;

    @Column(name = "incomedesc")
    private String incomeDesc;

    @Column(name = "incomedate")
    private LocalDate incomeDate;

    @Column(name = "incometotal")
    private BigDecimal incomeTotal;
}