package pe.edu.grupo4.silabo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.grupo4.silabo.entity.Silabo;

import java.util.List;

public interface SilaboRepository extends JpaRepository<Silabo, Long> {
    List<Silabo> findByCicloAcademico(String cicloAcademico);
}
