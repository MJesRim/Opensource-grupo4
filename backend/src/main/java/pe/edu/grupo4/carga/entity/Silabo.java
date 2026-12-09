package pe.edu.grupo4.carga.entity;
import jakarta.persistence.*;
import lombok.*;
import pe.edu.grupo4.base.entity.*;
import java.time.Instant;

@Entity @Table(name="silabos")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Silabo {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(name="ciclo_academico",nullable=false) private String cicloAcademico;
    @ManyToOne(optional=false) @JoinColumn(name="curso_id") private Curso curso;
    @ManyToOne(optional=false) @JoinColumn(name="docente_id") private Docente docente;
    @Column(nullable=false) private String version;
    @Column(name="url_documento") private String urlDocumento;
    @Enumerated(EnumType.STRING) @Column(name="estado_aprobacion",nullable=false) private EstadoAprobacion estadoAprobacion=EstadoAprobacion.PENDIENTE;
    @Column(columnDefinition="TEXT") private String observaciones;
    @Column(name="fecha_actualizacion",nullable=false) private Instant fechaActualizacion=Instant.now();
    public enum EstadoAprobacion { PENDIENTE, OBSERVADO, APROBADO }
}
