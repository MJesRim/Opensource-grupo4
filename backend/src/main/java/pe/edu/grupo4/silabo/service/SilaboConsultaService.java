package pe.edu.grupo4.silabo.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.grupo4.silabo.dto.SilaboEstadoResponse;
import pe.edu.grupo4.silabo.entity.Silabo;
import pe.edu.grupo4.silabo.entity.Silabo.EstadoSilabo;
import pe.edu.grupo4.silabo.repository.SilaboRepository;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SilaboConsultaService {
    private final SilaboRepository silabos;

    public List<SilaboEstadoResponse> consultar(String ciclo, EstadoSilabo estado) {
        List<Silabo> registros = ciclo == null || ciclo.isBlank()
                ? silabos.findAll()
                : silabos.findByCicloAcademico(ciclo);

        return registros.stream()
                .filter(s -> estado == null || s.getEstado() == estado)
                .sorted(Comparator.comparing(Silabo::getCicloAcademico)
                        .thenComparing(s -> s.getCurso().getNombre())
                        .thenComparing(s -> s.getDocente().getApellidos()))
                .map(this::aRespuesta)
                .toList();
    }

    private SilaboEstadoResponse aRespuesta(Silabo silabo) {
        return new SilaboEstadoResponse(silabo.getId(), silabo.getCicloAcademico(),
                silabo.getCurso().getId(), silabo.getCurso().getNombre(),
                silabo.getDocente().getId(), silabo.getDocente().getNombreCompleto(),
                silabo.getEstado(), silabo.getObservaciones(), silabo.getActualizadoEn());
    }
}
