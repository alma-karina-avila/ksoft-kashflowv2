package ksoft.kashflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import ksoft.kashflow.entity.ExpenseCategory;
import ksoft.kashflow.service.ExpenseCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expense-categories")
@RequiredArgsConstructor
@Tag(name = "Expense Categories", description = "API para gestión de categorías de gastos")
public class ExpenseCategoryController {

    private final ExpenseCategoryService service;

    @Operation(summary = "Obtener todas las categorías de gastos", description = "Retorna una lista de todas las categorías de gastos")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista obtenida exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = ExpenseCategory.class)))
    })
    @GetMapping
    public ResponseEntity<List<ExpenseCategory>> getAllExpenseCategories() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Obtener categoría de gasto por ID", description = "Retorna una categoría de gasto específica por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Categoría encontrada",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = ExpenseCategory.class))),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<ExpenseCategory> getExpenseCategoryById(
            @Parameter(description = "ID de la categoría de gasto") @PathVariable Integer id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear nueva categoría de gasto", description = "Crea una nueva categoría de gasto")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Categoría creada exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = ExpenseCategory.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
    })
    @PostMapping
    public ResponseEntity<ExpenseCategory> createExpenseCategory(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos de la categoría de gasto a crear")
            @RequestBody ExpenseCategory expenseCategory) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(expenseCategory));
    }

    @Operation(summary = "Actualizar categoría de gasto", description = "Actualiza una categoría de gasto existente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Categoría actualizada exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = ExpenseCategory.class))),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<ExpenseCategory> updateExpenseCategory(
            @Parameter(description = "ID de la categoría de gasto") @PathVariable Integer id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos actualizados de la categoría")
            @RequestBody ExpenseCategory expenseCategory) {
        try {
            return ResponseEntity.ok(service.update(id, expenseCategory));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Eliminar categoría de gasto", description = "Elimina una categoría de gasto por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Categoría eliminada exitosamente"),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpenseCategory(
            @Parameter(description = "ID de la categoría de gasto") @PathVariable Integer id) {
        try {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


