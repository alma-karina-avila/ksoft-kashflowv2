package ksoft.kashflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import ksoft.kashflow.dto.ExpenseDTO;
import ksoft.kashflow.entity.Expense;
import ksoft.kashflow.service.ExpenseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@Tag(name = "Expenses", description = "API para gestión de gastos")
public class ExpenseController {

    private final ExpenseService service;

    @Operation(summary = "Obtener todos los gastos", description = "Retorna una lista de todos los gastos")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista obtenida exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Expense.class)))
    })
    @GetMapping
    public ResponseEntity<List<Expense>> getAllExpenses() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Obtener gasto por ID", description = "Retorna un gasto específico por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Gasto encontrado",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Expense.class))),
            @ApiResponse(responseCode = "404", description = "Gasto no encontrado", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(
            @Parameter(description = "ID del gasto") @PathVariable Integer id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear nuevo gasto", description = "Crea un nuevo gasto")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Gasto creado exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Expense.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
    })
    @PostMapping
    public ResponseEntity<Expense> createExpense(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos del gasto a crear")
            @RequestBody ExpenseDTO expenseDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveFromDTO(expenseDTO));
    }

    @Operation(summary = "Actualizar gasto", description = "Actualiza un gasto existente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Gasto actualizado exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Expense.class))),
            @ApiResponse(responseCode = "404", description = "Gasto no encontrado", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(
            @Parameter(description = "ID del gasto") @PathVariable Integer id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos actualizados del gasto")
            @RequestBody ExpenseDTO expenseDTO) {
        try {
            return ResponseEntity.ok(service.updateFromDTO(id, expenseDTO));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Eliminar gasto", description = "Elimina un gasto por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Gasto eliminado exitosamente"),
            @ApiResponse(responseCode = "404", description = "Gasto no encontrado")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(
            @Parameter(description = "ID del gasto") @PathVariable Integer id) {
        try {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


