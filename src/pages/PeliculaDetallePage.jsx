import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8080/api';

function formatFecha(value, fallback) {
  if (!value) {
    return fallback;
  }
  return value;
}

export default function PeliculaDetallePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token, getToken } = useAuth();

  const [pelicula, setPelicula] = useState(null);
  const [usuarioId, setUsuarioId] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [isSavingComment, setIsSavingComment] = useState(false);
  const [isSavingRating, setIsSavingRating] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [showRatingForm, setShowRatingForm] = useState(false);

  const [editTitulo, setEditTitulo] = useState('');
  const [editGenero, setEditGenero] = useState('');
  const [editDescripcion, setEditDescripcion] = useState('');
  const [editDuracion, setEditDuracion] = useState('');
  const [editFechaEstreno, setEditFechaEstreno] = useState('');
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [nuevaPuntuacion, setNuevaPuntuacion] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadPelicula = async () => {
    const authToken = getToken() || token;
    const response = await fetch(`${API_BASE}/peliculas/${id}`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('No se pudieron cargar los detalles de la película');
    }

    const data = await response.json();
    setPelicula(data);
  };

  const loadUsuario = async () => {
    const authToken = getToken() || token;
    const response = await fetch(`${API_BASE}/usuarios/me`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('No se pudo cargar el usuario autenticado');
    }

    const data = await response.json();
    setUsuarioId(data?.id || '');
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError('');
      setSuccess('');

      try {
        await Promise.all([loadPelicula(), loadUsuario()]);
      } catch (loadError) {
        setError(loadError.message || 'Error al cargar la película');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadData();
    } else {
      setError('No se recibió el id de la película');
      setIsLoading(false);
    }
  }, [id, getToken, token]);

  const handleToggleEditForm = () => {
    if (showEditForm) {
      setShowEditForm(false);
      return;
    }

    setEditTitulo(pelicula?.titulo || '');
    setEditGenero(pelicula?.genero || '');
    setEditDescripcion(pelicula?.descripcion || '');
    setEditDuracion(
      typeof pelicula?.duracionMinutos === 'number' ? String(pelicula.duracionMinutos) : ''
    );
    setEditFechaEstreno(pelicula?.fechaEstreno || '');
    setShowEditForm(true);
  };

  const handleUpdatePelicula = async (event) => {
    event.preventDefault();
    setIsSavingEdit(true);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const payload = {
        titulo: editTitulo,
        genero: editGenero,
        descripcion: editDescripcion,
        duracionMinutos: Number(editDuracion),
        fechaEstreno: editFechaEstreno,
      };

      const response = await fetch(`${API_BASE}/peliculas/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message || errorData?.error || 'No se pudo modificar la película';
        throw new Error(message);
      }

      await loadPelicula();
      setShowEditForm(false);
      setSuccess('Película modificada correctamente');
    } catch (updateError) {
      setError(updateError.message || 'Error al modificar la película');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleSubmitComentario = async (event) => {
    event.preventDefault();

    if (!usuarioId) {
      setError('No se pudo identificar el usuario autenticado');
      setSuccess('');
      return;
    }

    if (!nuevoComentario.trim()) {
      setError('El comentario no puede estar vacío');
      setSuccess('');
      return;
    }

    setIsSavingComment(true);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const response = await fetch(`${API_BASE}/peliculas/${id}/comentarios`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          autorId: usuarioId,
          texto: nuevoComentario.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message || errorData?.error || 'No se pudo añadir el comentario';
        throw new Error(message);
      }

      setNuevoComentario('');
      setShowCommentForm(false);
      await loadPelicula();
      setSuccess('Comentario añadido correctamente');
    } catch (commentError) {
      setError(commentError.message || 'Error al añadir comentario');
    } finally {
      setIsSavingComment(false);
    }
  };

  const handleSubmitValoracion = async (event) => {
    event.preventDefault();

    if (!usuarioId) {
      setError('No se pudo identificar el usuario autenticado');
      setSuccess('');
      return;
    }

    const puntuacionNumero = Number(nuevaPuntuacion);
    if (!Number.isInteger(puntuacionNumero) || puntuacionNumero < 1 || puntuacionNumero > 10) {
      setError('La puntuación debe ser un número entre 1 y 10');
      setSuccess('');
      return;
    }

    setIsSavingRating(true);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const response = await fetch(`${API_BASE}/peliculas/${id}/valoraciones`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          autorId: usuarioId,
          puntuacion: puntuacionNumero,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message || errorData?.error || 'No se pudo añadir la valoración';
        throw new Error(message);
      }

      setNuevaPuntuacion('');
      setShowRatingForm(false);
      await loadPelicula();
      setSuccess('Valoración añadida correctamente');
    } catch (ratingError) {
      setError(ratingError.message || 'Error al añadir valoración');
    } finally {
      setIsSavingRating(false);
    }
  };

  const comentarios = Array.isArray(pelicula?.comentarios) ? pelicula.comentarios : [];
  const valoraciones = Array.isArray(pelicula?.valoraciones) ? pelicula.valoraciones : [];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
        {/* Título principal de la sección */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Detalles de la película</h1>

        {/* Mensajes de estado globales */}
        {isLoading && <p className="text-sm text-gray-500">Cargando detalles...</p>}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {!isLoading && !error && pelicula && (
          <>
            {/* Tarjeta de datos de la película */}
            <div className="border border-gray-200 rounded-xl p-4 md:p-5 space-y-5">
            {/* Cabecera: título de la película + botón volver */}
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-semibold text-gray-800">{pelicula.titulo || 'Sin título'}</h2>
              <button
                type="button"
                onClick={() => navigate('/peliculas')}
                className="shrink-0 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                ← Volver
              </button>
            </div>

            {/* Campos de datos */}
            <dl className="grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-x-8 text-sm">
              <div>
                <dt className="font-semibold text-gray-700">Género</dt>
                <dd className="text-gray-800">{pelicula.genero || 'Sin género'}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-700">Duración</dt>
                <dd className="text-gray-700">
                  {pelicula.duracionMinutos ? `${pelicula.duracionMinutos} min` : 'Sin duración'}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-700">Fecha de estreno</dt>
                <dd className="text-gray-700">
                  {formatFecha(pelicula.fechaEstreno, 'Sin fecha de estreno')}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-700">Fecha de creación/publicación</dt>
                <dd className="text-gray-700">
                  {formatFecha(pelicula.fechaCreacion, 'Sin fecha de creación/publicación')}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-gray-700">Descripción</dt>
                <dd className="text-gray-700">{pelicula.descripcion || 'Sin descripción'}</dd>
              </div>
            </dl>

            {/* Botón de edición */}
            <div>
              <button
                type="button"
                onClick={handleToggleEditForm}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                {showEditForm ? 'Cancelar edición' : 'Modificar datos de la película'}
              </button>
            </div>

            {/* Formulario de edición (toggle) */}
            {showEditForm && (
              <form
                onSubmit={handleUpdatePelicula}
                className="border border-gray-200 rounded-xl bg-gray-50 p-4 md:p-5 space-y-4"
              >
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  Editar película
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                    <input
                      type="text"
                      value={editTitulo}
                      onChange={(event) => setEditTitulo(event.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Género</label>
                    <input
                      type="text"
                      value={editGenero}
                      onChange={(event) => setEditGenero(event.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duración (minutos)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={editDuracion}
                      onChange={(event) => setEditDuracion(event.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fecha de estreno
                    </label>
                    <input
                      type="date"
                      value={editFechaEstreno}
                      onChange={(event) => setEditFechaEstreno(event.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descripción
                    </label>
                    <textarea
                      value={editDescripcion}
                      onChange={(event) => setEditDescripcion(event.target.value)}
                      required
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={isSavingEdit}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                  >
                    {isSavingEdit ? 'Guardando...' : 'Guardar cambios'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEditForm(false)}
                    className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Sección de comentarios */}
            <div className="mt-6 border border-gray-200 rounded-xl p-4 md:p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-gray-800">Comentarios</h3>
              <button
                type="button"
                onClick={() => setShowCommentForm((current) => !current)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                {showCommentForm ? 'Cancelar' : 'Añadir comentario'}
              </button>
            </div>

            {/* Formulario de nuevo comentario (toggle) */}
            {showCommentForm && (
              <form
                onSubmit={handleSubmitComentario}
                className="border border-gray-200 rounded-xl bg-gray-50 p-4 space-y-3"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Comentario</label>
                  <textarea
                    value={nuevoComentario}
                    onChange={(event) => setNuevoComentario(event.target.value)}
                    required
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSavingComment}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                >
                  {isSavingComment ? 'Enviando...' : 'Publicar comentario'}
                </button>
              </form>
            )}

            {/* Tabla de comentarios */}
            {comentarios.length === 0 ? (
              <p className="text-sm text-gray-500">No hay comentarios</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 text-gray-700">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold whitespace-nowrap">Autor</th>
                      <th className="text-left px-4 py-3 font-semibold whitespace-nowrap">
                        Fecha de publicación
                      </th>
                      <th className="text-left px-4 py-3 font-semibold">Comentario</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comentarios.map((comentario, index) => (
                      <tr
                        key={`${comentario.autorId || 'autor'}-${comentario.fechaComentario || index}`}
                        className="border-t border-gray-200 hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-gray-800 whitespace-nowrap">
                          {comentario.autorNombre || 'Autor desconocido'}
                        </td>
                        <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                          {formatFecha(comentario.fechaComentario, 'Sin fecha')}
                        </td>
                        <td className="px-4 py-3 text-gray-700">{comentario.texto || 'Sin comentario'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Sección de valoraciones */}
            <div className="mt-6 border border-gray-200 rounded-xl p-4 md:p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-gray-800">Valoraciones</h3>
              <button
                type="button"
                onClick={() => setShowRatingForm((current) => !current)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                {showRatingForm ? 'Cancelar' : 'Añadir valoración'}
              </button>
            </div>

            {/* Formulario de nueva valoración (toggle) */}
            {showRatingForm && (
              <form
                onSubmit={handleSubmitValoracion}
                className="border border-gray-200 rounded-xl bg-gray-50 p-4 space-y-3"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Puntuación (1–10)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={nuevaPuntuacion}
                    onChange={(event) => setNuevaPuntuacion(event.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:max-w-[160px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSavingRating}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                >
                  {isSavingRating ? 'Enviando...' : 'Publicar valoración'}
                </button>
              </form>
            )}

            {/* Tabla de valoraciones */}
            {valoraciones.length === 0 ? (
              <p className="text-sm text-gray-500">No hay valoraciones</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 text-gray-700">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold whitespace-nowrap">Autor</th>
                      <th className="text-left px-4 py-3 font-semibold whitespace-nowrap">
                        Fecha de publicación
                      </th>
                      <th className="text-left px-4 py-3 font-semibold">Puntuación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {valoraciones.map((valoracion, index) => (
                      <tr
                        key={`${valoracion.autorId || 'autor'}-${valoracion.fechaValoracion || index}`}
                        className="border-t border-gray-200 hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-gray-800 whitespace-nowrap">
                          {valoracion.autorNombre || 'Autor desconocido'}
                        </td>
                        <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                          {formatFecha(valoracion.fechaValoracion, 'Sin fecha')}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {valoracion.puntuacion ?? 'Sin puntuación'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
