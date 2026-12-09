package pe.edu.grupo4.silabo.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import pe.edu.grupo4.silabo.dto.SilaboEstadoResponse;
import pe.edu.grupo4.silabo.entity.Silabo.EstadoSilabo;
import pe.edu.grupo4.silabo.service.SilaboConsultaService;

import java.util.List;

@RestController
@RequestMapping("/api/v1/silabos")
@RequiredArgsConstructor
public class SilaboConsultaController {
    private final SilaboConsultaService consulta;

    @GetMapping
    public List<SilaboEstadoResponse> consultar(
            @RequestParam(required = false) String ciclo,
            @RequestParam(required = false) EstadoSilabo estado) {
        return consulta.consultar(ciclo, estado);
    }
}
