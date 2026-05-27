# API de Gestión de Cursos 📚

Esta es una API RESTful construida con **Node.js** y **Express** que permite la gestión y consulta de cursos educativos, divididos en dos dominios principales: Programación y Matemáticas. 

La arquitectura de la aplicación permite operaciones CRUD (Crear, Leer, Actualizar, Eliminar) completas y cuenta con filtrado dinámico mediante parámetros de ruta (*path parameters*) y parámetros de consulta (*query parameters*). Se han implementado validaciones estructurales para evitar la duplicidad de datos y manejar correctamente los recursos no encontrados (Fail-fast handling).

## 🚀 Tecnologías Utilizadas

* **Entorno de ejecución:** Node.js
* **Framework web:** Express.js
* **Formato de intercambio de datos:** JSON
* **Estructura de datos:** Almacenamiento en memoria (Simulación de base de datos estática)

## ⚙️ Instalación y Configuración

1. Clonar el repositorio en tu máquina local.
2. Instalar las dependencias necesarias:
   `npm install`
3. Iniciar el servidor de desarrollo:
   `node app.js`

El servidor se ejecutará por defecto en el puerto `3000`. Todas las peticiones deben dirigirse a `http://localhost:3000`.

---

## 🧪 ¿Cómo probar esta API usando Insomnia?

1. **Crear Request:** Selecciona el método HTTP (GET, POST, PUT, PATCH, DELETE) y la URL correspondiente.
2. **Configurar Body:** Si usas POST/PUT/PATCH, ve a la pestaña **Body**, selecciona **JSON** y pega el objeto de datos.
3. **Validar Headers:** Asegúrate de que el Header `Content-Type: application/json` esté activo. Sin él, el servidor no podrá leer el `req.body`.

## 🗺️ Documentación de Rutas (Endpoints)

El consumo de esta API requiere que el cliente envíe la cabecera `Content-Type: application/json` para las peticiones que incluyen un cuerpo (`body`).

### 💻 Módulo de Programación
**Base URL:** `/api/cursos/programacion`

| Método | Endpoint | Descripción | Requisitos y Respuestas |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retorna el catálogo completo de cursos de programación. | **Éxito:** `200 OK` |
| **GET** | `/:lenguaje` | Filtra los cursos por lenguaje (ej. `javascript`). Permite ordenamiento. | **Query opcional:** `?ordenar=vistas`. **Error:** `404` si no existe el lenguaje. |
| **GET** | `/:lenguaje/:nivel` | Filtra los cursos por lenguaje y nivel de dificultad (ej. `basico`). | **Error:** `404` si no hay coincidencias. |
| **POST** | `/` | Registra un nuevo curso en el sistema. | **Body:** JSON con `id` y `titulo`. **Error:** `400` si faltan datos o el ID ya existe. |
| **PUT** | `/:id` | Reemplaza un curso existente en su totalidad. | **Body:** JSON completo. **Error:** `404` si el ID no es encontrado. |
| **PATCH** | `/:id` | Modifica propiedades específicas de un curso. | **Body:** JSON con las propiedades a actualizar. **Error:** `404` si el ID no existe. |
| **DELETE** | `/:id` | Elimina un curso del registro basándose en su ID. | **Error:** `404` si el ID no existe. |

### 🧮 Módulo de Matemáticas
**Base URL:** `/api/cursos/matematicas`

| Método | Endpoint | Descripción | Requisitos y Respuestas |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retorna el catálogo completo de cursos de matemáticas. | **Éxito:** `200 OK` |
| **GET** | `/:tema` | Filtra los cursos por una temática específica (ej. `algebra`). Permite ordenamiento. | **Query opcional:** `?ordenar=vistas`. **Error:** `404` si no existe el tema. |
| **GET** | `/:tema/:nivel` | Filtra los cursos por tema y por nivel de dificultad. | **Error:** `404` si no hay coincidencias. |
| **POST** | `/` | Registra un nuevo curso en el sistema. | **Body:** JSON con los datos del curso. **Error:** `400` si el ID ya existe. |
| **PUT** | `/:id` | Reemplaza un curso de matemáticas completo. | **Body:** JSON completo. **Error:** `404` si el ID no es encontrado. |
| **PATCH** | `/:id` | Modifica campos específicos de un curso de matemáticas. | **Body:** JSON con las propiedades a actualizar. **Error:** `404` si el ID no existe. |
| **DELETE** | `/:id` | Elimina un curso del registro basándose en su ID. | **Error:** `404` si el ID no existe. |

---

## 📖 Ejemplos de Peticiones

### GET (Filtrado por lenguaje con ordenamiento)
`GET http://localhost:3000/api/cursos/programacion/javascript?ordenar=vistas`

### POST (Crear curso)
`POST http://localhost:3000/api/cursos/programacion`
```json
{
  "id": 4,
  "titulo": "Aprende Node.js",
  "lenguaje": "javascript",
  "vistas": 25000,
  "nivel": "intermedio"
}
```
### PUT (Reemplazar recurso completo)
`PUT http://localhost:3000/api/cursos/matematicas/1`
```json
{
  "id": 1,
  "titulo": "Cálculo Avanzado",
  "tema": "calculo",
  "vistas": 12400,
  "nivel": "avanzado"
}
```

### PATCH (Actualización parcial)
`PATCH http://localhost:3000/api/cursos/programacion/2`
```json
{
  "vistas": 85000
}
```
### DELETE (Eliminar curso)
`DELETE http://localhost:3000/api/cursos/programacion/3`

## 🛠️ Estructura del Proyecto y Modularidad

El código sigue principios de separación de responsabilidades para facilitar su escalabilidad:

* `app.js`: Punto de entrada de la aplicación. Configura middlewares globales (como `express.json()`) y delega las rutas.
* `/routers`: Directorio que aísla la lógica de enrutamiento y los controladores de cada dominio (`matematicas.js`, `programacion.js`).
* `/datos`: Contiene `cursos.js`, que simula la persistencia de datos mediante arreglos de objetos.
* `funciones.js`: Módulo de utilidades que extrae lógicas repetitivas (como algoritmos de ordenamiento o búsqueda de índices) para mantener el código adherido al principio DRY (*Don't Repeat Yourself*).