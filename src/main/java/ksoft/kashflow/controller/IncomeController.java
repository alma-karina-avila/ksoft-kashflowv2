package ksoft.kashflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import ksoft.kashflow.dto.IncomeDTO;
import ksoft.kashflow.entity.Income;
import ksoft.kashflow.service.IncomeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incomes")
@RequiredArgsConstructor
@Tag(name = "Incomes", description = "API para gestión de ingresos")
public class IncomeController {

    private final IncomeService service;

    @Operation(summary = "Obtener todos los ingresos", description = "Retorna una lista de todos los ingresos")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista obtenida exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Income.class)))
    })
    @GetMapping
    public ResponseEntity<List<Income>> getAllIncomes() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Obtener ingreso por ID", description = "Retorna un ingreso específico por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Ingreso encontrado",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Income.class))),
            @ApiResponse(responseCode = "404", description = "Ingreso no encontrado", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<Income> getIncomeById(
            @Parameter(description = "ID del ingreso") @PathVariable Integer id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear nuevo ingreso", description = "Crea un nuevo ingreso")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Ingreso creado exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Income.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
    })
    @PostMapping
    public ResponseEntity<Income> createIncome(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos del ingreso a crear")
            @RequestBody IncomeDTO incomeDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveFromDTO(incomeDTO));
    }

    @Operation(summary = "Actualizar ingreso", description = "Actualiza un ingreso existente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Ingreso actualizado exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Income.class))),
            @ApiResponse(responseCode = "404", description = "Ingreso no encontrado", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<Income> updateIncome(
            @Parameter(description = "ID del ingreso") @PathVariable Integer id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(description = "Datos actualizados del ingreso")
            @RequestBody IncomeDTO incomeDTO) {
        try {
            return ResponseEntity.ok(service.updateFromDTO(id, incomeDTO));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Eliminar ingreso", description = "Elimina un ingreso por su ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Ingreso eliminado exitosamente"),
            @ApiResponse(responseCode = "404", description = "Ingreso no encontrado")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIncome(
            @Parameter(description = "ID del ingreso") @PathVariable Integer id) {
        try {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


