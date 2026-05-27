package ksoft.kashflow.repository;

import ksoft.kashflow.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Integer> {
    
    @Query("""
        SELECT COALESCE(CAST(SUM(e.total) AS java.math.BigDecimal), 0)
        FROM Expense e
        WHERE e.paymentCategory.idPaymentCategory = :paymentCategoryId
        AND e.registryDate >= :startDate
        AND e.registryDate <= :endDate
        """)
    BigDecimal sumTotalByPaymentCategoryAndDateRange(
            @Param("paymentCategoryId") Integer paymentCategoryId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}


