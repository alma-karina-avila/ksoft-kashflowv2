package ksoft.kashflow.service;

import ksoft.kashflow.dto.ExpenseDTO;
import ksoft.kashflow.entity.Expense;
import ksoft.kashflow.entity.ExpenseCategory;
import ksoft.kashflow.entity.PaymentCategory;
import ksoft.kashflow.repository.ExpenseRepository;
import ksoft.kashflow.repository.ExpenseCategoryRepository;
import ksoft.kashflow.repository.PaymentCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ExpenseService {

    private final ExpenseRepository repository;
    private final PaymentCategoryRepository paymentCategoryRepository;
    private final ExpenseCategoryRepository expenseCategoryRepository;

    public List<Expense> findAll() {
        System.out.println("Fetching all expenses from the database...");
        return repository.findAll(Sort.by(Sort.Direction.ASC, "registryDate"));
    }

    public Optional<Expense> findById(Integer id) {
        return repository.findById(id);
    }

    public Expense save(Expense expense) {
        return repository.save(expense);
    }

    public Expense saveFromDTO(ExpenseDTO dto) {
        
        Expense expense = new Expense();
        
        PaymentCategory paymentCategory = paymentCategoryRepository.findById(dto.getIdPaymentCategory())
                .orElseThrow(() -> new RuntimeException("PaymentCategory not found with id: " + dto.getIdPaymentCategory()));
        
        expense.setPaymentCategory(paymentCategory);
        
        ExpenseCategory expenseCategory = expenseCategoryRepository.findById(dto.getIdExpenseCategory())
                .orElseThrow(() -> new RuntimeException("ExpenseCategory not found with id: " + dto.getIdExpenseCategory()));
        
        expense.setExpenseCategory(expenseCategory);
        
        expense.setRegistryDate(dto.getRegistryDate());
        expense.setDescription(dto.getDescription());
        expense.setTotal(dto.getTotal());
        expense.setMsi(dto.getMsi());
        expense.setPaidUp(dto.getPaidUp());
        
        return repository.save(expense);
    }

    public Expense update(Integer id, Expense expense) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Expense not found with id: " + id);
        }
        expense.setIdExpense(id);
        return repository.save(expense);
    }

    public Expense updateFromDTO(Integer id, ExpenseDTO dto) {
        Expense expense = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found with id: " + id));
        
        PaymentCategory paymentCategory = paymentCategoryRepository.findById(dto.getIdPaymentCategory())
                .orElseThrow(() -> new RuntimeException("PaymentCategory not found with id: " + dto.getIdPaymentCategory()));
        expense.setPaymentCategory(paymentCategory);
        
        ExpenseCategory expenseCategory = expenseCategoryRepository.findById(dto.getIdExpenseCategory())
                .orElseThrow(() -> new RuntimeException("ExpenseCategory not found with id: " + dto.getIdExpenseCategory()));
        expense.setExpenseCategory(expenseCategory);
        
        expense.setRegistryDate(dto.getRegistryDate());
        expense.setDescription(dto.getDescription());
        expense.setTotal(dto.getTotal());
        expense.setMsi(dto.getMsi());
        expense.setPaidUp(dto.getPaidUp());
        
        return repository.save(expense);
    }

    public void deleteById(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Expense not found with id: " + id);
        }
        repository.deleteById(id);
    }
}


