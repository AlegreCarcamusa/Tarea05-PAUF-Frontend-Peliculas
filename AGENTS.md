# AGENTS.md

## Implementación realizada

Se ha creado la base de la SPA con React Router y páginas placeholder, respetando la estructura existente y evitando reordenar la lógica actual.

- Rutas definidas: `/`, `/login`, `/register`, `/peliculas`, `/perfil`, `/peliculas/:id`.
- Páginas privadas: `/peliculas`, `/perfil`, `/peliculas/:id` usando `ProtectedRoute`.
- Navbar básico con `NavLink` para navegación interna.
- No se implementó autenticación real ni conexión API, solo esquema preparado.

## Archivos creados

- `src/pages/HomePage.jsx`
- `src/pages/LoginPage.jsx`
- `src/pages/RegisterPage.jsx`
- `src/pages/PeliculasPage.jsx`
- `src/pages/PerfilPage.jsx`
- `src/pages/PeliculaDetallePage.jsx`
- `src/components/Navbar.jsx`
- `src/components/ProtectedRoute.jsx`
- `src/routes/AppRoutes.jsx`

## Archivos modificados

- `src/App.jsx` (ahora envuelve con `<Router>`, `Navbar`, `AppRoutes` y retira la antigua implementación de `PeliculaList`)
- `package.json` (dependency `react-router-dom` instalada en el proyecto)

## Cómo funciona la autenticación en frontend actualmente

`src/components/ProtectedRoute.jsx` define un `isAuthenticated` hardcodeado a `false`.
- Si el usuario no está autenticado, redirige a `/login`.
- Si estuviera autenticado, renderiza el contenido protegido.

Ese valor es placeholder para reemplazar después por un estado real: contexto, Redux, localStorage o llamada a backend.

## Autenticación real implementada (fase 2)

- `src/context/AuthContext.jsx`: contexto de auth con token y `login`/`logout`/`isAuthenticated`.
- `src/components/ProtectedRoute.jsx`: ahora usa `useAuth()` y valida `isAuthenticated`.
- `src/components/Navbar.jsx`: muestra Login/Register o Perfil/Logout según estado.
- `src/pages/LoginPage.jsx`: formulario de login realista con llamada (POST) a `http://localhost:8080/api/auth/login` y guardado de token.
- `src/App.jsx`: envuelve `<AuthProvider>`.

## Login real con backend Spring Boot

- `src/pages/LoginPage.jsx`: formulario y lógica con `fetch` al endpoint `http://localhost:8080/api/auth/login`.
- Envío `email` y `password` en JSON y manejo de respuesta.
- Si login OK, guarda `token` en `AuthContext` y `localStorage`.
- Redirige a `/peliculas`.
- Muestra error simple si falla.

### Datos de token
- `token` se guarda en `localStorage` con clave `token`.
- Se proporciona como `token` en contexto.

## Register real con backend Spring Boot

- `src/pages/RegisterPage.jsx`: formulario y lógica con `fetch` al endpoint `http://localhost:8080/api/auth/register`.
- Envío de `{ nombre, email, password }` en JSON para registrar usuario.
- Si registro OK, muestra mensaje de éxito y redirige a `/login`.
- Si falla, muestra mensaje de error.
- No hace login automático tras registro (requiere login posterior).

## Perfil del usuario autenticado

- `src/pages/PerfilPage.jsx`: carga el usuario autenticado con `GET http://localhost:8080/api/usuarios/me`.
- `src/pages/PerfilPage.jsx`: carga las favoritas con `GET http://localhost:8080/api/usuarios/me/favoritas`.
- Las peticiones protegidas envían `Authorization: Bearer <token>`.
- Muestra nombre, email, fecha de registro e id de usuario en una tabla simple.
- Permite editar nombre y contraseña con `PUT http://localhost:8080/api/usuarios/{id}`.
- Si la contraseña está vacía, no se envía para evitar cambios no deseados.
- Incluye validación simple de confirmación de contraseña antes de actualizar.
- Muestra mensajes simples de carga, éxito y error.
- Incluye una tabla de películas favoritas con título, género, fecha de estreno y fecha de agregado.

## Gestión de favoritas desde perfil

- `src/pages/PerfilPage.jsx`: añade botón "Añadir película a favoritos" bajo el título de favoritas.
- Carga películas disponibles con `GET http://localhost:8080/api/peliculas`.
- Muestra formulario con `select` para elegir película y botón para añadir.
- Añade favorita con `POST http://localhost:8080/api/usuarios/{usuarioId}/favoritas` enviando `{ peliculaId }`.
- Elimina favorita con `DELETE http://localhost:8080/api/usuarios/{usuarioId}/favoritas/{peliculaId}`.
- Tras añadir o eliminar, refresca la lista de favoritas.
- Evita duplicados ocultando en el desplegable películas que ya están en favoritas.
- Mantiene envío de JWT en `Authorization: Bearer <token>` y mensajes simples de éxito/error.

## Ajuste en contexto de autenticación

- `src/context/AuthContext.jsx`: añade `getToken()` para reutilizar el JWT en peticiones protegidas.

## Página de películas

- `src/pages/PeliculasPage.jsx`: implementa página privada "Archivo de películas".
- Incluye formulario "Añadir nueva película" con campos: título, descripción, género, fecha de publicación y duración.
- Carga listado completo con `GET http://localhost:8080/api/peliculas`.
- Crea películas con `POST http://localhost:8080/api/peliculas` enviando `{ titulo, descripcion, genero, duracionMinutos, fechaEstreno }`.
- Elimina películas con `DELETE http://localhost:8080/api/peliculas/{id}`.
- Incluye botón de detalle (icono ojo) que navega a `/peliculas/:id`.
- Tras crear o eliminar, refresca el listado y muestra mensajes simples de éxito/error.
- Mantiene envío de JWT en cabecera `Authorization: Bearer <token>`.

## Confirmación al eliminar película

- `src/pages/PeliculasPage.jsx`: el botón de papelera ahora abre un cuadro de diálogo de confirmación.
- Opción "Sí": ejecuta la eliminación real de la película.
- Opción "No": cierra el diálogo sin eliminar.

## Paginación y ordenación en PeliculasPage

- `src/pages/PeliculasPage.jsx`: implementa paginación y ordenación en el listado de películas.
- **Paginación**: 
  - Estado: `page` (página actual, 0-indexed), `totalPages` (total de páginas), `PAGE_SIZE` = 5 películas por página
  - Parámetros URL: `?page=0&size=5`
  - El backend devuelve objetos con estructura `Page` (content, totalPages, number) o arrays simples
  - Controles: botones "Anterior" y "Siguiente", indicador "Página X de Y", deshabilitación automática al alcanzar límites
  - Refresa con la ordenación actual al cambiar de página
  
- **Ordenación toggle**:
  - Parámetros URL: `?sortBy=campo&direction=asc|desc`
  - Dos botones: "Ordenar por nombre" (campo `titulo`), "Ordenar por duración" (campo `duracionMinutos`)
  - Comportamiento toggle: asc → desc → asc → ...
  - Muestra indicador visual (↑ para ascendente, ↓ para descendente) en el botón activo
  - Al aplicar ordenación, resetea la página a 0
  
- **Construcción de URL**:
  - Usa `URLSearchParams` para construcción segura: `{ page, size, sortBy, direction }`
  - Solo añade parámetros si tienen valor (sort solo si hay orderBy activo)
  - En `loadPeliculas(targetPage, targetSort)`, divide el sortBy por coma para obtener field y direction
  
- **Compatibilidad con respuestas**:
  - Si respuesta es array simple: establece películas directamente, totalPages = 1
  - Si respuesta es objeto Page: extrae content, totalPages, number del objeto
  
- Mantiene envío de JWT en cabecera `Authorization: Bearer <token>`.
- Tras crear o eliminar película, refesca el listado con la página y ordenación actual.

## Detalle de película (PeliculaDetallePage)

- `src/pages/PeliculaDetallePage.jsx`: implementa la página privada de detalle con el título "Detalles de la película".
- Usa el id de ruta (`/peliculas/:id`) para cargar datos con `GET http://localhost:8080/api/peliculas/{id}`.
- Muestra datos principales de la película: título, género, fecha de estreno, fecha de creación/publicación, descripción y duración.
- Incluye tabla de comentarios con columnas: Autor (`autorNombre`), Fecha de publicación (`fechaComentario`) y Comentario (`texto`).
- Incluye tabla de valoraciones con columnas: Autor (`autorNombre`), Fecha de publicación (`fechaValoracion`) y Puntuación (`puntuacion`).
- Si no hay datos en listas, muestra mensajes simples: "No hay comentarios" y "No hay valoraciones".
- Muestra mensajes de carga y error simples.

## Ampliación de detalle: volver, editar, comentar y valorar

- `src/pages/PeliculaDetallePage.jsx`: añade botón "Volver" al lado del título de la película para regresar a `/peliculas` con React Router.
- Añade botón "Modificar datos de la película" debajo de los datos principales.
- El botón de modificación funciona en modo toggle: muestra/oculta el formulario sin enviar al cerrarlo.
- Formulario de edición de película con campos editables: `titulo`, `genero`, `descripcion`, `duracionMinutos`, `fechaEstreno`.
- Guarda cambios con `PUT http://localhost:8080/api/peliculas/{id}` y recarga los datos del detalle al finalizar correctamente.
- En "Comentarios", añade botón "Añadir comentario" con formulario toggle y envío a `POST http://localhost:8080/api/peliculas/{id}/comentarios`.
- En "Valoraciones", añade botón "Añadir valoración" con formulario toggle y envío a `POST http://localhost:8080/api/peliculas/{id}/valoraciones`.
- Tras añadir comentario o valoración, recarga el detalle para refrescar tablas y muestra mensaje simple de éxito.
- Para `autorId`, reutiliza el token actual y obtiene el id de usuario con `GET http://localhost:8080/api/usuarios/me`.
- Mantiene uso de `fetch` (sin axios) y JWT en cabecera `Authorization: Bearer <token>`.

## Instalación de Tailwind CSS

- Paquetes instalados: `tailwindcss` y `@tailwindcss/vite` (Tailwind CSS v4).
- El proyecto usa Vite 7 + React 19, por lo que corresponde Tailwind v4 con plugin nativo de Vite.
- No se crearon `tailwind.config.js` ni `postcss.config.js` (no necesarios en Tailwind v4).
- `vite.config.js`: añadido `import tailwindcss from '@tailwindcss/vite'` y `tailwindcss()` en el array de plugins.
- `src/index.css`: añadida directiva `@import "tailwindcss";` (equivalente v4 a las tres directivas `@tailwind`).
- El `content` se detecta automáticamente por el plugin sin configuración adicional.

## Layout general y Navbar con Tailwind

- `src/App.jsx`: toda la app envuelta en `<div className="min-h-screen bg-gray-50 text-gray-800">`.
- `src/App.jsx`: contenido de páginas dentro de `<main className="max-w-6xl mx-auto px-4 py-8">` para centrado y padding uniforme.
- `src/components/Navbar.jsx`: reescrita con Tailwind, lógica de autenticación intacta.
  - Fondo `bg-indigo-700` con `shadow-md`.
  - Nombre de la app "Archivo de Películas" como `NavLink` a `/` en blanco y bold.
  - Links secundarios (`Películas`, `Perfil`, `Register`) en `text-indigo-200`, activo en `text-white font-semibold underline`.
  - Botones `Login` y `Logout` destacados en blanco con texto índigo (`bg-white text-indigo-700`).
  - Diseño flex con `justify-between` y `gap-6`, responsive y alineado con el contenedor de App.
- `src/pages/HomePage.jsx`: actualizada con clases Tailwind básicas (`text-3xl font-bold text-gray-800`).
- Paleta de colores definida: índigo principal, fondo gris claro (`bg-gray-50`), tarjetas blancas, texto gris oscuro.

## Mejora visual de Login y Register con Tailwind

- `src/pages/LoginPage.jsx`: rediseñada visualmente manteniendo intacta la lógica de autenticación y `fetch`.
  - Contenedor centrado vertical y horizontal con altura visible (`min-h-[calc(100vh-4rem)]`).
  - Tarjeta blanca (`bg-white`) con esquinas redondeadas (`rounded-2xl`), sombra suave (`shadow-md`), padding amplio y ancho máximo razonable (`max-w-md`).
  - Formulario con labels visibles, campos separados por bloques y estilos de input consistentes (borde, padding, `focus:ring-indigo-500`).
  - Botón principal de login en índigo (`bg-indigo-600` + hover).
  - Mensaje de error integrado visualmente en bloque rojo suave con borde.
  - Enlace inferior con `Link` a `/register`.

- `src/pages/RegisterPage.jsx`: rediseñada visualmente manteniendo intacta la lógica de registro y `fetch`.
  - Mismo patrón de layout centrado y tarjeta blanca para coherencia visual con Login.
  - Campos de nombre, email y contraseña con labels e inputs estilizados con Tailwind.
  - Botón principal de registro en índigo (`bg-indigo-600` + hover).
  - Mensajes de éxito y error mejor integrados en bloques de estado con color y borde.
  - Enlace inferior con `Link` a `/login`.

- Ambos formularios mantienen diseño responsive simple usando `w-full` y `max-w-md`.
- No se modificaron endpoints, autenticación, ni flujo funcional de los formularios; solo presentación visual.

## Mejora visual de Perfil con Tailwind

- `src/pages/PerfilPage.jsx`: rediseñada visualmente manteniendo intacta la lógica de perfil, edición y favoritas.
- Estructura principal en tarjeta blanca (`bg-white`) con esquinas redondeadas (`rounded-2xl`), sombra suave (`shadow-md`) y padding amplio para mantener coherencia con Login/Register.
- Título principal actualizado a estilo más claro y jerarquía visual consistente.

- **Sección de datos del usuario**:
  - Bloque interno con borde suave y separación visual (`border`, `rounded-xl`, `p-4/p-5`).
  - Tabla de datos con tipografía y espaciado uniformes.
  - Soporte visual para textos largos en id de usuario (`break-all`).

- **Formulario de edición de usuario**:
  - Labels visibles y inputs con borde/padding/foco índigo (`focus:ring-indigo-500`).
  - Botón principal de guardar en índigo (`bg-indigo-600`).
  - Botón secundario de cancelar con variante clara en índigo (`bg-indigo-100`).
  - Mensajes de error y éxito integrados en bloques con borde y fondo.

- **Sección de favoritas**:
  - Botón "Añadir película a favoritos" en color principal índigo.
  - Formulario de alta integrado en bloque suave (`bg-gray-50`, `border`, `rounded-lg`).
  - Select y botón con estilos consistentes con el resto de formularios.

- **Tabla de películas favoritas**:
  - Cabecera diferenciada (`bg-gray-100`) y filas con separación (`border-t`).
  - Espaciado claro en celdas (`px-4 py-3`).
  - Hover suave por fila (`hover:bg-gray-50`).
  - Contenedor responsive horizontal con `overflow-x-auto`.
- **Diálogo de confirmación**:
  - Estilo visual alineado con la UI: borde, sombra, esquinas redondeadas y botones índigo.

- No se modificaron endpoints, autenticación, JWT ni flujo funcional de la página; solo presentación visual.

## Mejora visual de PeliculasPage con Tailwind

- `src/pages/PeliculasPage.jsx`: rediseñada visualmente manteniendo intacta la lógica de creación, listado, ordenación, paginación, navegación y borrado.
- Layout principal con espaciado consistente y jerarquía de título alineada al resto de páginas.

- **Sección "Añadir nueva película"**:
  - Contenedor tipo tarjeta (`bg-white`, `rounded-2xl`, `shadow-md`) con padding amplio.
  - Formulario con labels visibles e inputs/textarea estilizados (`border`, `rounded-lg`, `focus:ring-indigo-500`).
  - Distribución responsive de campos con grid para mejorar legibilidad.
  - Botón principal en índigo (`bg-indigo-600` + hover).

- **Sección "Listado completo de películas"**:
  - Segunda tarjeta con mismo estilo visual para mantener coherencia.
  - Botones de ordenación integrados con estilo secundario índigo (`bg-indigo-100`, `text-indigo-700`) y soporte de indicador toggle existente.

- **Tabla de películas**:
  - Contenedor responsive (`overflow-x-auto`) con borde y esquinas redondeadas.
  - Cabecera diferenciada (`bg-gray-100`) y tipografía de columna más clara.
  - Filas con separación (`border-t`) y hover suave (`hover:bg-gray-50`).
  - Espaciado uniforme en celdas (`px-4 py-3`) para lectura más cómoda.

- **Botones por fila**:
  - "Ver" con estilo secundario índigo.
  - "Eliminar" con estilo de peligro rojo (`bg-red-100` / `text-red-700`).

- **Paginación y confirmación de borrado**:
  - Controles de paginación estilizados en índigo, coherentes con el resto de la interfaz.
  - Diálogo de confirmación de borrado con borde, sombra, esquinas redondeadas y acciones visualmente diferenciadas.

- No se modificaron endpoints, autenticación, JWT ni flujo funcional de la página; solo presentación visual.

## Mejora visual de PeliculaDetallePage con Tailwind

- `src/pages/PeliculaDetallePage.jsx`: rediseñada visualmente manteniendo intacta la lógica de carga de detalle, edición, comentarios y valoraciones.
- Layout principal ajustado con ancho máximo razonable y separación vertical consistente (`max-w-4xl mx-auto space-y-6`).

- **Cabecera y datos de la película**:
  - Contenedor principal convertido en tarjeta blanca (`bg-white`, `rounded-2xl`, `shadow-md`, `p-6`).
  - Cabecera reorganizada con `flex` para alinear mejor el título y el botón de volver.
  - Botón “Volver” con estilo secundario coherente en índigo (`bg-indigo-100`, `text-indigo-700`).
  - Datos principales mostrados en una rejilla más clara usando `dl` responsive para mejorar la lectura.

- **Edición de película**:
  - Botón “Modificar datos de la película” actualizado con estilo primario índigo.
  - Formulario de edición mostrado en un bloque diferenciado (`bg-gray-50`, `border`, `rounded-xl`) para separarlo visualmente del resto.
  - Inputs, textarea y fecha estilizados con el mismo lenguaje visual del resto de formularios del proyecto.
  - Botón secundario de cancelar añadido con estilo neutro coherente.

- **Comentarios y valoraciones**:
  - Ambas secciones convertidas en tarjetas blancas independientes para reforzar jerarquía visual.
  - Cabeceras de sección mejoradas con distribución `flex` entre título y botón de acción.
  - Botones “Añadir comentario” y “Añadir valoración” integrados con estilo índigo.
  - Formularios toggle presentados dentro de bloques suaves y diferenciados visualmente.
  - Tablas envueltas en contenedores responsive con borde, cabecera `bg-gray-100` y filas con `hover:bg-gray-50`.

- **Consistencia visual general**:
  - Se refuerza la coherencia con Login, Register, Perfil y Películas usando tarjetas blancas, sombras suaves y acentos índigo.
  - No se modificaron endpoints, autenticación, JWT ni flujo funcional de la página; solo presentación visual.

## Ajustes leves de consistencia visual entre PerfilPage, PeliculasPage y PeliculaDetallePage

- `src/pages/PeliculaDetallePage.jsx`: se ajusta para igualar detalles visuales con `PeliculasPage`.
  - Botones principales y secundarios alineados con las mismas alturas, padding y paleta (`bg-indigo-600`, `bg-indigo-100`).
  - Título, colores de texto y tonos de tablas armonizados con la página de películas.
  - Contenedor principal ampliado para coincidir con el ancho visual usado en `PeliculasPage`.

- `src/pages/PeliculasPage.jsx` y `src/pages/PeliculaDetallePage.jsx`: se reorganiza la composición general para seguir el patrón de `PerfilPage`.
  - El título principal pasa a estar dentro de un cuadro blanco principal.
  - Las secciones internas quedan como bloques con borde dentro de ese contenedor exterior.
  - Se mantiene intacta toda la lógica de formularios, tablas, navegación y peticiones.

- `src/pages/PerfilPage.jsx`: el cuadro blanco principal se amplía de `max-w-5xl` a `max-w-6xl` para coincidir con el ancho usado en `PeliculasPage`.

- Resultado visual general:
  - `PerfilPage`, `PeliculasPage` y `PeliculaDetallePage` comparten ahora la misma jerarquía de layout.
  - Se refuerza la consistencia entre anchos, títulos, bloques internos y botones.
  - No se modificaron endpoints, autenticación ni flujo funcional; solo presentación visual y disposición de contenedores.

## Instalación y configuración de shadcn/ui

- Se integra `shadcn/ui` sobre el proyecto actual React + Vite + Tailwind CSS sin cambiar la lógica existente.
- Inicialización ejecutada con CLI de `shadcn` para plantilla `vite` y base `radix`.

- **Configuración base y aliases**:
  - `vite.config.js`: añade alias `@` apuntando a `./src` usando `fileURLToPath(new URL('./src', import.meta.url))`.
  - `jsconfig.json`: creado para que el editor resuelva imports `@/*` hacia `src/*`.
  - `components.json`: creado con la configuración de `shadcn/ui`, aliases y referencia al CSS principal `src/index.css`.

- **Dependencias añadidas**:
  - `package.json`: incorpora dependencias necesarias para `shadcn/ui` y su base visual (`shadcn`, `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `tw-animate-css`, `@fontsource-variable/geist`).

- **Utilidades y componentes base**:
  - `src/lib/utils.js`: creado con la utilidad `cn(...)` para combinar clases Tailwind usando `clsx` y `tailwind-merge`.
  - `src/components/ui/button.jsx`: creado como primer componente `shadcn/ui` disponible para reutilización.

- **Estilos globales**:
  - `src/index.css`: actualizado por el CLI para importar `tw-animate-css`, `shadcn/tailwind.css` y la fuente `Geist`, además de registrar variables de tema y estilos base.

- **Prueba mínima no intrusiva**:
  - `src/pages/HomePage.jsx`: añade un botón de prueba importado desde `@/components/ui/button` para verificar que `shadcn/ui` funciona sin alterar la lógica de la aplicación.

- **Resultado**:
  - El proyecto queda listo para añadir más componentes como `Button`, `Input`, `Card`, `Dialog` y `Table` mediante el CLI.
  - No se rehizo ninguna página completa ni se sustituyeron todavía componentes existentes.
  - Se validó la integración con `npm run build` y la compilación terminó correctamente.

## Integración de shadcn/ui en Login y Register

- `src/components/ui/card.jsx`: añadido con el CLI de `shadcn/ui` para usar tarjetas reutilizables en formularios.
- `src/components/ui/input.jsx`: añadido con el CLI de `shadcn/ui` para sustituir inputs nativos manteniendo compatibilidad con los estados existentes.

- `src/pages/LoginPage.jsx`: actualizada para usar componentes `Card`, `CardHeader`, `CardContent`, `CardTitle`, `CardDescription`, `Input` y `Button`.
  - Se mantiene intacta la lógica de autenticación, `useEffect`, `handleSubmit`, `fetch` y navegación.
  - El formulario sigue centrado en pantalla y conserva labels y mensaje de error.
  - Se combinan clases Tailwind existentes con estilos de `shadcn/ui` para mantener la estética índigo del proyecto.

- `src/pages/RegisterPage.jsx`: actualizada con el mismo patrón visual basado en `Card`, `Input` y `Button`.
  - Se mantiene intacta la lógica de registro, estados, `handleSubmit`, `fetch`, mensajes y redirección a login.
  - Se respetan los labels, mensajes de error y éxito y el layout centrado ya existente.

- **Resultado**:
  - Login y Register ahora usan componentes de `shadcn/ui` sin rehacer completamente las páginas.
  - No se modificaron endpoints ni flujo funcional; solo contenedor, inputs y botón principal.
  - Se validó el cambio con `npm run build` y la compilación terminó correctamente.

## Sustitución de confirmaciones por Dialog de shadcn/ui

- `src/components/ui/dialog.jsx`: añadido con el CLI de `shadcn/ui` para disponer de un modal accesible y reutilizable.

- `src/components/ConfirmModal.jsx`: reimplementado internamente usando `Dialog` y `Button` de `shadcn/ui`.
  - Mantiene la misma API existente: `isOpen`, `message`, `onCancel`, `onConfirm`, `isConfirming`, `confirmLabel` y `cancelLabel`.
  - Añade título fijo "Confirmar eliminación", overlay, contenido centrado y pie de acciones con botones reutilizables.
  - El cierre del modal sigue delegando en `onCancel` y la acción principal sigue ejecutando `onConfirm`.

- `src/pages/PeliculasPage.jsx` y `src/pages/PerfilPage.jsx`: no necesitan cambios en la lógica de borrado.
  - Continúan reutilizando `ConfirmModal` con los mismos estados y callbacks ya existentes.
  - La confirmación de eliminación de películas y favoritas queda visualmente unificada con el mismo componente.

- **Resultado**:
  - Se mejora la UI de confirmación sin tocar endpoints ni lógica de eliminación.
  - El modal queda centrado, con overlay y acciones visualmente más consistentes con el resto de componentes de `shadcn/ui`.
  - Se validó la integración con `npm run build` y la compilación terminó correctamente.

## Integración de Table de shadcn/ui en PeliculasPage

- `src/components/ui/table.jsx`: añadido con el CLI de `shadcn/ui` para disponer de una tabla reutilizable y consistente con el resto de la librería.

- `src/pages/PeliculasPage.jsx`: actualizada para sustituir la tabla HTML actual por componentes `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead` y `TableCell`.
  - Se mantienen intactas las columnas existentes: título, descripción, género, duración y fecha de publicación.
  - Se mantienen intactos los botones de acción de cada fila: ver detalle y eliminar.
  - Los botones de acción dentro de la tabla pasan a usar `Button` de `shadcn/ui`.
  - No se modifica la lógica de `fetch`, paginación, ordenación, estado ni endpoints.

- **Mejora visual aplicada**:
  - Cabecera más clara usando la capa visual de `Table` y fondo suave.
  - Filas más limpias y consistentes con hover suave.
  - Contenedor de tabla con borde y esquinas redondeadas para alinearlo con el resto de la UI.

- **Resultado**:
  - La tabla de películas ahora usa `shadcn/ui` sin rehacer el componente completo.
  - Se mantiene toda la lógica funcional existente.
  - Se validó el cambio con `npm run build` y la compilación terminó correctamente.

## Añadir página 404 con React Router

- `src/pages/NotFoundPage.jsx`: creada como nueva página para rutas inexistentes.
  - Muestra un título grande `404`.
  - Incluye el texto `Página no encontrada` y un mensaje explicativo breve.
  - Añade un botón para volver al inicio usando `Link` hacia `/`.
  - Usa Tailwind para un diseño centrado en pantalla, limpio y coherente con el resto de la aplicación.
  - Reutiliza `Button` de `shadcn/ui` para mantener consistencia visual con la UI actual.

- `src/routes/AppRoutes.jsx`: actualizada para registrar la ruta comodín al final del árbol de rutas.
  - Se añade `import NotFoundPage from '../pages/NotFoundPage';`.
  - Se añade `<Route path="*" element={<NotFoundPage />} />` como última ruta.
  - No se modifica la estructura ni la lógica de las rutas existentes.

- **Resultado**:
  - La aplicación ahora muestra una página 404 cuando el usuario accede a una ruta no existente.
  - Se mantiene intacta la estructura actual de React Router.
  - Se validó que no hubiera errores de editor en los archivos modificados.

