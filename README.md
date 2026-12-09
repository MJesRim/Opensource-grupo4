# Sistema de Gestión de Carga Académica y Sílabos Docentes

Proyecto del curso IS303 – Open Source Software (UPC), para apoyar la programación académica de docentes que dictan clases en distintas sedes.

## Estructura

```text
backend/
  pom.xml
  src/main/java/pe/edu/grupo4/
    Aplicacion.java
    base/{entity,repository}/
    carga/{controller,dto,entity,mapper,repository,service}/
    reportes/{controller,dto,service}/
    silabo/{controller,dto,entity,repository,service}/
    shared/{controller,exception}/
  src/main/resources/
    application.yml
    schema.sql
    data.sql
frontend/
  src/app/{core,features}/
```

La estructura se completará progresivamente. Los módulos de consultas,
reportes, reemplazos e implementación de sílabos quedan a cargo de sus
responsables, según `PENDIENTES.md`.

## Requisitos

- Java 25 (LTS)
- Maven 3.9 o superior
- Para producción: PostgreSQL 15 o compatible
- Para ejecutar el frontend: Node.js 20.11+ y npm

## Ejecutar backend en desarrollo

Desde PowerShell, ejecuta desde la carpeta `backend`:

```powershell
cd backend
mvn spring-boot:run
```

Por defecto se activa el perfil `dev` con H2 en memoria
(`jdbc:h2:mem:carga_academica`). La consola H2 se habilita en
`http://localhost:8080/h2-console`; Swagger UI está en
`http://localhost:8080/swagger-ui.html`.

## Ejecutar con PostgreSQL

Configura `DB_URL`, `DB_USERNAME` y `DB_PASSWORD` en el entorno. En Windows
PowerShell, por ejemplo:

```powershell
$env:DB_URL = "jdbc:postgresql://localhost:5432/carga_academica"
$env:DB_USERNAME = "postgres"
$env:DB_PASSWORD = "tu-clave-local"
mvn spring-boot:run "-Dspring-boot.run.profiles=prod"
```

El perfil `prod` valida el esquema existente y no crea ni modifica tablas
automáticamente. En una instalación nueva, prepara el esquema con
`src/main/resources/schema.sql` antes de iniciar la aplicación.

## Endpoints disponibles

| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/v1/cargas-academicas?ciclo=&sedeId=&docenteId=` | Consulta cargas |
| GET | `/api/v1/cargas-academicas/{id}` | Consulta una carga |
| POST | `/api/v1/cargas-academicas` | Registra una carga |
| PUT | `/api/v1/cargas-academicas/{id}` | Edita una carga |
| DELETE | `/api/v1/cargas-academicas/{id}` | Anula una carga |
| GET | `/api/v1/catalogos` | Opciones para el formulario |
| GET | `/api/v1/reportes/carga-academica?ciclo=&sedeId=&docenteId=` | Resumen de cursos y horas semanales por ciclo, sede y docente |
| GET | `/api/v1/silabos?ciclo=&estado=` | Consulta de estado y observaciones de sílabos |

Los errores de negocio devuelven una respuesta uniforme con timestamp, estado,
error, mensaje y ruta.

El reporte agrupa las cargas activas por ciclo, sede y docente e informa la
cantidad de cursos y la suma de horas semanales. Los filtros son opcionales y
se pueden combinar.

La consulta de sílabos permite filtrar por ciclo y por estado (`PENDIENTE`,
`OBSERVADO` o `APROBADO`). La respuesta incluye curso, docente, observaciones y
fecha de actualización. El esquema de producción también debe prepararse con
la tabla `silabos` definida en `src/main/resources/schema.sql`.

## Pruebas y cobertura

Ejecuta estos comandos desde `backend/`:

```powershell
mvn test
mvn clean verify
```

JaCoCo genera el reporte en `target/site/jacoco/index.html` y verifica una
cobertura de líneas mínima de 95% para `pe.edu.grupo4.carga.service`.

## Frontend

```powershell
cd frontend
npm install
npm start
```

La URL base de la API se configura en `src/environments/environment.ts`.

## Flujo de trabajo del equipo

- Cada integrante trabaja en su rama `feature/<usuario>`; para Johan se mantiene
  `feature/jojanms`.
- Enviar Pull Requests a la rama de integración acordada por el equipo.
- Mantener cada PR enfocado en una tarea, incluir pruebas y describir cómo
  validar el cambio.
- Revisar y aprobar los PR antes de integrarlos. No subir credenciales ni datos
  personales reales.

## Supuestos

- H2 se utiliza para desarrollo y pruebas; PostgreSQL se configura mediante el
  perfil `prod`.
- La raíz de Maven es `backend/`.
