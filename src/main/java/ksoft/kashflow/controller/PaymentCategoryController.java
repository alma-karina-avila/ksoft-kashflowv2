package ksoft.kashflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import ksoft.kashflow.entity.PaymentCategory;
import ksoft.kashflow.service.PaymentCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payment-categories")
@RequiredArgsConstructor
@Tag(name = "Payment Categories", description = "API para gestión de categorías de pagos")
public class PaymentCategoryController {

    private final PaymentCategoryService service;

    @Operation(summary = "Obtener todas las categorías de pagos", description = "Retorna una lista de todas las categorías de pagos")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista obtenida exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = PaymentCategory.class)))
    })
    @GetMapping
    public ResponseEntity<List<PaymentCategory>> getAllPaymentCategories() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Obtener categoría de pago por ID", description = "Retorna una categoría de pago específica por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Categoría encontrada",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = PaymentCategory.class))),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<PaymentCategory> getPaymentCategoryById(
            @Parameter(description = "ID de la categoría de pago") @PathVariable Integer id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear nueva categoría de pago", description = "Crea una nueva categoría de pago")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Categoría creada exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = PaymentCategory.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
    })
    @PostMapping
    public ResponseEntity<PaymentCategory> createPaymentCategory(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos de la categoría de pago a crear")
            @RequestBody PaymentCategory paymentCategory) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(paymentCategory));
    }

    @Operation(summary = "Actualizar categoría de pago", description = "Actualiza una categoría de pago existente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Categoría actualizada exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = PaymentCategory.class))),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<PaymentCategory> updatePaymentCategory(
            @Parameter(description = "ID de la categoría de pago") @PathVariable Integer id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos actualizados de la categoría")
            @RequestBody PaymentCategory paymentCategory) {
        try {
            return ResponseEntity.ok(service.update(id, paymentCategory));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Eliminar categoría de pago", description = "Elimina una categoría de pago por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Categoría eliminada exitosamente"),
            @ApiResponse(responseCode = "404", description = "Categoría no encontrada")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaymentCategory(
            @Parameter(description = "ID de la categoría de pago") @PathVariable Integer id) {
        try {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


