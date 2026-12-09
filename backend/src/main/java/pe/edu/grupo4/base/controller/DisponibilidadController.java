package pe.edu.grupo4.base.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pe.edu.grupo4.base.entity.*;
import pe.edu.grupo4.base.repository.*;
import pe.edu.grupo4.shared.exception.RecursoNoEncontradoException;

import java.time.*;
import java.util.*;

record DisponibilidadRequest(@NotNull Long docenteId,@NotNull DayOfWeek diaSemana,@NotNull LocalTime horaInicio,@NotNull LocalTime horaFin,@NotNull Long sedeId){}
record DisponibilidadResponse(Long id,Long docenteId,String docente,DayOfWeek diaSemana,LocalTime horaInicio,LocalTime horaFin,Long sedeId,String sede){}

@RestController
@RequestMapping("/api/v1/disponibilidades")
@RequiredArgsConstructor
public class DisponibilidadController {
    private final DisponibilidadDocenteRepository disponibilidades;
    private final DocenteRepository docentes;
    private final SedeRepository sedes;

    @GetMapping
    public List<DisponibilidadResponse> listar(@RequestParam(required=false) Long docenteId) {
        return disponibilidades.findAll().stream()
            .filter(v -> docenteId == null || v.getDocente().getId().equals(docenteId))
            .map(this::toResponse).toList();
    }

    @PostMapping
    public DisponibilidadResponse crear(@Valid @RequestBody DisponibilidadRequest r) {
        if (!r.horaFin().isAfter(r.horaInicio())) throw new IllegalArgumentException("La hora fin debe ser posterior a la hora inicio");
        Docente docente=docentes.findById(r.docenteId()).orElseThrow(() -> new RecursoNoEncontradoException("No existe el docente"));
        Sede sede=sedes.findById(r.sedeId()).orElseThrow(() -> new RecursoNoEncontradoException("No existe la sede"));
        DisponibilidadDocente v=new DisponibilidadDocente(null,docente,r.diaSemana(),r.horaInicio(),r.horaFin(),sede);
        return toResponse(disponibilidades.save(v));
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        DisponibilidadDocente v=disponibilidades.findById(id).orElseThrow(() -> new RecursoNoEncontradoException("No existe la disponibilidad"));
        disponibilidades.delete(v);
    }

    private DisponibilidadResponse toResponse(DisponibilidadDocente v) {
        return new DisponibilidadResponse(v.getId(),v.getDocente().getId(),v.getDocente().getNombreCompleto(),v.getDiaSemana(),v.getHoraInicio(),v.getHoraFin(),v.getSede().getId(),v.getSede().getNombre());
    }
}
