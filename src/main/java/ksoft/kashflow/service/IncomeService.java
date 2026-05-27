package ksoft.kashflow.service;

import ksoft.kashflow.dto.IncomeDTO;
import ksoft.kashflow.entity.Income;
import ksoft.kashflow.entity.IncomeCategory;
import ksoft.kashflow.repository.IncomeRepository;
import ksoft.kashflow.repository.IncomeCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class IncomeService {

    private final IncomeRepository repository;
    private final IncomeCategoryRepository incomeCategoryRepository;

    public List<Income> findAll() {
        return repository.findAll();
    }

    public Optional<Income> findById(Integer id) {
        return repository.findById(id);
    }

    public Income save(Income income) {
        return repository.save(income);
    }

    public Income saveFromDTO(IncomeDTO dto) {
        Income income = new Income();
        
        // Buscar y asignar IncomeCategory
        IncomeCategory incomeCategory = incomeCategoryRepository.findById(dto.getIdIncomeCategory())
                .orElseThrow(() -> new RuntimeException("IncomeCategory not found with id: " + dto.getIdIncomeCategory()));
        income.setIncomeCategory(incomeCategory);
        
        // Asignar otros campos
        income.setRegistryDate(dto.getRegistryDate());
        income.setDescription(dto.getDescription());
        income.setTotal(dto.getTotal());
        income.setPaidUp(dto.getPaidUp());
        
        return repository.save(income);
    }

    public Income update(Integer id, Income income) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Income not found with id: " + id);
        }
        income.setIdIncome(id);
        return repository.save(income);
    }

    public Income updateFromDTO(Integer id, IncomeDTO dto) {
        Income income = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Income not found with id: " + id));
        
        // Buscar y asignar IncomeCategory
        IncomeCategory incomeCategory = incomeCategoryRepository.findById(dto.getIdIncomeCategory())
                .orElseThrow(() -> new RuntimeException("IncomeCategory not found with id: " + dto.getIdIncomeCategory()));
        income.setIncomeCategory(incomeCategory);
        
        // Actualizar otros campos
        income.setRegistryDate(dto.getRegistryDate());
        income.setDescription(dto.getDescription());
        income.setTotal(dto.getTotal());
        income.setPaidUp(dto.getPaidUp());
        
        return repository.save(income);
    }

    public void deleteById(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Income not found with id: " + id);
        }
        repository.deleteById(id);
    }
}


