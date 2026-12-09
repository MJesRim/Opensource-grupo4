package pe.edu.grupo4.carga.controller;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pe.edu.grupo4.base.repository.*;
import pe.edu.grupo4.carga.entity.Silabo;
import pe.edu.grupo4.carga.repository.SilaboRepository;
import pe.edu.grupo4.shared.exception.RecursoNoEncontradoException;
import java.time.Instant;
import java.util.List;

record SilaboRequest(@NotNull String cicloAcademico,@NotNull Long cursoId,@NotNull Long docenteId,@NotBlank String version,String urlDocumento,String observaciones){}
record SilaboEstadoRequest(@NotNull Silabo.EstadoAprobacion estado,String observaciones){}

@RestController @RequestMapping("/api/v1/silabos") @RequiredArgsConstructor
public class SilaboController {
    private final SilaboRepository silabos;
    private final CursoRepository cursos;
    private final DocenteRepository docentes;

    @GetMapping
    public List<Silabo> listar(@RequestParam(required=false) String ciclo,@RequestParam(required=false) String estado){
        return silabos.findAll().stream().filter(s -> ciclo==null || s.getCicloAcademico().equals(ciclo)).filter(s -> estado==null || s.getEstadoAprobacion().name().equalsIgnoreCase(estado)).toList();
    }
    @PostMapping
    public Silabo crear(@Valid @RequestBody SilaboRequest r){
        var curso=cursos.findById(r.cursoId()).orElseThrow(() -> new RecursoNoEncontradoException("No existe el curso"));
        var docente=docentes.findById(r.docenteId()).orElseThrow(() -> new RecursoNoEncontradoException("No existe el docente"));
        return silabos.save(new Silabo(null,r.cicloAcademico(),curso,docente,r.version(),r.urlDocumento(),Silabo.EstadoAprobacion.PENDIENTE,r.observaciones(),Instant.now()));
    }
    @PutMapping("/{id}/estado")
    public Silabo cambiarEstado(@PathVariable Long id,@Valid @RequestBody SilaboEstadoRequest r){
        Silabo s=silabos.findById(id).orElseThrow(() -> new RecursoNoEncontradoException("No existe el sílabo"));
        s.setEstadoAprobacion(r.estado());s.setObservaciones(r.observaciones());s.setFechaActualizacion(Instant.now());
        return silabos.save(s);
    }
}
