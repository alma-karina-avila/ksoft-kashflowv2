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
        select row_number() over (order by vp.paymentdate desc, vp.paymentdesc, vp.paymenttotal, vp.paymentpaidup) as id,
               vp.paymentdesc,
               vp.paymentdate,
               vp.paymenttotal,
               vp.paymentpaidup
        from view_payments vp
        """)
public class PaymentSummaryView {

    @Id
    @Column(name = "id")
    private Long id;

    @Column(name = "paymentdesc")
    private String paymentDesc;

    @Column(name = "paymentdate")
    private LocalDate paymentDate;

    @Column(name = "paymenttotal")
    private BigDecimal paymentTotal;

    @Column(name = "paymentpaidup")
    private Boolean paymentPaidUp;
}