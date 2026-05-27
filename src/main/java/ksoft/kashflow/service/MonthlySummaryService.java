package ksoft.kashflow.service;

import ksoft.kashflow.dto.MonthlySummaryResponse;
import ksoft.kashflow.repository.MonthlySummaryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.YearMonth;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MonthlySummaryService {

    private final MonthlySummaryRepository repository;

    public MonthlySummaryResponse getMonthlySummary(YearMonth month) {
        LocalDate startDate = month.atDay(1);
        LocalDate endDate = month.plusMonths(1).atDay(1);

        return new MonthlySummaryResponse(
                repository.findIncomeSummary(startDate, endDate),
                repository.findPaymentSummary(startDate, endDate),
                repository.findExpensesByCategory(startDate, endDate)
        );
    }
}
