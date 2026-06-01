package ksoft.kashflow.service;

import ksoft.kashflow.entity.PaymentCategory;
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
public class PaymentCategoryService {

    private final PaymentCategoryRepository repository;

    public List<PaymentCategory> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "name"));
    }

    public Optional<PaymentCategory> findById(Integer id) {
        return repository.findById(id);
    }

    public PaymentCategory save(PaymentCategory paymentCategory) {
        return repository.save(paymentCategory);
    }

    public PaymentCategory update(Integer id, PaymentCategory paymentCategory) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("PaymentCategory not found with id: " + id);
        }
        paymentCategory.setIdPaymentCategory(id);
        return repository.save(paymentCategory);
    }

    public void deleteById(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("PaymentCategory not found with id: " + id);
        }
        repository.deleteById(id);
    }
}


