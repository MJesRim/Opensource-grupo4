package pe.edu.grupo4.carga.controller;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pe.edu.grupo4.base.entity.Docente;
import pe.edu.grupo4.base.repository.DocenteRepository;
import pe.edu.grupo4.carga.entity.*;
import pe.edu.grupo4.carga.repository.*;
import pe.edu.grupo4.shared.exception.*;
import java.time.LocalDate;
import java.util.List;

record ReemplazoRequest(@NotNull Long cargaId,@NotNull Long docenteReemplazoId,@NotNull LocalDate fecha,@NotNull String motivo){}

@RestController @RequestMapping("/api/v1/reemplazos") @RequiredArgsConstructor
public class ReemplazoController {
    private final ReemplazoContingenciaRepository reemplazos;
    private final CargaAcademicaRepository cargas;
    private final DocenteRepository docentes;

    @GetMapping
    public List<ReemplazoContingencia> listar(){return reemplazos.findAll();}
    @PostMapping
    public ReemplazoContingencia crear(@Valid @RequestBody ReemplazoRequest r){
        CargaAcademica carga=cargas.findById(r.cargaId()).orElseThrow(() -> new RecursoNoEncontradoException("No existe la carga"));
        Docente reemplazo=docentes.findById(r.docenteReemplazoId()).orElseThrow(() -> new RecursoNoEncontradoException("No existe el docente"));
        if(!reemplazo.getEspecialidad().equalsIgnoreCase(carga.getCurso().getEspecialidadRequerida())) throw new ConflictoNegocioException("Especialidad incompatible");
        ReemplazoContingencia x=new ReemplazoContingencia(null,carga,carga.getDocente(),reemplazo,r.fecha(),r.motivo(),ReemplazoContingencia.Estado.REGISTRADO);
        return reemplazos.save(x);
    }
    @PutMapping("/{id}/confirmar")
    public ReemplazoContingencia confirmar(@PathVariable Long id){
        ReemplazoContingencia x=reemplazos.findById(id).orElseThrow(() -> new RecursoNoEncontradoException("No existe el reemplazo"));
        x.setEstado(ReemplazoContingencia.Estado.CONFIRMADO);
        return reemplazos.save(x);
    }
}
