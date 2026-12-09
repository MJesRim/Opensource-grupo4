package pe.edu.grupo4.silabo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import pe.edu.grupo4.base.entity.Curso;
import pe.edu.grupo4.base.entity.Docente;

import java.time.LocalDateTime;

@Entity
@Table(name = "silabos")
@Getter
@Setter
@NoArgsConstructor
public class Silabo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "ciclo_academico", nullable = false, length = 20)
    private String cicloAcademico;

    @ManyToOne(optional = false)
    @JoinColumn(name = "curso_id", nullable = false)
    private Curso curso;

    @ManyToOne(optional = false)
    @JoinColumn(name = "docente_id", nullable = false)
    private Docente docente;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private EstadoSilabo estado;

    @Column(length = 1000)
    private String observaciones;

    @Column(name = "actualizado_en", nullable = false)
    private LocalDateTime actualizadoEn;

    public enum EstadoSilabo { PENDIENTE, OBSERVADO, APROBADO }
}
