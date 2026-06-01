package ksoft.kashflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * DTO (Data Transfer Object) for the Expense entity. This class is used to transfer data between different layers of the application, such as from the database to the service layer or from the service layer to the presentation layer.
 * It contains fields that correspond to the columns in the Expense table in the database, along with appropriate data types. The class is annotated with Lombok annotations to automatically generate boilerplate code such as getters, setters, constructors, and toString methods.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExpenseDTO {
    /**
     * id_expense INT PRIMARY KEY AUTO_INCREMENT,
    */
    private Integer idExpense;
    /**
     * id_payment_category INT,
     */
    private Integer idPaymentCategory;
    /**
     * id_expense_category INT,
     */
    private Integer idExpenseCategory;
    /**
     * registry_date DATE,
     */
    private LocalDate registryDate;
    /**
     * description VARCHAR(255),
     */
    private String description;
    /**
    * total NUMERIC(10,2),
     */
    private BigDecimal total;
    /**
     * msi INT,
     */
    private Integer msi;
    /**
     * paid_up BOOLEAN,
     */
    private Boolean paidUp;
}


