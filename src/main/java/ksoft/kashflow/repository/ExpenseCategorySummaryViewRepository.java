package ksoft.kashflow.repository;

import ksoft.kashflow.entity.ExpenseCategorySummaryView;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ExpenseCategorySummaryViewRepository extends JpaRepository<ExpenseCategorySummaryView, Long> {
    List<ExpenseCategorySummaryView> findByRegistryMonthGreaterThanEqualAndRegistryMonthLessThanOrderByExpenseTotalDesc(
            LocalDate startDate,
            LocalDate endDate
    );
}