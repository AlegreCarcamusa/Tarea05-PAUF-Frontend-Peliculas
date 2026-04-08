# Frontend Archivo de Películas

## Descripción del proyecto

Este proyecto es el frontend de una aplicación web para la gestión de películas. Está desarrollado como una SPA (Single Page Application) con React y Vite, y consume una API REST construida con Spring Boot y MongoDB.

La aplicación permite a los usuarios registrarse, iniciar sesión, consultar su perfil, gestionar películas, añadir comentarios y valoraciones, y mantener una lista de películas favoritas. La navegación se realiza mediante React Router y la autenticación se basa en JWT.

## Tecnologías utilizadas

- React 19
- Vite 7
- React Router DOM
- Tailwind CSS
- shadcn/ui
- Lucide React
- Fetch API
- ESLint

## Funcionalidades principales

- Login y registro de usuarios con autenticación JWT.
- Protección de rutas privadas para impedir acceso sin sesión iniciada.
- Consulta y edición del perfil del usuario autenticado.
- Gestión de películas: crear, listar, eliminar y ver detalle.
- Visualización y alta de comentarios en una película.
- Visualización y alta de valoraciones en una película.
- Sistema de favoritos asociado al usuario autenticado.
- Paginación y ordenación en el listado de películas.
- Página 404 para rutas no existentes.

## Estructura básica del proyecto

La estructura principal del frontend se organiza de la siguiente forma:

- `src/pages`: páginas principales de la aplicación.
- `src/components`: componentes reutilizables de interfaz y lógica de apoyo.
- `src/components/ui`: componentes de shadcn/ui utilizados en la interfaz.
- `src/context`: gestión del contexto de autenticación.
- `src/routes`: definición centralizada de rutas con React Router.
- `src/lib`: utilidades auxiliares.
- `public`: recursos públicos servidos por Vite.

## Instalación y ejecución

### Requisitos

- Node.js instalado.
- npm disponible en el entorno.
- Backend Spring Boot en ejecución para que las funcionalidades con datos funcionen correctamente.

### Comandos principales

Instalar dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Generar la build de producción:

```bash
npm run build
```

Previsualizar la build generada:

```bash
npm run preview
```

## Configuración

El frontend se conecta actualmente al backend mediante la URL base:

- `http://localhost:8080/api`

Esta URL aparece en distintos puntos del proyecto como `API_BASE` o directamente en las peticiones de autenticación. Si el backend cambia de dirección o de puerto, será necesario actualizar esas referencias en el frontend.

## Navegación de la aplicación

### Inicio

Página principal de bienvenida. Sirve como punto de entrada a la aplicación y permite redirigir al usuario hacia las secciones principales.

### Login / Register

Permiten autenticarse o crear una cuenta nueva. Tras un login correcto, el token JWT se guarda en el contexto de autenticación y en `localStorage`.

### Perfil

Muestra la información del usuario autenticado. Desde esta página se pueden consultar los datos personales, editar el nombre y la contraseña, y gestionar la lista de películas favoritas.

### Películas

Página privada donde se muestra el listado de películas. Incluye alta de nuevas películas, eliminación, paginación, ordenación y acceso a la vista de detalle.

### Detalle de película

Muestra la información completa de una película concreta, incluyendo sus comentarios y valoraciones. También permite modificar los datos de la película y añadir nuevos comentarios o valoraciones.

## Uso de la API

El frontend consume una API REST desarrollada con Spring Boot. Las operaciones de autenticación, perfil, películas, favoritos, comentarios y valoraciones se realizan mediante peticiones `fetch`.

Para las rutas protegidas, el token JWT se envía en la cabecera:

- `Authorization: Bearer <token>`

Esto permite que el backend identifique al usuario autenticado y autorice las operaciones privadas.

## Diseño de la interfaz

El diseño visual de la aplicación se apoya en dos pilares principales:

### Tailwind CSS

Se utiliza para definir la maquetación general, espaciados, colores, tipografía, tablas, formularios y distribución responsive de las páginas.

### shadcn/ui

Se emplea para algunos componentes reutilizables de interfaz, especialmente:

- `Button`
- `Input`
- `Card`
- `Dialog`
- `Table`

Esto permite mantener una interfaz más consistente y limpia sin rehacer toda la estructura del proyecto.

## Autor

Proyecto realizado como práctica de desarrollo frontend para la gestión de un Archivo de Películas.
