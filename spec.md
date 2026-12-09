# Especificacion de lo que se tiene que hacer

## Stack

- Frontend: angular 22
- Backend: spring boot, java 25

## Historias de usuario

Las siguientes historias describen las pantallas de referencia que se deben
implementar en el frontend Angular, junto con las API correspondientes en el
backend Spring Boot.

### H01. Gestión de disponibilidad docente

![Imagen de referencia de H01: gestión de disponibilidad docente](./docs/hus/H01-Gestion-disponibilidad.png)

### H02. Nueva asignación de carga

![Imagen de referencia de H02: nueva asignación de carga](./docs/hus/H02-Nueva-asignacion-carga.png)

### H03. Consulta y filtrado de cargas académicas

![Imagen de referencia de H03: consulta y filtrado de cargas académicas](./docs/hus/H03-Consulta-filtrado-cargas-academicas.png)

### H04. Edición y anulación de carga académica

![Imagen de referencia de H04: edición y anulación de carga académica](./docs/hus/H04-Edicion-y-anulacion-carga-academica.png)

### H05. Contingencias y reemplazos docentes

![Imagen de referencia de H05: contingencias y reemplazos docentes](./docs/hus/H05-Contingencias-reemplazos-docentes.png)

### H06. Gestión y aprobación de sílabos

![Imagen de referencia de H06: gestión y aprobación de sílabos](./docs/hus/H06-Gestion-y-aprobacion-silabos.png)

## Base de datos

Revisa el diagrama entidad-relación de [`docs/bd`](./docs/bd/). Verifica que
respalde las interfaces y ajusta el modelo si es necesario.

## Arquitectura

Consulta la definición y el diagrama de [`docs/arch`](./docs/arch/) para
entender el flujo y la relación entre el frontend y el backend del repositorio.

## Calidad y diseño

- Sigue los patrones existentes y revisa el código antes de agregar nuevas
  funcionalidades.
- Añade pruebas unitarias para frontend y backend, procurando una cobertura
  cercana al 100 % y manteniendo la calidad del código.
- Mejora la presentación del frontend para que no tenga una apariencia
  similar a Bootstrap.
- Usa el mecanismo de persistencia que ya utiliza el proyecto.

## Resultado esperado

Las funcionalidades deben operar de acuerdo con las interfaces de referencia
incluidas en `docs`.

Documenta lo implementado y explica cómo ejecutar y probar el frontend y el
backend, incluidos los requisitos o instalaciones adicionales.