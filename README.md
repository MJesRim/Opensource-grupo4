# Sistema de gestión de carga académica y sílabos docentes

Aplicación web para apoyar la programación académica de docentes que dictan
clases en distintas sedes. El repositorio contiene un frontend Angular y una
API REST desarrollada con Spring Boot.

## Estado actual

La funcionalidad implementada permite consultar, registrar, editar y anular
cargas académicas, además de consultar los catálogos que alimentan el
formulario. La API valida la especialidad del docente, su disponibilidad, los
cruces de horario, el tiempo de traslado entre sedes y el máximo de horas
semanales. También incluye consultas de sílabos, gestión de reemplazos y un
reporte agregado de cursos y horas por ciclo, sede y docente.

Las interfaces de referencia de las historias de usuario y los diagramas del
sistema están en [`docs/`](./docs/).

## Tecnologías

| Componente | Tecnología |
|---|---|
| Frontend | Angular 22, TypeScript, RxJS |
| Backend | Java 25, Spring Boot 3.5 |
| Persistencia | Spring Data JPA; H2 en desarrollo y PostgreSQL en producción |
| Contrato de API | REST sobre HTTP, con JSON |

## Requisitos

- Java 25.
- Maven 3.9 o posterior.
- Node.js compatible con Angular 22: `^22.22.3`, `^24.15.0` o `>=26.0.0`.
- npm, incluido con Node.js.
- PostgreSQL 15 o compatible, solo si se ejecuta con el perfil `prod`.
- Chrome o un navegador Chromium compatible para ejecutar las pruebas del
  frontend con Karma.

## Inicio rápido

Inicia el backend en una terminal, desde la raíz del repositorio:

```powershell
cd backend
mvn spring-boot:run
```

El perfil `dev` se activa por defecto y utiliza H2 en memoria con datos de
desarrollo. La API queda disponible en `http://localhost:8080`. La consola de
H2 está en `http://localhost:8080/h2-console` (usuario `sa`, sin contraseña).
La interfaz de Swagger está en `http://localhost:8080/swagger-ui.html`.

En una segunda terminal, inicia el frontend:

```powershell
cd frontend
npm ci
npm start
```

La aplicación web estará en `http://localhost:4200`. La URL base de la API se
configura en [`frontend/src/environments/environment.ts`](./frontend/src/environments/environment.ts).

## Ejecutar con PostgreSQL

1. Crea una base de datos PostgreSQL y prepara sus tablas usando
   [`backend/src/main/resources/schema.sql`](./backend/src/main/resources/schema.sql).
2. Configura las variables de entorno y activa el perfil `prod`:

```powershell
$env:DB_URL = "jdbc:postgresql://localhost:5432/carga_academica"
$env:DB_USERNAME = "postgres"
$env:DB_PASSWORD = "tu-clave-local"
cd backend
mvn spring-boot:run "-Dspring-boot.run.profiles=prod"
```

El perfil `prod` valida el esquema al iniciar y no crea ni modifica tablas
automáticamente. Mantén las credenciales fuera del repositorio.

## API disponible

La API usa el prefijo `/api/v1`.

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/cargas-academicas?ciclo=&sedeId=&docenteId=` | Lista cargas con filtros opcionales |
| `GET` | `/cargas-academicas/{id}` | Obtiene una carga |
| `POST` | `/cargas-academicas` | Registra una carga |
| `PUT` | `/cargas-academicas/{id}` | Actualiza una carga |
| `DELETE` | `/cargas-academicas/{id}` | Anula una carga |
| `GET` | `/catalogos` | Obtiene docentes, cursos, sedes y ciclos |
| `GET` | `/disponibilidades?docenteId=` | Lista disponibilidad docente |
| `POST` | `/disponibilidades` | Registra un bloque de disponibilidad |
| `DELETE` | `/disponibilidades/{id}` | Elimina disponibilidad |
| `GET` | `/reemplazos` | Lista contingencias y reemplazos |
| `POST` | `/reemplazos` | Registra un reemplazo docente |
| `PUT` | `/reemplazos/{id}/confirmar` | Confirma un reemplazo |
| `GET` | `/silabos?ciclo=&estado=` | Lista sílabos con filtros |
| `POST` | `/silabos` | Registra un sílabo |
| `PUT` | `/silabos/{id}/estado` | Cambia el estado de aprobación |
| `GET` | `/reportes/carga-academica?ciclo=&sedeId=&docenteId=` | Resume cursos y horas semanales por ciclo, sede y docente |

Las operaciones de escritura validan los datos de entrada y las reglas de
negocio. Los errores se devuelven en un formato uniforme.

El reporte considera cargas activas. Los filtros de ciclo, sede y docente son
opcionales y se pueden combinar.

## Pruebas

Ejecuta las pruebas del backend desde `backend/`:

```powershell
mvn test
mvn clean verify
```

`mvn clean verify` genera el reporte de JaCoCo en
`backend/target/site/jacoco/index.html` y verifica una cobertura de líneas
mínima de 95 % para `pe.edu.grupo4.carga.service`.

Ejecuta las pruebas del frontend desde `frontend/`:

```powershell
npm test -- --watch=false
```

Karma ejecuta las pruebas en modo headless; asegúrate de tener disponible
Chrome o configura un navegador Chromium compatible.

## Estructura del repositorio

```text
backend/
  src/main/java/pe/edu/grupo4/
    base/       # Entidades y repositorios compartidos
    carga/      # Controladores, DTO, servicios y persistencia de cargas
    reportes/   # Consultas agregadas de carga académica
    shared/     # Catálogos y manejo compartido de errores
  src/main/resources/
    application.yml
    schema.sql
    data.sql
frontend/
  src/app/
    core/       # Modelos, servicios e interceptores
    features/   # Funcionalidades de la interfaz, incluido el módulo de reportes
docs/
  arch/         # Definición y diagrama de arquitectura
  bd/           # Diagrama de base de datos
  hus/          # Historias de usuario de referencia
```

## Documentación

- [Definición de arquitectura](./docs/arch/Definicion-arch.md)
- [Diagrama de arquitectura](./docs/arch/diagrama-arch.png)
- [Modelo de base de datos](./docs/bd/modelado-base-datos.png)

### Historias de usuario de referencia

Historias de usuario:
[H01: disponibilidad](./docs/hus/H01-Gestion-disponibilidad.png),
[H02: nueva asignación](./docs/hus/H02-Nueva-asignacion-carga.png),
[H03: consulta de cargas](./docs/hus/H03-Consulta-filtrado-cargas-academicas.png),
[H04: edición y anulación](./docs/hus/H04-Edicion-y-anulacion-carga-academica.png),
[H05: reemplazos docentes](./docs/hus/H05-Contingencias-reemplazos-docentes.png),
[H06: sílabos](./docs/hus/H06-Gestion-y-aprobacion-silabos.png).
