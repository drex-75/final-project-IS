# Final Project – Ingeniería de Software

Aplicación web para la gestión y administración de productos, desarrollada como proyecto final de la materia de **Ingeniería de Software**.

El sistema permite consultar productos, visualizar sus detalles y realizar operaciones administrativas mediante un sistema de autenticación y autorización basado en roles.

El proyecto utiliza una arquitectura **PERN (PostgreSQL, Express, React y Node.js)** e incorpora mecanismos de seguridad para proteger tanto la API como las operaciones realizadas por los usuarios.

---

## Características principales

- **Gestión de productos (CRUD):** creación, consulta, actualización y eliminación de productos.
- **Autenticación de usuarios:** inicio y cierre de sesión.
- **Autorización por roles:** diferenciación entre administradores y usuarios de consulta.
- **Protección de sesiones:** utilización de JWT mediante cookies HttpOnly.
- **Seguridad de API:** integración de Arcjet para protección de solicitudes.
- **Validación de datos:** implementación de Zod para validar la información recibida.
- **Protección HTTP:** configuración de Helmet y CORS.
- **Gestión de estado:** utilización de Zustand en el frontend.
- **Notificaciones:** retroalimentación visual mediante React Hot Toast.
- **Pruebas automatizadas:** pruebas del control de acceso a las operaciones de productos.

## Tecnologías utilizadas

### Backend

| Tecnología      | Función                                               |
| --------------- | ----------------------------------------------------- |
| Node.js         | Entorno de ejecución de JavaScript.                   |
| Express 5       | Framework para desarrollar la API REST.               |
| PostgreSQL      | Sistema de gestión de bases de datos.                 |
| Neon Serverless | Servicio de PostgreSQL en la nube.                    |
| Arcjet          | Protección y control de solicitudes.                  |
| JWT             | Generación y verificación de tokens de autenticación. |
| bcryptjs        | Hash y comparación de contraseñas.                    |
| Zod             | Validación de datos.                                  |
| Dotenv          | Administración de variables de entorno.               |
| Helmet          | Configuración de cabeceras HTTP de seguridad.         |
| Morgan          | Registro de solicitudes HTTP.                         |
| CORS            | Control de solicitudes entre diferentes orígenes.     |
| Cookie Parser   | Lectura de cookies HTTP.                              |

### Frontend

| Tecnología       | Función                                   |
| ---------------- | ----------------------------------------- |
| React 19         | Construcción de interfaces de usuario.    |
| Vite             | Herramienta de desarrollo y compilación.  |
| Tailwind CSS     | Estilización de componentes.              |
| DaisyUI          | Componentes visuales basados en Tailwind. |
| Zustand          | Administración del estado global.         |
| Axios            | Comunicación con la API.                  |
| React Router DOM | Navegación entre páginas.                 |
| Lucide React     | Iconografía.                              |
| React Hot Toast  | Notificaciones visuales.                  |

### Pruebas

- Jest: ejecución de pruebas automatizadas.
- Supertest: realización de solicitudes HTTP para probar la API.

---

## Arquitectura del proyecto

El sistema utiliza una arquitectura PERN:

- **PostgreSQL:** almacenamiento de información.
- **Express:** gestión de rutas y lógica del servidor.
- **React:** interfaz gráfica.
- **Node.js:** entorno de ejecución del backend.

La comunicación entre frontend y backend se realiza mediante solicitudes HTTP a una API REST.

---

## Requisitos previos

Antes de instalar el proyecto, es necesario contar con:

- Node.js y npm.
- Git.
- Una cuenta en [Neon](https://neon.tech/) para utilizar PostgreSQL.
- Una cuenta en [Arcjet](https://arcjet.com/) para obtener una API Key.
- Un editor de código, como Visual Studio Code.

---

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/drex-75/final-project-IS.git
```

### 2. Acceder al proyecto

```bash
cd final-project-IS
```

### 3. Cambiar a la rama develop

```bash
git checkout develop
```

### 4. Instalar las dependencias del backend

Desde la carpeta raíz:

```bash
npm install
```

### 5. Instalar las dependencias del frontend

Acceder a la carpeta frontend:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

Regresar a la raíz del proyecto:

```bash
cd ..
```

---

## Variables de entorno

El proyecto utiliza variables de entorno para almacenar credenciales y configuraciones necesarias para el funcionamiento del backend.

En la raíz del repositorio existe un archivo `.env.example` que contiene la plantilla de configuración.

### 1. Crear el archivo .env

Desde la raíz del proyecto, copiar la plantilla:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 2. Configurar las variables

Abrir el archivo `.env` y completar los valores correspondientes:

```env
PORT=3000

PGHOST=
PGDATABASE=
PGUSER=
PGPASSWORD=

ARCJET_KEY=
ARCJET_ENV=development

JWT_SECRET=

CORS_ORIGIN=http://localhost:5173

ADMIN_EMAIL=
ADMIN_PASSWORD=
```

### 3. Descripción de las variables

| Variable         | Descripción                                          |
| ---------------- | ---------------------------------------------------- |
| `PORT`           | Puerto de ejecución del backend.                     |
| `PGHOST`         | Dirección del servidor PostgreSQL.                   |
| `PGDATABASE`     | Nombre de la base de datos.                          |
| `PGUSER`         | Usuario de PostgreSQL.                               |
| `PGPASSWORD`     | Contraseña de PostgreSQL.                            |
| `ARCJET_KEY`     | Clave de autenticación de Arcjet.                    |
| `ARCJET_ENV`     | Entorno configurado para Arcjet.                     |
| `JWT_SECRET`     | Secreto utilizado para firmar y verificar JWT.       |
| `CORS_ORIGIN`    | Origen autorizado para las solicitudes del frontend. |
| `ADMIN_EMAIL`    | Correo del administrador inicial.                    |
| `ADMIN_PASSWORD` | Contraseña inicial del administrador.                |

**Importante:** No compartir ni subir el archivo `.env` a GitHub. Las credenciales deben mantenerse privadas. El archivo `.env.example` sí debe versionarse, pero únicamente con valores de ejemplo o vacíos.

---

## Configuración de la base de datos

El proyecto utiliza PostgreSQL mediante el servicio Neon y el paquete `@neondatabase/serverless`.

### 1. Crear una base de datos en Neon

1. Ingresar a https://neon.tech/.
2. Crear una cuenta o iniciar sesión.
3. Crear un nuevo proyecto.
4. Seleccionar PostgreSQL.
5. Obtener los datos de conexión.

### 2. Configurar la conexión

Copiar los datos proporcionados por Neon y completar las variables correspondientes en `.env`.

La conexión utiliza SSL y requiere los datos correctos del servidor, usuario, contraseña y base de datos.

### 3. Inicialización de las tablas

Al ejecutar el backend, el archivo `backend/server.js` inicializa automáticamente las tablas necesarias si todavía no existen.

**Tabla products**

| Campo        | Tipo          | Descripción                 |
| ------------ | ------------- | --------------------------- |
| `id`         | SERIAL        | Identificador del producto. |
| `name`       | VARCHAR(255)  | Nombre del producto.        |
| `image`      | VARCHAR(255)  | URL de la imagen.           |
| `price`      | DECIMAL(10,2) | Precio del producto.        |
| `created_at` | TIMESTAMP     | Fecha de creación.          |

**Tabla users**

| Campo           | Tipo         | Descripción                           |
| --------------- | ------------ | ------------------------------------- |
| `id`            | SERIAL       | Identificador del usuario.            |
| `email`         | VARCHAR(255) | Correo electrónico único.             |
| `password_hash` | VARCHAR(255) | Contraseña almacenada mediante hash.  |
| `role`          | VARCHAR(20)  | Rol del usuario (`viewer` o `admin`). |
| `created_at`    | TIMESTAMP    | Fecha de creación.                    |

---

## Configuración del administrador inicial

El proyecto incluye un script para registrar el administrador inicial utilizando las variables `ADMIN_EMAIL` y `ADMIN_PASSWORD`.

Después de configurar el archivo `.env` y de inicializar la base de datos, ejecutar desde la raíz:

```bash
node backend/scripts/seed-admin.js
```

El script genera un hash de la contraseña mediante bcryptjs y registra al usuario con el rol `admin`.

Si el correo ya existe, no se crea un registro duplicado.

---

## Sistema de autenticación y autorización

El proyecto implementa autenticación mediante JSON Web Tokens (JWT).

El token se almacena en una cookie con las siguientes características:

- HttpOnly.
- SameSite=Strict.
- Secure cuando se ejecuta en producción.
- Duración de una hora.

### Roles disponibles

| Rol      | Permisos                                           |
| -------- | -------------------------------------------------- |
| `viewer` | Consultar productos y visualizar sus detalles.     |
| `admin`  | Consultar, crear, actualizar y eliminar productos. |

Las operaciones administrativas están protegidas mediante middleware de autenticación y autorización.

### Endpoints de autenticación

| Método | Endpoint           | Descripción                 |
| ------ | ------------------ | --------------------------- |
| POST   | `/api/auth/login`  | Iniciar sesión.             |
| POST   | `/api/auth/logout` | Cerrar sesión.              |
| GET    | `/api/auth/me`     | Consultar la sesión actual. |

---

## Endpoints de la API

### Productos

| Método HTTP | Endpoint            | Permiso | Descripción                            |
| ----------- | ------------------- | ------- | -------------------------------------- |
| GET         | `/`                 | Público | Verificar el funcionamiento de la API. |
| GET         | `/api/products`     | Público | Obtener todos los productos.           |
| GET         | `/api/products/:id` | Público | Obtener un producto específico.        |
| POST        | `/api/products`     | Admin   | Registrar un producto.                 |
| PUT         | `/api/products/:id` | Admin   | Actualizar un producto.                |
| DELETE      | `/api/products/:id` | Admin   | Eliminar un producto.                  |

### Ejemplo de solicitud para registrar un producto

```json
{
  "name": "Teclado mecánico",
  "image": "https://example.com/keyboard.jpg",
  "price": 1200
}
```

Las operaciones de escritura requieren una sesión válida y el rol de administrador.

---

## Ejecución del proyecto

El proyecto está dividido en dos aplicaciones independientes: backend y frontend.

Ambas deben ejecutarse simultáneamente.

### 1. Iniciar el backend

Desde la carpeta raíz:

```bash
npm run dev
```

El servidor estará disponible en:

```text
http://localhost:3000
```

### 2. Iniciar el frontend

Abrir una segunda terminal y acceder a la carpeta frontend:

```bash
cd frontend
```

Ejecutar:

```bash
npm run dev
```

Vite proporcionará una dirección local, normalmente:

```text
http://localhost:5173
```

### 3. Acceder a la aplicación

Abrir el navegador e ingresar a:

```text
http://localhost:5173
```

---

## Pruebas automatizadas

El proyecto utiliza Jest y Supertest para comprobar el comportamiento de la API.

Actualmente existe una suite de pruebas en:

```text
backend/tests/auth.test.js
```

### Casos de prueba implementados

| Prueba                                               | Resultado esperado     |
| ---------------------------------------------------- | ---------------------- |
| Intentar registrar un producto sin sesión.           | HTTP 401 Unauthorized. |
| Intentar eliminar un producto con un token alterado. | HTTP 401 Unauthorized. |
| Intentar eliminar un producto con rol `viewer`.      | HTTP 403 Forbidden.    |

Estas pruebas verifican que las operaciones administrativas no puedan ejecutarse sin los permisos correspondientes.

### Ejecutar las pruebas

Desde la raíz del proyecto:

```bash
npm test
```

El comando configura `NODE_ENV=test` y ejecuta Jest.

En este entorno, Arcjet y los registros de solicitudes se desactivan para evitar interferencias con las pruebas.

---

## Compilación y validación del frontend

Para comprobar que el frontend pueda compilarse correctamente, acceder a la carpeta `frontend`:

```bash
cd frontend
```

Ejecutar la compilación:

```bash
npm run build
```

Para ejecutar el análisis estático:

```bash
npm run lint
```

Para visualizar una compilación local:

```bash
npm run preview
```

---

## Estructura del proyecto

```text
final-project-IS/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   │
│   ├── dto/
│   │   ├── authDto.js
│   │   └── productDto.js
│   │
│   ├── lib/
│   │   └── arcjet.js
│   │
│   ├── middleware/
│   │   ├── authenticateToken.js
│   │   └── authorizeRole.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   │
│   ├── scripts/
│   │   └── seed-admin.js
│   │
│   ├── tests/
│   │   └── auth.test.js
│   │
│   ├── app.js
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── contrato-auth.md
│   └── inv01-login.docx
│
├── postman/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Seguridad del proyecto

Se implementan diferentes mecanismos para proteger la aplicación:

- **Arcjet:** protección de solicitudes y detección de tráfico no permitido.
- **JWT:** autenticación mediante tokens firmados.
- **bcryptjs:** almacenamiento seguro de contraseñas mediante hashes.
- **Helmet:** configuración de cabeceras HTTP de seguridad.
- **CORS:** restricción de orígenes autorizados.
- **Middleware:** protección de rutas según el estado de autenticación y el rol del usuario.
- **Variables de entorno:** separación de credenciales y configuración del código fuente.
- **Zod:** validación de los datos recibidos por la API.

---

## Flujo de trabajo con Git

El repositorio utiliza ramas para organizar el desarrollo del proyecto.

La rama `develop` se utiliza como rama de integración de funcionalidades y cambios durante el desarrollo.

Para obtener los últimos cambios:

```bash
git checkout develop
git pull origin develop
```

Para consultar las ramas disponibles:

```bash
git branch -a
```

---

## Consideraciones finales

- Configurar correctamente las variables de entorno antes de ejecutar el proyecto.
- Mantener activos el backend y el frontend durante el desarrollo.
- No compartir credenciales de Neon, Arcjet ni secretos de autenticación.
- Utilizar cuentas con los roles correspondientes para probar las funcionalidades.
- Ejecutar las pruebas automatizadas antes de integrar nuevos cambios.
- Verificar la compilación del frontend antes de integrar modificaciones importantes.

---

**Proyecto desarrollado para la materia de Ingeniería de Software.**
