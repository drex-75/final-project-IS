# Final Project - Ingeniería de Software

## Descripción del proyecto

Aplicación web para la administración de productos, desarrollada como proyecto final de la materia de Ingeniería de Software.

El proyecto utiliza una arquitectura PERN (PostgreSQL, Express, React y Node.js), permitiendo realizar operaciones CRUD (Create, Read, Update, Delete) sobre los productos registrados.

## Tecnologías utilizadas

### Backend

- Node.js
- Express.js
- PostgreSQL
- Neon Serverless
- Arcjet
- Dotenv
- Helmet
- Morgan
- CORS

### Frontend

- React 19
- Vite
- Tailwind CSS
- DaisyUI
- Zustand
- Axios
- React Router DOM
- Lucide React
- React Hot Toast

## Requisitos previos

Antes de comenzar, es necesario contar con las siguientes herramientas:

- Node.js (versión compatible con las dependencias del proyecto).
- npm.
- Git.
- Una instancia de PostgreSQL compatible con el controlador Neon Serverless.
- Una cuenta y API Key de Arcjet.

## Instalación del proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/drex-75/final-project-IS.git
```

### 2. Acceder al proyecto

```bash
cd final-project-IS
```

### 3. Seleccionar la rama de desarrollo

```bash
git checkout develop
```

### 4. Instalar dependencias del backend

Desde la carpeta raíz del proyecto:

```bash
npm install
```

### 5. Instalar dependencias del frontend

Acceder a la carpeta del frontend:

```bash
cd frontend
```

Instalar sus dependencias:

```bash
npm install
```

## Variables de entorno

El backend utiliza variables de entorno para establecer la conexión con PostgreSQL, configurar el puerto del servidor y autenticar Arcjet.

Crear un archivo `.env` en la raíz del proyecto:

```env
PORT=3000

PGUSER=tu_usuario
PGPASSWORD=tu_contraseña
PGHOST=tu_host
PGDATABASE=tu_base_de_datos

ARCJET_KEY=tu_api_key
```

### Descripción de las variables

| Variable     | Descripción                                    |
| ------------ | ---------------------------------------------- |
| `PORT`       | Puerto donde se ejecutará el servidor backend. |
| `PGUSER`     | Usuario de PostgreSQL.                         |
| `PGPASSWORD` | Contraseña del usuario de PostgreSQL.          |
| `PGHOST`     | Host del servidor PostgreSQL.                  |
| `PGDATABASE` | Nombre de la base de datos.                    |
| `ARCJET_KEY` | Clave de autenticación del servicio Arcjet.    |

**Importante:** No compartir ni subir el archivo `.env` a repositorios públicos. Utilizar un archivo `.env.example` para documentar las variables necesarias sin incluir credenciales reales.

## Preparación de PostgreSQL

El proyecto utiliza el paquete `@neondatabase/serverless` para establecer la conexión con PostgreSQL.

La configuración actual está orientada a utilizar una base de datos alojada en Neon.

### 1. Crear una base de datos

1. Acceder a https://neon.tech/.
2. Crear una cuenta o iniciar sesión.
3. Crear un nuevo proyecto.
4. Seleccionar PostgreSQL como motor de base de datos.
5. Obtener los datos de conexión.

### 2. Configurar las credenciales

Utilizar los datos proporcionados por Neon para completar las variables:

```env
PGUSER=usuario_postgresql
PGPASSWORD=contraseña_postgresql
PGHOST=host_postgresql
PGDATABASE=nombre_base_datos
```

La conexión utiliza SSL mediante `sslmode=require`.

### 3. Inicialización de tablas

No es necesario crear manualmente la tabla de productos.

Al iniciar el backend, el archivo `backend/server.js` ejecuta automáticamente una instrucción SQL que crea la tabla `products` si todavía no existe.

La estructura de la tabla es:

```sql
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Ejecución del proyecto

El proyecto cuenta con dos aplicaciones independientes: backend y frontend.

### 1. Iniciar el backend

Desde la carpeta raíz:

```bash
npm run dev
```

El servidor se ejecutará en:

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

Vite mostrará la dirección local para acceder a la aplicación. Por defecto:

```text
http://localhost:5173
```

**Nota:** Ambas aplicaciones deben permanecer ejecutándose para que el frontend pueda comunicarse con el backend.

## Endpoints de la API

El backend proporciona las siguientes rutas para administrar productos:

| Método HTTP | Endpoint            | Descripción                            |
| ----------- | ------------------- | -------------------------------------- |
| GET         | `/`                 | Verificar el funcionamiento de la API. |
| GET         | `/api/products`     | Obtener todos los productos.           |
| GET         | `/api/products/:id` | Obtener un producto específico.        |
| POST        | `/api/products`     | Registrar un producto.                 |
| PUT         | `/api/products/:id` | Actualizar un producto.                |
| DELETE      | `/api/products/:id` | Eliminar un producto.                  |

### Ejemplo de solicitud POST

```json
{
  "name": "Teclado mecánico",
  "image": "https://example.com/keyboard.jpg",
  "price": 1200
}
```

## Pruebas y validación

Actualmente, el repositorio no cuenta con una suite de pruebas automatizadas ni con un script `test` definido en el `package.json` principal.

Por lo tanto, no existe un comando `npm test` funcional en la configuración actual.

### Comprobaciones disponibles

**1. Verificar el backend**

```bash
curl http://localhost:3000/
```

**2. Consultar los productos**

```bash
curl http://localhost:3000/api/products
```

**3. Ejecutar el análisis estático del frontend**

Desde la carpeta `frontend`:

```bash
npm run lint
```

**4. Generar una compilación del frontend**

```bash
npm run build
```

### Pruebas automatizadas (pendiente)

Se recomienda incorporar un framework de pruebas como Vitest para el frontend y Jest o Vitest para el backend, junto con Supertest para probar los endpoints HTTP.

Una vez implementadas y configuradas las pruebas, se podrá agregar un comando:

```bash
npm test
```

## Estructura general del proyecto

```text
final-project-IS/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── productController.js
│   ├── lib/
│   │   └── arcjet.js
│   ├── routes/
│   │   └── productRoutes.js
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
│   ├── package.json
│   └── vite.config.js
│
├── .env
├── package.json
└── package-lock.json
```

## Consideraciones adicionales

- Mantener ejecutándose el backend y frontend durante el desarrollo.
- Verificar que las credenciales de PostgreSQL sean correctas.
- No compartir credenciales ni claves privadas.
- Utilizar la rama `develop` para integrar los cambios de desarrollo.
- Ejecutar `npm run build` para comprobar que el frontend pueda compilarse correctamente.
