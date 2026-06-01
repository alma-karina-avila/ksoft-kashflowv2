package ksoft.kashflow.service;

import ksoft.kashflow.entity.IncomeCategory;
import ksoft.kashflow.repository.IncomeCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class IncomeCategoryService {

    private final IncomeCategoryRepository repository;

    public List<IncomeCategory> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "name"));
    }

    public Optional<IncomeCategory> findById(Integer id) {
        return repository.findById(id);
    }

    public IncomeCategory save(IncomeCategory incomeCategory) {
        return repository.save(incomeCategory);
    }

    public IncomeCategory update(Integer id, IncomeCategory incomeCategory) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("IncomeCategory not found with id: " + id);
        }
        incomeCategory.setIdIncomeCategory(id);
        return repository.save(incomeCategory);
    }

    public void deleteById(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("IncomeCategory not found with id: " + id);
        }
        repository.deleteById(id);
    }
}


