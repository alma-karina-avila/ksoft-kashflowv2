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
        return repository.findAll();
    }

    public Optional<Expense> findById(Integer id) {
        return repository.findById(id);
    }

    public Expense save(Expense expense) {
        return repository.save(expense);
    }

    public Expense saveFromDTO(ExpenseDTO dto) {
        System.out.println("=== ExpenseService.saveFromDTO ===");
        System.out.println("DTO received: " + dto);
        System.out.println("idPaymentCategory: " + dto.getIdPaymentCategory());
        System.out.println("idExpenseCategory: " + dto.getIdExpenseCategory());
        
        Expense expense = new Expense();
        
        // Buscar y asignar PaymentCategory
        PaymentCategory paymentCategory = paymentCategoryRepository.findById(dto.getIdPaymentCategory())
                .orElseThrow(() -> new RuntimeException("PaymentCategory not found with id: " + dto.getIdPaymentCategory()));
        System.out.println("PaymentCategory found: " + paymentCategory);
        expense.setPaymentCategory(paymentCategory);
        
        // Buscar y asignar ExpenseCategory
        ExpenseCategory expenseCategory = expenseCategoryRepository.findById(dto.getIdExpenseCategory())
                .orElseThrow(() -> new RuntimeException("ExpenseCategory not found with id: " + dto.getIdExpenseCategory()));
        System.out.println("ExpenseCategory found: " + expenseCategory);
        expense.setExpenseCategory(expenseCategory);
        
        // Asignar otros campos
        expense.setRegistryDate(dto.getRegistryDate());
        expense.setDescription(dto.getDescription());
        expense.setTotal(dto.getTotal());
        expense.setMsi(dto.getMsi());
        expense.setPaidUp(dto.getPaidUp());
        
        System.out.println("Expense before save: " + expense);
        System.out.println("Expense.paymentCategory: " + expense.getPaymentCategory());
        System.out.println("Expense.expenseCategory: " + expense.getExpenseCategory());
        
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
        
        // Buscar y asignar PaymentCategory
        PaymentCategory paymentCategory = paymentCategoryRepository.findById(dto.getIdPaymentCategory())
                .orElseThrow(() -> new RuntimeException("PaymentCategory not found with id: " + dto.getIdPaymentCategory()));
        expense.setPaymentCategory(paymentCategory);
        
        // Buscar y asignar ExpenseCategory
        ExpenseCategory expenseCategory = expenseCategoryRepository.findById(dto.getIdExpenseCategory())
                .orElseThrow(() -> new RuntimeException("ExpenseCategory not found with id: " + dto.getIdExpenseCategory()));
        expense.setExpenseCategory(expenseCategory);
        
        // Actualizar otros campos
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


