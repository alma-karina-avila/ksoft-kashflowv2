package ksoft.kashflow.repository;

import ksoft.kashflow.entity.IncomeSummaryView;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface IncomeSummaryViewRepository extends JpaRepository<IncomeSummaryView, Long> {
    List<IncomeSummaryView> findByIncomeDateGreaterThanEqualAndIncomeDateLessThanOrderByIncomeDateDesc(
            LocalDate startDate,
            LocalDate endDate
    );
}