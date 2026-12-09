# Definición de arquitectura

## Propósito y alcance

El sistema sigue una arquitectura cliente-servidor desacoplada. El frontend
presenta la interfaz y consume las operaciones del backend; el backend expone
una API REST, aplica las reglas de negocio y persiste los datos.

El diagrama representa la separación lógica entre componentes. Actualmente, la
funcionalidad implementada se centra en la gestión de cargas académicas y sus
catálogos. Las historias de usuario de disponibilidad, reemplazos y sílabos
describen el alcance de referencia del sistema, no necesariamente
funcionalidades ya disponibles.

![Diagrama de arquitectura cliente-servidor](./diagrama-arch.png)

## Componentes

| Componente | Tecnología | Responsabilidad |
|---|---|---|
| Interfaz web | Angular 22 | Presenta las vistas de carga académica y gestiona la interacción del usuario. |
| Servicios del frontend | Angular `HttpClient` | Consume la API; el interceptor común gestiona errores HTTP. |
| API REST | Spring Boot | Recibe las solicitudes HTTP y expone recursos bajo `/api/v1`. |
| Servicios de dominio | Spring | Ejecuta las operaciones y valida las reglas de negocio. |
| Persistencia | Spring Data JPA | Consulta y guarda entidades en la base de datos. |
| Base de datos | H2 o PostgreSQL | H2 se usa en desarrollo; PostgreSQL, en el perfil de producción. |

## Flujo de una solicitud

1. El usuario realiza una acción en la interfaz Angular.
2. El frontend envía una solicitud HTTP al endpoint correspondiente y, cuando
   aplica, serializa los datos como JSON.
3. El controlador REST valida la entrada y delega la operación al servicio.
4. El servicio aplica las reglas del dominio y utiliza los repositorios para
   consultar o persistir información.
5. El backend devuelve el resultado como JSON o una respuesta de error
   controlada; el frontend actualiza la vista.

## Organización del backend

El backend separa responsabilidades en los siguientes paquetes:

| Paquete | Responsabilidad |
|---|---|
| `carga.controller` | Define los endpoints REST para listar, consultar, crear, actualizar y anular cargas. |
| `carga.dto` | Define los datos de entrada y salida de la API. |
| `carga.service` | Implementa las operaciones y las reglas de negocio. |
| `carga.repository` | Accede a las entidades de carga mediante Spring Data JPA. |
| `carga.entity` | Representa las entidades persistidas del dominio de cargas. |
| `carga.mapper` | Convierte entre entidades y DTO. |
| `shared.controller` | Expone catálogos comunes para la interfaz. |
| `shared.exception` | Centraliza el tratamiento de excepciones de la API. |
| `base.entity` y `base.repository` | Contienen entidades y repositorios compartidos. |

### Validaciones de cargas

Al crear o actualizar una carga, el servicio comprueba que:

- La especialidad del docente sea compatible con la requerida por el curso.
- El horario esté dentro de la disponibilidad del docente para el día y la
  sede seleccionados.
- No exista un cruce de horario con otra carga activa del docente en el mismo
  ciclo académico.
- Si dos cargas consecutivas del docente son en sedes distintas, haya al
  menos 60 minutos para el traslado.
- El total semanal no supere el máximo de horas asignado al docente; si no se
  ha definido un máximo, se aplica el límite predeterminado de 20 horas.

## Comunicación y configuración

La API intercambia solicitudes y respuestas HTTP con contenido JSON. Sus
endpoints están bajo `/api/v1`; la URL base que utiliza el frontend se define
en `frontend/src/environments/environment.ts`.

El perfil `dev` es el predeterminado: utiliza H2 en memoria e inicializa los
datos desde los recursos SQL del backend. El perfil `prod` utiliza PostgreSQL,
lee la conexión de `DB_URL`, `DB_USERNAME` y `DB_PASSWORD`, y valida el esquema
existente sin inicializarlo ni modificarlo automáticamente.

## Límites de responsabilidad

- El frontend gestiona presentación e interacción; no debe duplicar las
  validaciones de negocio como fuente de verdad.
- El backend es responsable de validar las reglas incluso cuando una
  solicitud no proviene de la interfaz web.
- Los DTO mantienen el contrato HTTP separado de las entidades JPA.
- El perfil de producción requiere que el esquema de base de datos se prepare
  antes de iniciar la aplicación.
