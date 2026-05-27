package ksoft.kashflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import ksoft.kashflow.dto.MonthlySummaryResponse;
import ksoft.kashflow.service.MonthlySummaryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.YearMonth;
import java.time.format.DateTimeParseException;

@RestController
@RequestMapping("/api/monthly-summary")
@RequiredArgsConstructor
@Tag(name = "Monthly Summary", description = "Resumen mensual por mes")
public class MonthlySummaryController {

    private final MonthlySummaryService service;

    @Operation(summary = "Obtener resumen mensual", description = "Retorna un resumen de ingresos, pagos y gastos por categoria")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Resumen obtenido exitosamente",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = MonthlySummaryResponse.class))),
            @ApiResponse(responseCode = "400", description = "Parametro de mes invalido", content = @Content)
    })
    @GetMapping
    public ResponseEntity<MonthlySummaryResponse> getMonthlySummary(
            @Parameter(description = "Mes en formato YYYY-MM")
            @RequestParam(required = false) String month) {
        try {
            YearMonth targetMonth = (month == null || month.isBlank())
                    ? YearMonth.now()
                    : YearMonth.parse(month);
            return ResponseEntity.ok(service.getMonthlySummary(targetMonth));
        } catch (DateTimeParseException ex) {
            return ResponseEntity.badRequest().build();
        }
    }
}
