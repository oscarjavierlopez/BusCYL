# BusCyL

**Aplicación web de gestión de viajes y reserva de plazas de autobús en Castilla y León.**

BusCyL es un proyecto desarrollado en el contexto de la iniciativa de movilidad gratuita BusCyL impulsada por la Junta de Castilla y León. La aplicación reúne la gestión de empresas y viajes en una plataforma común y permite a los viajeros reservar una plaza antes de viajar.

El proyecto aborda el recorrido completo de una reserva: desde la búsqueda de un trayecto y la elección de asiento hasta la presentación de un billete con código QR y su validación por el conductor.

La aplicación busca resolver varios problemas habituales para los viajeros:

- La necesidad de consultar las plataformas digitales de las distintas compañías para encontrar un viaje.
- Las largas colas para acceder al autobús.
- La espera con mucha antelación a la salida, incluso en condiciones meteorológicas adversas.
- El riesgo de no poder viajar porque el autobús haya completado su aforo.
- La incertidumbre de los conductores sobre qué paradas deben realizar y cuáles podrían omitir porque ningún pasajero sube o baja.


Al reunir los viajes en una misma plataforma y permitir reservar una plaza con antelación, BusCyL facilita la búsqueda y reduce la necesidad de esperar para asegurarse un asiento.

## Funcionalidades

La aplicación ofrece una experiencia adaptada a cuatro perfiles:

| Perfil | Funcionalidades principales |
| --- | --- |
| **Pasajero** | Registrarse, buscar viajes por origen, destino y fecha; elegir paradas y asiento; consultar o cancelar reservas y mostrar su billete con QR. |
| **Conductor** | Consultar sus viajes asignados y sus paradas, iniciar y finalizar viajes y validar los billetes mediante la cámara. |
| **Coordinador de empresa** | Gestionar los autobuses y sus asientos, así como crear, modificar, activar y desactivar viajes y sus paradas. |
| **Administrador** | Crear, modificar, activar y desactivar usuarios y empresas, y enviar invitaciones de acceso. |

El acceso incluye inicio de sesión y recuperación de contraseña. El registro público crea cuentas de pasajero; el resto de los perfiles se gestionan desde la administración.

### Flujo de reserva

1. El pasajero busca un viaje indicando origen, destino y fecha.
2. Selecciona las paradas de subida y bajada y escoge una plaza disponible en el plano del autobús.
3. La aplicación registra la reserva, envía una confirmación por correo y permite consultar el billete con su código QR.
4. Durante el viaje, el conductor escanea el código para validar la reserva.

La disponibilidad de un asiento se comprueba para el tramo seleccionado. También se comprueba que el pasajero no tenga otra reserva en el mismo horario y que la reserva se realice con más de 30 minutos de antelación a la salida desde su parada. El sistema contempla avisos por cancelaciones tardías o ausencias y la desactivación de la cuenta al acumular tres avisos.

## Capturas de pantalla

### Acceso a la aplicación

**Página de inicio**

![Página de inicio de BusCyL con acceso al registro y al inicio de sesión](docs/capturas/landing-page.png)

**Inicio de sesión**

![Formulario de inicio de sesión de BusCyL](docs/capturas/inicio-sesion.png)

### Pasajero

**Búsqueda de viajes**

![Buscador de viajes por origen, destino y fecha](docs/capturas/pasajero-buscador.png)

**Detalle de las paradas de un viaje**

![Resultado de búsqueda desplegado con las paradas del trayecto](docs/capturas/pasajero-buscador-desplegado.png)

**Selección de asiento**

![Plano de asientos para reservar una plaza de autobús](docs/capturas/pasajero-reserva.png)

**Billete con código QR**

![Detalle del billete de un pasajero con su código QR](docs/capturas/pasajero-billeteQR.png)

### Conductor

**Detalle del viaje asignado**

![Detalle del viaje del conductor con sus paradas y pasajeros por parada](docs/capturas/conductor-viaje.png)

**Validación del billete**

![Pantalla del conductor para escanear el código QR de un billete](docs/capturas/conductor-validacion.png)

### Coordinador de empresa

**Gestión de viajes**

![Pantalla de gestión de viajes del coordinador de empresa](docs/capturas/coordinador-viajes.png)

### Vídeo de demostración

En el [vídeo de demostración](docs/capturas/buscyl-demo.mp4) puedes ver cómo funciona la aplicación.

## Tecnologías

| Área | Tecnologías |
| --- | --- |
| Frontend | Angular 21, TypeScript, HTML y CSS. |
| Backend | Java 17, Spring Boot, Spring Security, Lombok, Spring Data JPA y Hibernate. |
| Datos | PostgreSQL. |
| Seguridad | Autenticación mediante JWT y autorización por roles. |
| Servicios | Envío de correos electrónicos con Spring Boot Starter Mail y generación y lectura de códigos QR con ZXing. |

### Principios de elección tecnológica

La elección de las tecnologías responde a los siguientes principios:

- **Rendimiento y escalabilidad:** capacidad para responder ante escenarios de alta demanda.

  Angular organiza la interfaz en componentes y carga las pantallas bajo demanda; Spring Boot y PostgreSQL proporcionan la base para gestionar la lógica y los datos. La paginación de resultados ayuda a limitar la cantidad de información por consulta. La capacidad ante alta demanda debe evaluarse mediante pruebas de carga.

- **Calidad y mantenibilidad:** aplicación de convenciones de desarrollo, patrones de diseño y buenas prácticas de programación.

  La separación del frontend en componentes y servicios, y del backend en controladores, servicios y repositorios, facilita localizar responsabilidades y mantener el código. TypeScript, Java y Lombok contribuyen a una estructura de código más clara y reducen parte del código repetitivo.

- **Seguridad:** prevención de vulnerabilidades como XSS, SQL Injection e IDOR.

  Angular ofrece mecanismos de protección en la presentación; Spring Security y JWT permiten controlar la autenticación y el acceso por roles. Spring Data JPA facilita el uso de consultas parametrizadas y el backend comprueba la pertenencia de recursos en operaciones concretas. Estas medidas se complementan con revisiones y pruebas de seguridad.

- **Integridad y privacidad:** protección de los datos personales y preservación de la consistencia de la información.

  PostgreSQL permite definir relaciones y restricciones entre los datos, mientras que las validaciones del backend comprueban las solicitudes y las reglas de negocio. El control de acceso limita las operaciones disponibles para cada perfil.

- **Extensibilidad:** posibilidad de evolucionar hacia una arquitectura de microservicios e incorporar nuevas funcionalidades, como pasarelas de pago, ante posibles cambios en el modelo de gratuidad del servicio.

  La separación entre la interfaz y la API, junto con la organización por responsabilidades del backend, facilita la incorporación de funcionalidades.

- **Portabilidad y reproducibilidad:** homogeneización de los entornos y aislamiento de los componentes del sistema mediante la contenerización.

  Docker Compose proporciona una base para definir los servicios y su configuración en contenedores, con el objetivo de facilitar la ejecución del proyecto en distintos equipos. La puesta en marcha conjunta depende de completar y verificar la configuración de todos los componentes.

## Arquitectura

El frontend consume una API REST que concentra la lógica de negocio y el control de acceso. El backend persiste la información en PostgreSQL y utiliza un servicio de correo para las notificaciones.

```mermaid
flowchart LR
    Usuario[Usuario] --> Frontend[Frontend Angular]
    Frontend --> API[API REST Spring Boot]
    API --> BBDD[(PostgreSQL)]
    API --> Correo[Servicio de correo]
```

En el backend, los controladores exponen los recursos de la API; los servicios aplican las reglas de negocio y los repositorios gestionan el acceso a los datos. El frontend organiza sus pantallas según el perfil del usuario y protege las rutas por rol.

## Estructura del repositorio

```text
BusCyL/
├── api/                  # API REST y lógica de negocio
├── frontend/             # Aplicación Angular
├── BBDD/                 # Scripts de creación e inserción de datos
├── docs/                 # Documentación funcional y diagrama relacional
├── docker-compose.yaml    # Configuración de servicios con Docker Compose
└── readme.md
```

## Puesta en marcha

### Requisitos

- Docker Desktop instalado y en ejecución.

### Iniciar la aplicación

> **Aviso:** La aplicación no está alojada en ningún servidor. Se ha desarrollado para una entidad pública que, por el momento, no ha decidido utilizarla; por ello, es necesario ejecutarla en local siguiendo los pasos indicados a continuación.

1. Descarga el repositorio y abre una terminal en la carpeta del proyecto.
2. Crea una cuenta de Gmail para utilizar el servicio de correo de BusCyL.
3. Configura las variables de entorno necesarias, siguiendo las
   indicaciones del [archivo de ejemplo](.env.example).
  La variable `FRONTEND_RESET_PASSWORD_URL` debe ser la dirección en la que se abre la aplicación con la ruta reset-password ejemplo `http://localhost:80/reset-password`.
4. Ejecuta:

   ```bash
   docker compose up --build -d
   ```

5. Abre la aplicación en `http://localhost:80`.

### Detener la aplicación

```bash
docker compose down
```

## Documentación

- [Casos de uso y reglas funcionales](docs/Casos%20de%20uso%20BusCyL.pdf).
- [Manual de usuario](docs/Manual%20de%20usuario%20BusCyL.pdf).
- [Diagrama relacional de la base de datos](docs/diagrama_relacional_BusCyL.png.png).

## Información de contacto

- [LinkedIn](https://www.linkedin.com/in/oscar-lopez-gomez-99237327a)
- [GitHub](https://github.com/oscarjavierlopez)
