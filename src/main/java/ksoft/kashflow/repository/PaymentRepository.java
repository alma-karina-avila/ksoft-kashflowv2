package ksoft.kashflow.repository;

import ksoft.kashflow.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Integer> {
    
    /**
     * Interface para proyectar los datos del resumen de pagos
     */
    interface PaymentSummaryProjection {
        String getPaymentDesc();
        LocalDate getPaymentDate();
        BigDecimal getPaymentTotal();
        Boolean getPaymentPaidUp();
    }
    
    /**
     * Obtiene el resumen de pagos del mes incluyendo todos los pagos (con o sin gastos).
     * Replica la lógica de view_payments pero usando LEFT JOIN para incluir pagos sin gastos.
     */
    @Query(value = """
        SELECT pc.name AS paymentDesc,
               p.paymentdate AS paymentDate,
               COALESCE(SUM(e.total), 0)::numeric(10,2) AS paymentTotal,
               p.paidup AS paymentPaidUp
        FROM payments p
        JOIN paymentscategories pc ON p.id_payment_category = pc.id_payment_category
        LEFT JOIN expenses e ON e.id_payment_category = p.id_payment_category
                            AND e.registrydate >= p.startdate 
                            AND e.registrydate <= p.enddate
        WHERE p.paymentdate >= :startDate
          AND p.paymentdate < :endDate
        GROUP BY pc.name, p.paymentdate, p.paidup, p.id_payment
        ORDER BY p.paymentdate DESC
        """, nativeQuery = true)
    List<PaymentSummaryProjection> findPaymentSummaryByMonth(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}


