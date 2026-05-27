package ksoft.kashflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import ksoft.kashflow.entity.IncomeCategory;
import ksoft.kashflow.service.IncomeCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/income-categories")
@RequiredArgsConstructor
@Tag(name = "Income Categories", description = "API para gestión de categorías de ingresos")
public class IncomeCategoryController {

    private final IncomeCategoryService service;

    @Operation(summary = "Obtener todas las categorías de ingresos", description = "Retorna una lista de todas las categorías de ingresos")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista obtenida exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = IncomeCategory.class)))
    })
    @GetMapping
    public ResponseEntity<List<IncomeCategory>> getAllIncomeCategories() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Obtener categoría de ingreso por ID", description = "Retorna una categoría de ingreso específica por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Categoría encontrada",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = IncomeCategory.class))),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<IncomeCategory> getIncomeCategoryById(
            @Parameter(description = "ID de la categoría de ingreso") @PathVariable Integer id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear nueva categoría de ingreso", description = "Crea una nueva categoría de ingreso")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Categoría creada exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = IncomeCategory.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
    })
    @PostMapping
    public ResponseEntity<IncomeCategory> createIncomeCategory(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos de la categoría de ingreso a crear")
            @RequestBody IncomeCategory incomeCategory) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(incomeCategory));
    }

    @Operation(summary = "Actualizar categoría de ingreso", description = "Actualiza una categoría de ingreso existente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Categoría actualizada exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = IncomeCategory.class))),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<IncomeCategory> updateIncomeCategory(
            @Parameter(description = "ID de la categoría de ingreso") @PathVariable Integer id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos actualizados de la categoría")
            @RequestBody IncomeCategory incomeCategory) {
        try {
            return ResponseEntity.ok(service.update(id, incomeCategory));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Eliminar categoría de ingreso", description = "Elimina una categoría de ingreso por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Categoría eliminada exitosamente"),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIncomeCategory(
            @Parameter(description = "ID de la categoría de ingreso") @PathVariable Integer id) {
        try {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


