package ksoft.kashflow.service;

import ksoft.kashflow.entity.ExpenseCategory;
import ksoft.kashflow.repository.ExpenseCategoryRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ExpenseCategoryService {

    private final ExpenseCategoryRepository repository;

    public List<ExpenseCategory> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "name"));
    }

    public Optional<ExpenseCategory> findById(Integer id) {
        return repository.findById(id);
    }

    public ExpenseCategory save(ExpenseCategory expenseCategory) {
        return repository.save(expenseCategory);
    }

    public ExpenseCategory update(Integer id, ExpenseCategory expenseCategory) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("ExpenseCategory not found with id: " + id);
        }
        expenseCategory.setIdExpenseCategory(id);
        return repository.save(expenseCategory);
    }

    public void deleteById(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("ExpenseCategory not found with id: " + id);
        }
        repository.deleteById(id);
    }
}


