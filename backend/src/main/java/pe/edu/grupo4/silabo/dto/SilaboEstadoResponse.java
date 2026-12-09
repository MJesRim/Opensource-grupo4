package pe.edu.grupo4.silabo.dto;

import pe.edu.grupo4.silabo.entity.Silabo.EstadoSilabo;

import java.time.LocalDateTime;

public record SilaboEstadoResponse(
        Long id,
        String cicloAcademico,
        Long cursoId,
        String curso,
        Long docenteId,
        String docente,
        EstadoSilabo estado,
        String observaciones,
        LocalDateTime actualizadoEn) {}
