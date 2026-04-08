# PROMPTS.md

## Prompt 1 - Base SPA inicial

Quiero empezar la nueva fase frontend de este proyecto en React. Es MUY IMPORTANTE que respetes la estructura actual del proyecto y que construyas la base poco a poco, sin intentar hacer toda la aplicación de golpe.

Quiero crear una SPA con estas páginas:
- Inicio
- Login
- Register
- Películas
- Perfil del usuario conectado
- Pantalla de detalle de película

Condiciones importantes:
- Las páginas Películas, Perfil y Pantalla de película deben ser privadas.
- Debe usarse React Router.
- Debe usarse Link/NavLink, nunca <a href>.
- De momento quiero solo la estructura base, no toda la lógica completa ni el diseño final bonito.
- Quiero una solución sencilla y clara.

Necesito que hagas lo siguiente:

1. Analiza la estructura actual del frontend React y respétala.
2. Crea la base de rutas con React Router para estas páginas:
	- /
	- /login
	- /register
	- /peliculas
	- /perfil
	- /peliculas/:id
3. Crea los componentes o páginas vacías necesarias para cada ruta, con contenido mínimo temporal para comprobar que funcionan.
4. Crea una Navbar básica con navegación usando Link o NavLink.
5. Deja preparada una estructura clara de carpetas, por ejemplo separando páginas, componentes y rutas, pero sin reorganizar innecesariamente lo que ya exista.
6. Deja preparadas las rutas privadas para más adelante, aunque si quieres puedes crear ya un componente ProtectedRoute básico.
7. Explica qué archivos has creado y cuáles has modificado.

Importante:
- No implementes todavía toda la autenticación.
- No conectes todavía toda la API.
- No añadas todavía Tailwind ni shadcn/ui en este paso.
- No intentes hacer toda la app completa de una vez.
- Antes de escribir mucho código, explícame primero qué estructura vas a crear y qué archivos vas a tocar.
- Usa nombres claros y comentarios sencillos en las partes importantes.

## Prompt 2 - Documentación inicial

Sí, me parece bien, además cuando termines crea un archivo AGENTS.md explicando:
- qué se ha implementado
- qué archivos se han creado o modificado
- cómo funciona la autenticación en frontend

Además crea un archivo llamado PROMPTS.md donde guardes los prompts que te voy mandando.

## Prompt 3 - Autenticación básica real

Ahora quiero implementar la autenticación real en el cliente, pero sin hacer todavía toda la app completa.

Objetivo:
- Implementar la autenticación básica en React
- Hacer que las rutas privadas funcionen de verdad
- Preparar la base para conectar con el backend Spring Boot que devuelve un JWT en el login

Necesito que hagas lo siguiente:

1. Crea una forma sencilla de gestionar autenticación en el frontend, por ejemplo con Context API o una solución simple similar.
2. Guarda el token JWT en localStorage al iniciar sesión.
3. Crea funciones básicas para:
	- login
	- logout
	- comprobar si el usuario está autenticado
	- obtener el token almacenado
4. Modifica ProtectedRoute para que deje pasar solo si hay token y, si no, redirija a /login.
5. Modifica la Navbar para que refleje el estado:
	- si no hay sesión, mostrar Login y Register
	- si hay sesión, mostrar Perfil y Logout
6. No implementes todavía toda la lógica de obtener el usuario real desde /usuarios/me, solo la autenticación básica con token.
7. No añadas todavía Tailwind ni diseño final.
8. Usa nombres claros y comentarios sencillos.

Importante:
- No rehagas toda la estructura.
- No uses <a href>, usa Link/NavLink.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a crear o modificar.

## Prompt 4 - Login real con backend

Quiero implementar ahora el login real en este frontend React, conectándolo con mi backend Spring Boot que ya devuelve un JWT. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, las rutas y componentes que ya están creados, y que no rehagas cosas innecesarias.

Ahora quiero hacer el login real con fetch.

Objetivo:
- conectar la página de login con el endpoint real del backend
- enviar email y password
- recibir el token JWT
- guardarlo en localStorage
- actualizar el estado de autenticación
- redirigir al usuario a una página privada después del login
- mantener una solución sencilla y clara, apropiada para un proyecto de estudiante

Necesito que hagas lo siguiente:

1. Implementa el formulario de login real en LoginPage.
2. Haz la petición fetch al endpoint de login del backend.
3. Envía email y password en el body.
4. Si el login es correcto, guarda el token JWT en localStorage.
5. Actualiza el estado de autenticación del cliente.
6. Redirige al usuario después del login, por ejemplo a /peliculas o /perfil.
7. Si hay error, muestra un mensaje sencillo en pantalla.
8. No uses axios, hazlo con fetch.
9. Deja el código preparado para reutilizar luego el token en otras peticiones protegidas.
10. Explica qué archivos has modificado y qué hace cada cambio.

Más datos:
El endpoint de login es: POST http://localhost:8080/api/auth/login
Body que espera:
{
  "email": "string",
  "password": "string"
}
Respuesta:
{
	 "token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiI2OWNjZWQ0M2E0ZmIxODgwZjFjYmFiZGMiLCJpYXQiOjE3NzUwNTczNjcsImV4cCI6MTc3NTE0Mzc2N30.J32RjkULvHo-1VU5nVhE0Iml-_gHtTNT_zPvotFjcz3Yyq76nbkK26r21DGUdY1C2kbPd3ogO5ype065E1Qitw",
	 "id": "69cced43a4fb1880f1cbabdc",
	 "nombre": "ricardo",
	 "email": "ricardo@correo.com",
	 "fechaRegistro": "2026-04-01"
}

Importante:
- No rehagas toda la app.
- No añadas todavía el register en este paso.
- No hagas todavía el diseño final bonito.
- Usa nombres claros y comentarios sencillos.
- Antes de escribir mucho código, explícame primero qué archivos vas a tocar y cómo vas a conectar el login con el sistema de autenticación ya creado.

## Prompt 5 - Register real con backend

Quiero implementar ahora el register real, conectándolo con mi backend Spring Boot. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, las rutas y componentes que ya están creados, y que no rehagas cosas innecesarias.

Ahora quiero hacer el registro real con fetch.
Necesito que hagas lo siguiente:

1. Implementa el formulario de registro real en RegisterPage.
2. Haz la petición fetch al endpoint de register del backend.
3. Envía en el body los campos que necesite mi API para registrar usuario.
4. Si el registro es correcto, muestra un mensaje de éxito y redirige al usuario al login.
5. Si hay error, muestra un mensaje sencillo en pantalla.
6. No uses axios, hazlo con fetch.
7. Mantén el código claro y fácil de entender.
8. Explica qué archivos has modificado y qué hace cada cambio.

Importante:
- No rehagas toda la app.
- No toques el login si no es necesario.
- No añadas todavía el diseño final bonito.
- Usa nombres claros y comentarios sencillos.
- Antes de escribir mucho código, explícame primero qué archivos vas a tocar y cómo vas a conectar RegisterPage con el backend.

Detalles del backend:
- Endpoint register: http://localhost:8080/api/auth/register
- Método: POST
- Body esperado:
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "miPassword123"
}

Usa exactamente este endpoint y este formato, no inventes otros.

## Prompt 6 - Perfil del usuario autenticado

Quiero implementar ahora la página de perfil del usuario autenticado en este frontend React. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, los componentes y rutas ya creados, y que no rehagas cosas innecesarias.

Esta página será la que hemos creado, PerfilPage.

Objetivo:
- crear una página de perfil clara y ordenada
- mostrar los datos del usuario autenticado
- permitir editar solo nombre y contraseña
- mostrar debajo las películas favoritas del usuario
- mantener una solución sencilla y apropiada para un proyecto de estudiante

Quiero que la página tenga lo siguiente:

1. Un título principal, por ejemplo “Página de Perfil”.
2. Debajo, una zona que represente bien los datos del usuario autenticado, en tabla o en el formato que mejor quede.
3. Mostrar los datos del usuario, como mínimo:
	- nombre
	- email
	- fecha de registro
	- id de usuarior
4. Un botón de “Cambiar nombre de usuario”.
5. Al pulsarlo, mostrar un formulario para modificar solo:
	- nombre
6. El email no se debe editar y la fecha de registro y el id tampoco. Tampoco se puede modificar la contraseña.
7. Al enviar el formulario, hacer la petición al backend para actualizar los datos del usuario en la base de datos.
8. Mostrar mensajes sencillos de éxito o error al actualizar.
9. Debajo de los datos del usuario, mostrar una sección con título “Películas marcadas como favoritas”.
10. En esa sección, mostrar una tabla con:
	- a la izquierda, el nombre de la película
	- despues el género
	- a continuación la fecha de estreno, si fuera null escribe "Sin Fecha de Estreno"
	- a la derecha, la fecha en que fue agregada a favoritas
11. Obtener los datos del usuario autenticado desde el endpoint correspondiente:
GET http://localhost:8080/api/usuarios/me
{
  "id": "507f1f77bcf86cd799439011",
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "fechaRegistro": "2026-04-01",
  "favoritas": [ ]
}
12. Obtener las favoritas desde el endpoint correspondiente:
GET http://localhost:8080/api/usuarios/me/favoritas
[
  {
	 "id": "abc123",
	 "titulo": "Inception",
	 "descripcion": "A mind-bending thriller...",
	 "genero": "Sci-Fi",
	 "duracionMinutos": 148,
	 "fechaEstreno": "2010-07-16",
	 "fechaCreacion": "2026-04-01",
	 "comentarios": [...],
	 "valoraciones": [...]
  }
]
13. En las peticiones protegidas, enviar el token JWT en la cabecera Authorization.
14. Mantén el código claro, con nombres sencillos y comentarios simples en las partes importantes.

Importante:
- No añadas todavía la funcionalidad de agregar películas a favoritos desde esta página.
- Esa funcionalidad se hará más adelante desde la página de películas.
- No rehagas toda la app.
- No uses <a href>, usa la navegación ya existente con React Router.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a crear o modificar y cómo vas a conectar esta página con la API.

Detalles del backend:
- Endpoint para usuario autenticado: GET http://localhost:8080/api/usuarios/me
- Endpoint para favoritas del usuario autenticado: GET http://localhost:8080/api/usuarios/me/favoritas
- Endpoint para actualizar usuario autenticado o usuario actual: PUT http://localhost:8080/api/usuarios/{id}
{
  "nombre": "Juan Pérez"
}

## Prompt 7 - Extender perfil con cambio de contraseña

Quiero modificar la página de perfil en este frontend React para permitir también cambiar la contraseña del usuario.

Ahora mismo ya puedo editar el nombre de usuario. Quiero añadir también la edición de contraseña.

Objetivo:
- añadir campo contraseña en el formulario de edición
- enviar la contraseña en texto plano al backend
- mantener una solución sencilla y clara

Necesito que hagas lo siguiente:

1. Añade un campo de tipo password en el formulario de edición de usuario.
2. Opcional: añade un segundo campo de confirmación de contraseña y valida que coincidan antes de enviar.
3. Incluye la contraseña en el body del fetch cuando se actualicen los datos.
4. Si el campo contraseña está vacío, no enviarlo o no modificarla.
5. Mantén el resto del formulario como está.
6. No cifres la contraseña en el frontend, envíala como string.
7. Mantén el envío del token JWT en la cabecera Authorization.
8. Muestra mensajes simples de éxito o error.
9. Cambia el texto del botón de "Cambiar nombre de usuario" por "Modificar datos de usuario".

Importante:
- No rehagas toda la página.
- No cambies la estructura existente.
- Usa nombres claros y comentarios sencillos.
- Antes de escribir código, explícame qué parte del formulario vas a modificar.

## Prompt 8 - Gestión de favoritas desde PerfilPage

Quiero modificar la página de perfil en este frontend React. Es MUY IMPORTANTE que respetes la estructura actual del proyecto y no rehagas lo que ya funciona.

Ahora mismo, en la página de perfil ya se muestran los datos del usuario y debajo una sección de “Películas favoritas”. Quiero añadir justo debajo del título de esa sección un botón para poder añadir películas a favoritos.

Objetivo:
- añadir un botón “Añadir película a favoritos”
- al pulsarlo, mostrar un pequeño formulario
- en ese formulario, cargar un desplegable con todas las películas disponibles desde GET /api/peliculas
- permitir seleccionar una película y añadirla a favoritas
- refrescar la lista de favoritas después de añadirla
- que cada pelicula favorita de la tabla tenga un boton de eliminar.
- mantener una solución sencilla y clara.

Necesito que hagas lo siguiente:

1. En la sección “Películas favoritas”, justo debajo del título, añade un botón tipo “Añadir película a favoritos”.
2. Al pulsar el botón, muestra un formulario sencillo.
3. Ese formulario debe tener:
	- un desplegable/select con todas las películas disponibles
	- un botón al lado para añadir la película seleccionada a favoritas
4. Las películas del desplegable se obtienen desde este endpoint:
	- GET http://localhost:8080/api/peliculas
5. Al pulsar el botón de añadir:
	- hacer la petición al endpoint correspondiente del backend para añadir la película a favoritos del usuario autenticado:
	POST http://localhost:8080/api/usuarios/{usuarioId}/favoritas
	- enviar el token JWT en la cabecera Authorization si el endpoint es protegido
6. Cuando se añada correctamente:
	- mostrar un mensaje sencillo de éxito
	- actualizar o recargar la lista de películas favoritas
7. Si hay error, mostrar un mensaje sencillo en pantalla.
8. Mantén el código claro, con nombres sencillos y comentarios simples.
9. Añade también en la tabla de peliculas, al lado de cada pelicula un botón con el icono de una papelera para borrar una pelicula que ya pertenece a favoritos.

Si es posible, evita mostrar en el desplegable películas que ya estén en favoritas. Si eso complica mucho el código, al menos controla que no se dupliquen.

Importante:
- No rehagas toda la página de perfil.
- No cambies la estructura actual más de lo necesario.
- No uses axios, usa fetch.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a modificar y cómo vas a cargar las películas y actualizar favoritas.

Detalles del backend:
- Endpoint para obtener todas las películas: GET http://localhost:8080/api/peliculas
- Endpoint para añadir una película a favoritas: POST http://localhost:8080/api/usuarios/{usuarioId}/favoritas
{
  "peliculaId": "ID_DE_LA_PELICULA"
}
- Endpoint para eliminar una película a favoritas: DELETE http://localhost:8080/api/usuarios/{usuarioId}/favoritas/{peliculaId}

## Prompt 9 - Implementar PeliculasPage con API real

Quiero implementar ahora la página de películas en este frontend React. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, los componentes y rutas ya creados, y que no rehagas cosas innecesarias.

Esta página debe ser privada y usar los endpoints del backend con el token JWT en la cabecera Authorization cuando haga falta.

Objetivo:
- crear una página llamada PeliculasPage
- incluir una sección para añadir una nueva película
- incluir una sección con el listado completo de películas
- permitir ver el detalle de una película
- permitir eliminar una película
- mantener una solución sencilla y clara

Quiero que la página tenga esta estructura:

1. Un título principal: “Archivo de películas”.
2. Debajo, una primera sección con título: “Añadir nueva película”.
	En esta sección debe haber un formulario completo para crear una película con estos campos:
	- titulo (string)
	- descripcion (string)
	- genero (string)
	- fecha de publicacion(campo fecha)
	- duracion (campo numérico)
	- botón “Crear película”
3. Debajo, una segunda sección con título: “Listado completo de películas”.
4. En esa segunda sección, mostrar una tabla con todas las películas disponibles.
5. Cada fila de la tabla debe mostrar, en este orden:
	- titulo
	- descripcion
	- genero
	- duracion
	- fecha de publicacion
6. Después de esos campos, añadir dos botones por fila:
	- un botón con icono de ojo para ir a la página de detalle de esa película
	- un botón con icono de papelera para eliminar esa película
7. Obtener todas las películas desde el endpoint correspondiente del backend.
8. Crear nuevas películas con el endpoint correspondiente del backend.
9. Eliminar películas con el endpoint correspondiente del backend.
10. Después de crear o eliminar una película, refrescar el listado.
11. Mostrar mensajes sencillos de éxito y error.
12. Usar fetch, no axios.
13. Usar Link o navigate de React Router para ir al detalle de película, nunca <a href>.

Importante:
- No rehagas toda la app.
- No cambies la estructura actual más de lo necesario.
- Mantén el código claro, con nombres sencillos y comentarios simples.
- Si hace falta separar componentes, hazlo de forma lógica pero sencilla.
- Antes de escribir mucho código, explícame primero qué archivos vas a crear o modificar y cómo vas a conectar esta página con la API.

Detalles del backend:
- Endpoint para obtener todas las películas: GET http://localhost:8080/api/peliculas
- Endpoint para crear película: POST http://localhost:8080/api/peliculas
{
  "titulo": "Inception",
  "descripcion": "Un ladrón que roba secretos corporativos a través de los sueños recibe la tarea de implantar una idea en la mente de un objetivo.",
  "genero": "Ciencia ficción",
  "duracionMinutos": 148,
  "fechaEstreno": "2010-07-16"
}
- Endpoint para eliminar película: DELETE http://localhost:8080/api/peliculas/{id}

## Prompt 10 - Confirmación al eliminar en PeliculasPage

En la parte que acabamos de hacer, PeliculasPage, añade un cuadro de diálogo de confirmación para eliminar, al pulsar el botón de eliminar que aparezca este cuadro de diálogo en vez de eliminar directamente, al pulsar sí que se elimine y al pulsar no que se oculte el dialogo, como siempre, prompts.md y agents.md para esta parte y la anterior.

## Prompt 11 - Paginación y ordenación en PeliculasPage

Quiero implementar paginación y ordenación en la página de películas de este frontend React. Es MUY IMPORTANTE que respetes la estructura actual del proyecto y no rehagas lo que ya funciona.

Actualmente, la página de películas carga todas las películas sin paginar. Quiero añadir:
- Paginación de 5 películas por página
- Ordenación por nombre y por duración
- Botones toggle para cambiar entre ascendente y descendente

Necesito que hagas lo siguiente:

1. Modifica la función `loadPeliculas()` en PeliculasPage para:
   - Añadir parámetros `page` (0-indexed) y `size` (5) en la llamada GET a `/api/peliculas`
   - Soportar parámetro `sortBy` y `direction` en la URL
   - Construir la URL así: `?page=0&size=5&sortBy=duracionMinutos&direction=asc`
   - Manejar respuestas del backend en formato Page (con content, totalPages, number) y también arrays simples

2. Añade estado para gestionar:
   - `page`: página actual (0-indexed)
   - `totalPages`: número total de páginas
   - `sortBy`: campo de ordenación (por ejemplo, "titulo" o "duracionMinutos")

3. Añade dos botones en la página:
   - "Ordenar por nombre": ordena por campo `titulo`
   - "Ordenar por duración": ordena por campo `duracionMinutos`

4. Los botones deben ser toggle:
   - Primera pulsación: ascendente (↑)
   - Segunda pulsación: descendente (↓)
   - Tercera pulsación: vuelve a ascendente
   - Muestra un indicador visual (↑/↓) en el botón cuando está activo

5. Añade controles de paginación:
   - Botón "Anterior" (deshabilitado en página 0)
   - Indicador de página: "Página X de Y"
   - Botón "Siguiente" (deshabilitado en última página)

6. Usa `URLSearchParams` para construir los parámetros de la URL de forma segura.

7. Al pulsar crear o eliminar película, vuelve a cargar con la misma página y ordenación actual.

8. Mantén el código claro con nombres sencillos y comentarios simples.

Detalles técnicos:
- PAGE_SIZE = 5 películas por página
- Los parámetros de ordenación usan `sortBy` (nombre del campo) y `direction` (asc/desc)
- Las películas están paginadas desde el backend, que devuelve un objeto con estructura Page
- Soportar también respuestas simples en forma de array (compatibilidad)

Importante:
- No rehagas toda la página.
- No cambies la estructura actual más de lo necesario.
- Mantén el formulario de crear película y la tabla de listado como están.
- Usa fetch, no axios.
- Antes de escribir mucho código, explícame primero qué estados vas a añadir y cómo vas a construir la URL.

## Prompt 12 - Implementar PeliculaDetallePage con API real

Quiero implementar ahora la última página del frontend React: la página de detalle de película. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, las rutas y componentes ya creados, y que no rehagas cosas innecesarias.

Esta página va a ser PeliculaDetallePage que ya tenemos creada.

Objetivo:
- crear una página con el título “Detalles de la película”
- mostrar debajo el título real de la película
- mostrar sus datos principales
- mostrar una tabla de comentarios
- mostrar una tabla de valoraciones
- mantener una solución sencilla y apropiada para un proyecto de estudiante

Quiero que la página tenga esta estructura:

1. Un título principal: “Detalles de la película”.
2. Debajo, otro título con el nombre real de la película.
3. Debajo de ese título, mostrar los datos de la película:
	 - género
	 - fecha de estreno
	 - fecha de creación/publicación
	 - descripción
	 - duración
4. Debajo de esos datos, mostrar dos tablas separadas:
	 - una tabla con título “Comentarios”
	 - una tabla con título “Valoraciones”

La tabla de comentarios debe tener estas columnas:
- Autor
- Fecha de publicación
- Comentario

La tabla de valoraciones debe tener estas columnas:
- Autor
- Fecha de publicación
- Puntuación

Los datos de comentarios y valoraciones ya vienen incluidos dentro de la respuesta del endpoint de detalle de película, así que no quiero llamadas extra para cargarlos.

El endpoint que devuelve los datos es:
- `GET http://localhost:8080/api/peliculas/{id}`

Ejemplo de respuesta real:
{
	"id": "67f2b1c8e4b0f35a12345678",
	"titulo": "Interstellar",
	"descripcion": "Viaje espacial para salvar la humanidad",
	"genero": "Ciencia ficción",
	"duracionMinutos": 169,
	"fechaEstreno": "2014-11-07",
	"fechaCreacion": "2026-04-01",
	"comentarios": [
		{
			"autorId": "67f2b0a1e4b0f35a11111111",
			"autorNombre": "Ricardo",
			"texto": "Peliculón, banda sonora increíble.",
			"fechaComentario": "2026-04-02"
		}
	],
	"valoraciones": [
		{
			"autorId": "67f2b0a1e4b0f35a11111111",
			"autorNombre": "Ricardo",
			"puntuacion": 5,
			"fechaValoracion": "2026-04-02"
		}
	]
}

Necesito que hagas lo siguiente:

1. Usa el id de la URL para cargar la película correspondiente.
2. Haz el fetch al endpoint de detalle de película.
3. Muestra los datos principales de la película de forma clara.
4. Crea la tabla de comentarios usando el array `comentarios`.
5. Crea la tabla de valoraciones usando el array `valoraciones`.
6. Usa `autorNombre` para mostrar el autor en ambas tablas.
7. Usa `fechaComentario` en comentarios y `fechaValoracion` en valoraciones.
8. Si una lista está vacía, muestra un mensaje sencillo como “No hay comentarios” o “No hay valoraciones”.
9. Muestra mensajes simples de carga o error si hace falta.
10. Usa fetch, no axios.
11. Mantén nombres claros y comentarios sencillos en las partes importantes.

Importante:
- No rehagas toda la app.
- No uses `<a href>`, usa React Router.
- No hagas llamadas extra para autor, comentarios o valoraciones.
- Todo debe salir del mismo endpoint de detalle de película.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a crear o modificar y cómo vas a cargar el id de la URL.

## Prompt 13 - Ampliar PeliculaDetallePage con edición, comentarios y valoraciones

Quiero modificar la página de detalle de película en este frontend React. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, las rutas y componentes ya creados, y que no rehagas cosas innecesarias.

Ahora mismo la página de detalle ya muestra:
- título principal “Detalles de la película”
- título de la película
- datos de la película
- tabla de comentarios
- tabla de valoraciones

Quiero ampliarla con nuevas funcionalidades.

Objetivo:
- añadir botón de volver al listado
- permitir añadir comentarios
- permitir añadir valoraciones
- permitir modificar los datos de la película
- mantener una solución sencilla y apropiada para un proyecto de estudiante

Quiero que hagas lo siguiente:

1. Al lado del título de la película, añade un botón “Volver” para regresar al listado de películas usando React Router.

2. Justo debajo de los datos de la película, antes de las tablas de comentarios y valoraciones, añade un botón “Modificar datos de la película”.
	 - Al pulsarlo, debe mostrarse un formulario.
	 - Si se vuelve a pulsar el mismo botón, el formulario debe ocultarse sin enviar nada.
	 - Ese formulario debe permitir modificar solo estos campos:
		 - titulo
		 - genero
		 - descripcion
		 - duracionMinutos
		 - fechaEstreno

3. Al enviar el formulario de modificación, hacer la petición al backend con:
	 - `PUT /api/peliculas/{id}`
	 - usando el id de la película actual
	 - body con los campos modificables

4. Cuando la modificación sea correcta:
	 - mostrar un mensaje sencillo de éxito
	 - recargar o actualizar los datos de la película en pantalla

5. En la sección de comentarios, justo debajo del título “Comentarios”, añade un botón “Añadir comentario”.
	 - Al pulsarlo, mostrar un formulario sencillo con un cuadro de texto
	 - El formulario debe permitir escribir el comentario
	 - Al enviar, hacer la petición:
		 - `POST /api/peliculas/{id}/comentarios`
	 - Body:
		 {
			 "autorId": [usar el id real del usuario logueado],
			 "texto": "comentario escrito"
		 }

6. En la sección de valoraciones, justo debajo del título “Valoraciones”, añade un botón “Añadir valoración”.
	 - Al pulsarlo, mostrar un formulario sencillo
	 - Debe tener un campo numérico para introducir una puntuación del 1 al 10
	 - Al enviar, hacer la petición:
		 - `POST /api/peliculas/{id}/valoraciones`
	 - Body:
		 {
			 "autorId": [usar el id real del usuario logueado],
			 "puntuacion": numero
		 }

7. Después de añadir un comentario o una valoración:
	 - mostrar un mensaje sencillo de éxito
	 - actualizar la información de la película para que las tablas se recarguen

8. Usa los endpoints exactamente así:
- `POST /api/peliculas/{id}/comentarios`
- `POST /api/peliculas/{id}/valoraciones`
- `PUT /api/peliculas/{id}`

9. Usa fetch, no axios.

10. Mantén nombres claros y comentarios sencillos en las partes importantes.

Importante:
- No rehagas toda la página.
- No uses `<a href>`, usa React Router.
- Respeta la estructura actual del proyecto.
- Si ya existe una forma de obtener el usuario autenticado en el frontend, reutilízala para sacar el `autorId`.
- Si no existe una forma clara de obtener el `autorId` del usuario logueado, explícame primero la mejor forma sencilla de hacerlo antes de escribir esa parte.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a modificar y cómo vas a gestionar mostrar/ocultar los formularios.

## Prompt 14 - Instalar y configurar Tailwind CSS

Quiero instalar y configurar Tailwind CSS en este proyecto React creado con Vite. Es MUY IMPORTANTE que no rompas el proyecto actual ni modifiques archivos innecesariamente.

Objetivo:
- instalar Tailwind correctamente
- dejarlo funcionando en todo el proyecto
- no tocar la lógica de la aplicación

Necesito que hagas lo siguiente:

1. Indica los comandos exactos que debo ejecutar para instalar Tailwind en un proyecto React con Vite.
2. Crea o modifica los archivos necesarios:
   - tailwind.config.js
   - postcss.config.js
3. Configura correctamente el content en tailwind.config.js para que analice todos los archivos de src.
4. Añade las directivas de Tailwind en el archivo CSS principal (por ejemplo index.css):
   - @tailwind base;
   - @tailwind components;
   - @tailwind utilities;
5. Asegúrate de que Tailwind se aplica correctamente en toda la app.
6. No cambies componentes existentes ni estilos actuales más de lo necesario.
7. Añade una pequeña prueba en algún componente (por ejemplo un div con clases Tailwind) para verificar que funciona.

Importante:
- No rehagas el proyecto.
- No cambies la estructura.
- No añadas librerías innecesarias.
- Mantén una explicación clara de cada paso.
- Antes de escribir código, explícame qué archivos vas a crear o modificar.

## Prompt 15 - Layout general y navbar con Tailwind

Quiero mejorar ahora el layout general y la navbar de este frontend React usando Tailwind CSS. Es MUY IMPORTANTE que respetes la estructura actual del proyecto, las rutas y componentes ya creados, y que no rehagas cosas innecesarias.

Objetivo:
- crear un layout general limpio y moderno
- mejorar visualmente la navbar
- dar una identidad visual coherente a toda la app
- dejar una base bonita para luego seguir diseñando el resto de páginas
- mantener una solución sencilla.

Quiero este estilo visual:
- color principal: índigo
- fondo general de la app: gris muy claro
- tarjetas y bloques en blanco
- texto en gris oscuro
- botones importantes como login y logout destacados en índigo
- diseño limpio, moderno y fácil de mantener

Necesito que hagas lo siguiente:

1. Crea o mejora un layout general para la aplicación.
2. Haz que toda la app use un fondo general suave y un contenedor centrado con ancho máximo razonable.
3. Mejora la navbar con Tailwind para que tenga un aspecto moderno y limpio.
4. En la navbar:
   - muestra el nombre de la aplicación, por ejemplo "Archivo de Películas"
   - usa Link o NavLink, nunca `<a href>`
   - resalta visualmente el enlace activo
   - si el usuario no está autenticado, muestra Login y Register
   - si el usuario está autenticado, muestra Perfil y Logout
   - haz que Login y Logout destaquen usando el color principal índigo
5. Da a la navbar espaciado, alineación y sombra suave para que quede más profesional.
6. Si tiene sentido, muestra también el nombre del usuario autenticado de forma discreta.
7. Mantén todo responsive de forma sencilla.
8. No cambies la lógica de autenticación ni las rutas, solo mejora la presentación visual y lo mínimo necesario para integrarla en el layout.
9. Usa clases Tailwind claras y fáciles de entender.
10. Añade comentarios sencillos solo si hacen falta.

Importante:
- No rehagas toda la app.
- No cambies componentes o páginas más de lo necesario.
- No añadas todavía shadcn/ui en este paso.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a modificar y cómo vas a organizar el layout y la navbar.

## Prompt 16 - Mejorar visualmente Login y Register con Tailwind

Quiero mejorar visualmente las páginas de Login y Register de este frontend React usando Tailwind CSS. Ahora mismo Login y Register ya funcionan, pero quiero darles un aspecto más profesional y limpio.

Objetivo:
- centrar el contenido en pantalla
- mostrar el formulario dentro de un bloque blanco tipo tarjeta
- dar una apariencia moderna, limpia y profesional
- mantener el color principal índigo en los botones principales
- no cambiar la lógica de login y register

Quiero este diseño:

1. La página debe ocupar toda la altura visible y centrar el contenido tanto vertical como horizontalmente.
2. El formulario debe ir dentro de un bloque blanco/cuadrado o tarjeta centrada.
3. Esa tarjeta debe tener:
	- fondo blanco
	- esquinas redondeadas
	- sombra suave
	- padding amplio
	- ancho razonable para que se vea bien
4. Dentro de la tarjeta debe haber:
	- un título claro (“Login” o “Register”)
	- una pequeña descripción o subtítulo sencillo
	- los campos del formulario bien separados
	- labels visibles para cada campo
	- inputs claramente visibles, con borde, padding y buen espaciado
5. Los botones principales de login y registrar deben usar el color principal índigo y verse destacados.
6. Los mensajes de error o éxito, si existen, deben verse mejor integrados visualmente.
7. Si tiene sentido, añade un pequeño enlace inferior para ir de Login a Register o de Register a Login usando Link, nunca `<a href>`.
8. Mantén un diseño limpio, moderno y apropiado para una aplicación profesional sencilla.
9. Hazlo responsive de forma simple.
10. No cambies la lógica de autenticación ni los fetch, solo la presentación visual y lo mínimo necesario para integrarla.

Importante:
- No rehagas la lógica de los formularios.
- No cambies endpoints ni autenticación.
- No añadas todavía shadcn/ui en este paso.
- Mantén una solución sencilla y clara.
- Usa Tailwind con clases fáciles de entender.
- Antes de escribir mucho código, explícame primero qué archivos vas a modificar y qué enfoque visual vas a usar.

## Prompt 17 - Mejorar visualmente Perfil con Tailwind

Quiero mejorar visualmente la página de Perfil de este frontend React usando Tailwind CSS.

Quiero que esta página siga el mismo estilo visual que ya se ha aplicado en Login y Register:
- bloque blanco o tarjeta principal
- sombra suave
- esquinas redondeadas
- fondo general suave
- diseño limpio y profesional
- color principal índigo para los botones importantes

Objetivo:
- mantener el mismo formato y colores que en Login y Register
- mejorar la presentación de la página de perfil
- hacer que todos los botones de esta página usen el color principal
- dejar la tabla de películas favoritas visualmente más bonita
- no cambiar la lógica de perfil, edición ni favoritas

Quiero que hagas lo siguiente:

1. Mejora la maquetación general de la página de Perfil para que se vea limpia, moderna y coherente con Login y Register.
2. Usa una tarjeta o bloque blanco principal con sombra suave, esquinas redondeadas y buen padding.
3. Muestra el título de la página de forma clara y elegante.
4. La sección de datos del usuario debe quedar bien presentada, con separación visual y buen espaciado.
5. El formulario de edición de usuario debe integrarse bien dentro del diseño, con:
	- labels visibles
	- inputs claros y con borde
	- buen espaciado
	- botones en color principal índigo
6. Todos los botones importantes de la página deben usar el color principal:
	- editar datos
	- guardar cambios
	- cancelar si existe
	- añadir película a favoritos
	- cualquier otro botón principal de esta página
7. Mejora la sección de “Películas favoritas” para que quede más profesional.
8. La tabla de favoritas debe verse bonita y clara:
	- cabecera diferenciada
	- filas limpias
	- buen espaciado
	- hover suave si queda bien
	- bordes o separación visual elegante
9.  Integra el formulario para añadir favoritas visualmente con el resto de la página.
10. Mantén un diseño responsive sencillo.
11. No cambies la lógica de fetch, JWT, edición ni favoritos; solo la presentación visual y lo mínimo necesario para integrarla bien.

Importante:
- No rehagas la lógica de la página.
- No cambies endpoints ni autenticación.
- No añadas todavía shadcn/ui en este paso.
- Mantén una solución sencilla y clara.
- Usa Tailwind con clases fáciles de entender.
- Antes de escribir mucho código, explícame primero qué archivos vas a modificar y qué enfoque visual vas a usar.

## Prompt 18 - Mejorar visualmente PeliculasPage con Tailwind

Quiero mejorar visualmente la página de listado de películas de este frontend React usando Tailwind CSS. 

Esta página ya existe y contiene:
- un título principal “Archivo de películas”
- una sección arriba con un formulario completo para añadir una nueva película
- una sección abajo con una tabla con el listado completo de películas
- botones para ordenar por nombre y duración
- botones para ver detalle de película y eliminar película
- navegación y paginación ya funcionando

Quiero que esta página siga exactamente el mismo estilo visual que ya se ha aplicado en Login, Register y Perfil:
- fondo general suave
- bloques o tarjetas blancas
- sombra suave
- esquinas redondeadas
- diseño limpio y profesional
- color principal índigo para los botones importantes

Objetivo:
- mantener el mismo formato y colores que en las otras páginas
- mejorar visualmente el formulario de añadir película
- mejorar la presentación de la tabla de películas
- hacer que los botones queden más claros y bonitos
- no cambiar la lógica de creación, listado, paginación, ordenación, navegación ni borrado

Quiero que hagas lo siguiente:

1. Mejora la maquetación general de la página para que se vea limpia, moderna y coherente con Login, Register y Perfil.
2. Usa un contenedor principal bien centrado y con buen espaciado.
3. La sección “Añadir nueva película” debe ir dentro de una tarjeta o bloque blanco con:
	- sombra suave
	- esquinas redondeadas
	- buen padding
	- labels visibles
	- inputs y textarea claros y con borde
	- botón principal en color índigo
4. La sección “Listado completo de películas” también debe ir dentro de una tarjeta o bloque blanco con el mismo estilo.
5. Mejora la tabla de películas para que quede más profesional:
	- cabecera diferenciada
	- filas limpias
	- buen espaciado
	- hover suave
	- separación visual elegante
6. Los botones de ordenar por nombre y por duración deben quedar bien integrados y usar el estilo general de la aplicación.
7. Los botones de ver película y eliminar película deben quedar claros visualmente:
	- el botón de ver puede tener estilo secundario pero bonito
	- el botón de eliminar puede usar color rojo o de peligro
8. Mantén la paginación visualmente limpia y coherente con el resto.
9. No cambies la lógica de fetch, ordenación, paginación, creación, borrado ni navegación; solo la presentación visual y lo mínimo necesario para integrarla bien.
10. Mantén un diseño responsive sencillo.
11. Usa Tailwind con clases fáciles de entender y comentarios sencillos solo si hacen falta.

Importante:
- No rehagas la lógica de la página.
- No cambies endpoints ni autenticación.
- No añadas todavía shadcn/ui en este paso.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué archivos vas a modificar y qué enfoque visual vas a usar.

## Prompt 19 - Mejorar visualmente PeliculaDetallePage con Tailwind

Quiero mejorar visualmente la página PeliculaDetallePage de este frontend React usando Tailwind CSS. Es MUY IMPORTANTE que respetes toda la lógica ya implementada, que no rompas las peticiones existentes y que no rehagas la página más de lo necesario.

Ahora mismo la página ya permite:
- cargar el detalle real de la película
- volver al listado
- editar la película
- añadir comentarios
- añadir valoraciones

Objetivo:
- dar a la página un aspecto mucho más limpio, moderno y consistente con el resto del diseño actual
- mantener la identidad visual que ya usamos en Login, Register, Perfil y Películas
- no cambiar la lógica funcional, solo mejorar la presentación

Quiero este estilo visual:
- fondo integrado con el layout general actual
- bloques principales en tarjeta blanca
- esquinas redondeadas y sombra suave
- color principal índigo para acciones importantes
- tablas más limpias y legibles
- formularios visualmente más claros
- jerarquía visual más agradable entre título, secciones y acciones

Necesito que hagas lo siguiente:

1. Mejora el contenedor principal de la página para que tenga mejor espaciado y anchura razonable.
2. Convierte la información principal de la película en una tarjeta blanca visualmente cuidada.
3. Mejora la cabecera donde aparecen el título de la película y el botón de volver.
4. Haz que el botón de volver tenga un estilo secundario coherente con la paleta índigo.
5. Mejora visualmente el botón de “Modificar datos de la película”.
6. Cuando se muestre el formulario de edición, colócalo dentro de un bloque bien separado visualmente, con inputs y labels consistentes con el resto de formularios del proyecto.
7. Mejora la sección de comentarios:
	- título más claro
	- botón “Añadir comentario” más integrado visualmente
	- formulario con mejor presentación
	- tabla más limpia y legible
8. Mejora la sección de valoraciones del mismo modo que comentarios para que ambas queden coherentes.
9. Si hay mensajes de error o éxito, intégralos visualmente de forma sencilla.
10. Mantén toda la página responsive de forma simple.
11. No cambies endpoints, estados principales ni flujo funcional.
12. Usa clases Tailwind claras y fáciles de mantener.

Importante:
- No rehagas la lógica de la página.
- No cambies la estructura general más de lo necesario.
- No sustituyas fetch por axios.
- No cambies el comportamiento de los botones; solo mejora su apariencia y organización visual.
- Mantén una solución sencilla y clara.
- Antes de escribir mucho código, explícame primero qué partes visuales vas a reorganizar y qué bloques de la página vas a convertir en tarjetas o secciones.

## Prompt 20 - Ajustes leves de consistencia visual entre PerfilPage, PeliculasPage y PeliculaDetallePage

### Ajuste 1

Antes hemos modificado la pagina PeliculaDetallePage para añadirle modificaciones visuales con Tailwind css, pero cuando lo has generado algunos botones no tienen ni la misma altura ni el mismo color que en la pagina de PeliculasPage, tampoco tiene la misma anchura la parte central con el contenido y algunos textos tampoco tienen el mismo color, compara estos detalles entre las dos paginas y modifica PeliculaDetallePage para que estos detalles coincidan con los de Peliculas Page.

### Ajuste 2

Ahora compara la pagina de PerfilPage, tiene un cuadro blanco central, dentro el titulo y luego otros cuadros dentro del cuadro principal con el formulario y otro cuadro para la tabla de abajo, tienes que dejar PeliculaDetallePage y PeliculasPage con la misma disposicion, ya que el titulo está fuera del cuadro principal, compara y modifica.

### Ajuste 3

Ahora modifica el ancho del cuadro blanco principal de la pagina PerfilPage para que coincida con la anchura de PeliculasPage.

## Prompt 21 - Instalar y configurar shadcn/ui

Quiero instalar y configurar shadcn/ui en este proyecto React con Vite y Tailwind CSS, pero es MUY IMPORTANTE que no rompas nada de lo que ya funciona ni rehagas la aplicación.

Contexto:
- Quiero añadir una biblioteca de componentes React.
- He decidido usar shadcn/ui porque encaja con Tailwind.

Objetivo:
- instalar y configurar shadcn/ui correctamente
- dejarlo listo para usar en el proyecto actual
- no tocar la lógica de la aplicación
- no rehacer componentes existentes más de lo necesario

Necesito que hagas lo siguiente:

1. Indícame los comandos exactos que debo ejecutar para instalar y configurar shadcn/ui en un proyecto React con Vite y Tailwind ya existente.
2. Comprueba qué archivos hay que crear o modificar para integrarlo correctamente.
3. Configura shadcn/ui sin romper la estructura actual del proyecto.
4. Explica claramente si hay que añadir utilidades como `cn` o algún archivo en `src/lib`.
5. Déjalo preparado para que luego pueda añadir componentes como:
	- Button
	- Input
	- Card
	- Dialog
	- Table
6. No rehagas todavía las páginas completas.
7. Si hace falta tocar aliases o configuración de imports, indícalo claramente.
8. Añade una prueba mínima para comprobar que shadcn/ui funciona, sin romper nada existente.
9. Explícame qué archivos has creado o modificado y para qué sirve cada uno.

Importante:
- No rehagas la app.
- No cambies la lógica actual.
- No sustituyas todavía todos los botones, inputs o tablas.
- Quiero primero dejar instalada y lista la biblioteca.
- Mantén una explicación clara y sencilla.
- Antes de escribir mucho código, explícame primero qué archivos vas a tocar y qué pasos vas a seguir.

## Prompt 22 - Integrar shadcn/ui en Login y Register

Quiero integrar componentes de shadcn/ui en las páginas de Login y Register de este proyecto React. Es MUY IMPORTANTE que no rompas la lógica actual ni rehagas completamente los componentes.

Contexto:
- El proyecto ya usa Tailwind CSS.
- Login y Register ya funcionan correctamente.
- Solo quiero mejorar la UI usando shadcn/ui.

Objetivo:
- usar componentes de shadcn/ui
- mantener la funcionalidad actual
- mejorar el aspecto visual de forma profesional

Necesito que hagas lo siguiente:

1. Usa el componente Card de shadcn/ui para envolver el formulario de Login y Register.
2. Sustituye los inputs actuales por el componente Input de shadcn/ui.
3. Sustituye los botones principales por el componente Button de shadcn/ui.
4. Mantén:
	- la lógica de estado
	- los handlers de submit
	- los fetch al backend
5. Mantén el diseño centrado en pantalla como ya está.
6. No elimines Tailwind, solo combina Tailwind con los componentes de shadcn.
7. Mantén labels y mensajes de error.
8. Usa estilos coherentes (espaciado, tamaño, etc.).

Importante:
- No rehagas la página completa.
- No cambies endpoints ni lógica.
- Solo sustituye inputs, botones y contenedor.
- Antes de escribir código, explícame qué archivos vas a modificar.

## Prompt 23 - Sustituir confirmaciones por Dialog de shadcn/ui

Quiero sustituir los cuadros de confirmación de eliminación en mi frontend React por el componente Dialog de shadcn/ui. Es MUY IMPORTANTE que no cambies la lógica de eliminación ni los endpoints.

Contexto:
- Ya tengo botones para eliminar:
  - películas
  - favoritas
- Ya existe lógica de confirmación, pero quiero mejorar la UI.

Objetivo:
- usar Dialog de shadcn/ui
- mostrar un modal centrado y profesional
- mantener la lógica actual

Necesito que hagas lo siguiente:

1. Sustituye el sistema actual de confirmación por un Dialog de shadcn/ui.
2. El Dialog debe incluir:
	- título (por ejemplo: "Confirmar eliminación")
	- mensaje de confirmación
	- botón Cancelar
	- botón Eliminar
3. El botón Eliminar debe ejecutar la lógica actual (fetch).
4. El botón Cancelar debe cerrar el modal.
5. El modal debe estar centrado y con overlay.
6. Si es posible, reutiliza el mismo componente Dialog para:
	- eliminar películas
	- eliminar favoritas
7. Usa Button de shadcn dentro del Dialog.
8. Mantén el código sencillo.

Importante:
- No cambies la lógica de eliminación.
- No cambies endpoints.
- No rehagas toda la página.
- Antes de escribir código, explícame cómo vas a integrar el Dialog.

## Prompt 24 - Mejorar tabla de películas con Table de shadcn/ui

Quiero mejorar la tabla de la página de listado de películas usando el componente Table de shadcn/ui. Es MUY IMPORTANTE que no cambies la lógica existente.

Contexto:
- Ya existe una tabla funcional con:
  - listado de películas
  - botones de ver detalle
  - botones de eliminar
  - paginación
  - ordenación

Objetivo:
- usar Table de shadcn/ui
- mejorar la apariencia visual
- mantener toda la lógica actual

Necesito que hagas lo siguiente:

1. Sustituye la tabla actual por el componente Table de shadcn/ui.
2. Mantén las columnas actuales:
	- título
	- descripción
	- género
	- duración
	- fecha
3. Mantén los botones:
	- ver detalle
	- eliminar
4. Usa Button de shadcn/ui dentro de la tabla para las acciones.
5. Mantén la lógica de:
	- fetch
	- paginación
	- ordenación
6. Mejora el estilo visual:
	- cabecera clara
	- filas limpias
	- hover suave
7. No cambies la estructura de datos ni el estado del componente.

Importante:
- No rehagas toda la página.
- No cambies endpoints ni lógica.
- Mantén la solución sencilla.
- Antes de escribir código, explícame qué archivo vas a modificar y cómo vas a integrar el Table.

## Prompt 25 - Añadir página 404 con React Router

Quiero añadir una página 404 (Not Found) a este frontend React usando React Router. Es MUY IMPORTANTE que no rompas la estructura actual de rutas.

Objetivo:
- mostrar una página cuando el usuario acceda a una ruta que no existe
- mantener un diseño limpio y coherente con el resto de la aplicación

Necesito que hagas lo siguiente:

1. Crea un componente llamado NotFoundPage.
2. La página debe mostrar:
	- un título grande “404”
	- texto “Página no encontrada”
	- un pequeño mensaje explicativo
	- un botón para volver al inicio
3. Usa Tailwind para darle un diseño limpio y centrado en pantalla.
4. Añade la ruta comodín en React Router:
	- `<Route path="*" element={<NotFoundPage />} />`
5. Asegúrate de que esta ruta esté al final.
6. Usa Link o navigate para volver al inicio.

Importante:
- No rehagas las rutas existentes.
- Mantén el diseño coherente con el resto de la app.
- Mantén el código sencillo.
- Antes de escribir código, explícame qué archivo vas a crear y dónde vas a añadir la ruta.
