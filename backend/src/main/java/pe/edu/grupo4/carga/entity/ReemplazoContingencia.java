package pe.edu.grupo4.carga.entity;
import jakarta.persistence.*;
import lombok.*;
import pe.edu.grupo4.base.entity.Docente;
import java.time.LocalDate;

@Entity @Table(name="reemplazos_contingencia")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ReemplazoContingencia {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false) @JoinColumn(name="carga_id") private CargaAcademica carga;
    @ManyToOne(optional=false) @JoinColumn(name="docente_original_id") private Docente docenteOriginal;
    @ManyToOne(optional=false) @JoinColumn(name="docente_reemplazo_id") private Docente docenteReemplazo;
    @Column(nullable=false) private LocalDate fecha;
    @Column(nullable=false) private String motivo;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private Estado estado=Estado.REGISTRADO;
    public enum Estado { REGISTRADO, CONFIRMADO, DESCARTADO }
}
