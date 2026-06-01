package ksoft.kashflow.service;

import ksoft.kashflow.dto.PaymentDTO;
import ksoft.kashflow.entity.Payment;
import ksoft.kashflow.entity.PaymentCategory;
import ksoft.kashflow.repository.PaymentRepository;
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
public class PaymentService {

    private final PaymentRepository repository;
    private final PaymentCategoryRepository paymentCategoryRepository;

    public List<Payment> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "paymentDate"));
    }

    public Optional<Payment> findById(Integer id) {
        return repository.findById(id);
    }

    public Payment save(Payment payment) {
        return repository.save(payment);
    }

    public Payment update(Integer id, Payment payment) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Payment not found with id: " + id);
        }
        payment.setIdPayment(id);
        return repository.save(payment);
    }

    public void deleteById(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Payment not found with id: " + id);
        }
        repository.deleteById(id);
    }

    public Payment saveFromDTO(PaymentDTO dto) {
        PaymentCategory category = paymentCategoryRepository.findById(dto.getIdPaymentCategory())
                .orElseThrow(() -> new RuntimeException("PaymentCategory not found with id: " + dto.getIdPaymentCategory()));
        
        Payment payment = new Payment();
        payment.setPaymentCategory(category);
        payment.setStartDate(dto.getStartDate());
        payment.setEndDate(dto.getEndDate());
        payment.setPaymentDate(dto.getPaymentDate());
        payment.setPaidUp(dto.getPaidUp());
        
        return repository.save(payment);
    }

    public Payment updateFromDTO(Integer id, PaymentDTO dto) {
        Payment payment = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        
        PaymentCategory category = paymentCategoryRepository.findById(dto.getIdPaymentCategory())
                .orElseThrow(() -> new RuntimeException("PaymentCategory not found with id: " + dto.getIdPaymentCategory()));
        
        payment.setPaymentCategory(category);
        payment.setStartDate(dto.getStartDate());
        payment.setEndDate(dto.getEndDate());
        payment.setPaymentDate(dto.getPaymentDate());
        payment.setPaidUp(dto.getPaidUp());
        
        return repository.save(payment);
    }
}


