package ksoft.kashflow.repository;

import ksoft.kashflow.entity.PaymentSummaryView;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface PaymentSummaryViewRepository extends JpaRepository<PaymentSummaryView, Long> {
    List<PaymentSummaryView> findByPaymentDateGreaterThanEqualAndPaymentDateLessThanOrderByPaymentDateDesc(
            LocalDate startDate,
            LocalDate endDate
    );
}