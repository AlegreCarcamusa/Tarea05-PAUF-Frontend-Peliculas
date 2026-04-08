import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ConfirmModal from '../components/ConfirmModal';

const API_BASE = 'http://localhost:8080/api';

function formatDate(value, fallback = 'Sin Fecha de Estreno') {
  if (!value) {
    return fallback;
  }

  return value;
}

export default function PerfilPage() {
  const { token, getToken, refreshCurrentUser } = useAuth();
  const [user, setUser] = useState(null);
  const [favoritas, setFavoritas] = useState([]);
  const [peliculasDisponibles, setPeliculasDisponibles] = useState([]);
  const [showAddFavoriteForm, setShowAddFavoriteForm] = useState(false);
  const [selectedPeliculaId, setSelectedPeliculaId] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isAddingFavorite, setIsAddingFavorite] = useState(false);
  const [removingFavoriteId, setRemovingFavoriteId] = useState('');
  const [favoriteToRemove, setFavoriteToRemove] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function fetchFavoritas(authToken) {
    const favoritasResponse = await fetch(`${API_BASE}/usuarios/me/favoritas`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    if (!favoritasResponse.ok) {
      throw new Error('No se pudieron cargar las películas favoritas');
    }

    const favoritasData = await favoritasResponse.json();
    setFavoritas(Array.isArray(favoritasData) ? favoritasData : []);
  }

  useEffect(() => {
    const authToken = getToken() || token;

    async function loadPerfilData() {
      setIsLoading(true);
      setError('');

      try {
        const headers = {
          Authorization: `Bearer ${authToken}`,
        };

        const [userResponse, favoritasResponse, peliculasResponse] = await Promise.all([
          fetch(`${API_BASE}/usuarios/me`, { headers }),
          fetch(`${API_BASE}/usuarios/me/favoritas`, { headers }),
          fetch(`${API_BASE}/peliculas`, { headers }),
        ]);

        if (!userResponse.ok) {
          throw new Error('No se pudo cargar el perfil del usuario');
        }

        if (!favoritasResponse.ok) {
          throw new Error('No se pudieron cargar las películas favoritas');
        }

        if (!peliculasResponse.ok) {
          throw new Error('No se pudieron cargar las películas disponibles');
        }

        const userData = await userResponse.json();
        const favoritasData = await favoritasResponse.json();
        const peliculasData = await peliculasResponse.json();

        setUser(userData);
        setNombre(userData.nombre || '');
        setFavoritas(Array.isArray(favoritasData) ? favoritasData : []);
        setPeliculasDisponibles(Array.isArray(peliculasData) ? peliculasData : []);
      } catch (loadError) {
        setError(loadError.message || 'Error al cargar el perfil');
      } finally {
        setIsLoading(false);
      }
    }

    if (authToken) {
      loadPerfilData();
    }
  }, [getToken, token]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user) {
      return;
    }

    if (password && password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      setSuccess('');
      return;
    }

    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const payload = { nombre };

      if (password.trim()) {
        payload.password = password;
      }

      const response = await fetch(`${API_BASE}/usuarios/${user.id}`, {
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
          errorData?.message ||
          errorData?.error ||
          'No se pudo actualizar el nombre de usuario';
        throw new Error(message);
      }

      setUser((currentUser) => ({
        ...currentUser,
        nombre,
      }));
      await refreshCurrentUser(authToken);
      setPassword('');
      setConfirmPassword('');
      setSuccess('Datos de usuario actualizados correctamente');
      setShowEditForm(false);
    } catch (saveError) {
      setError(saveError.message || 'Error al actualizar el perfil');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddFavorite = async (event) => {
    event.preventDefault();

    if (!user || !selectedPeliculaId) {
      setError('Selecciona una película para añadir a favoritas');
      setSuccess('');
      return;
    }

    const alreadyFavorite = favoritas.some((pelicula) => pelicula.id === selectedPeliculaId);
    if (alreadyFavorite) {
      setError('La película ya está en favoritas');
      setSuccess('');
      return;
    }

    setIsAddingFavorite(true);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const response = await fetch(`${API_BASE}/usuarios/${user.id}/favoritas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ peliculaId: selectedPeliculaId }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message ||
          errorData?.error ||
          'No se pudo añadir la película a favoritas';
        throw new Error(message);
      }

      await fetchFavoritas(authToken);
      setSelectedPeliculaId('');
      setShowAddFavoriteForm(false);
      setSuccess('Película añadida a favoritas correctamente');
    } catch (addError) {
      setError(addError.message || 'Error al añadir favorita');
    } finally {
      setIsAddingFavorite(false);
    }
  };

  const handleRemoveFavorite = async (peliculaId) => {
    if (!user) {
      return;
    }

    setRemovingFavoriteId(peliculaId);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const response = await fetch(`${API_BASE}/usuarios/${user.id}/favoritas/${peliculaId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message ||
          errorData?.error ||
          'No se pudo eliminar la película de favoritas';
        throw new Error(message);
      }

      await fetchFavoritas(authToken);
      setSuccess('Película eliminada de favoritas correctamente');
    } catch (removeError) {
      setError(removeError.message || 'Error al eliminar favorita');
    } finally {
      setRemovingFavoriteId('');
    }
  };

  const handleConfirmRemoveFavorite = async () => {
    if (!favoriteToRemove) {
      return;
    }

    await handleRemoveFavorite(favoriteToRemove.id);
    setFavoriteToRemove(null);
  };

  const favoritasIds = new Set(favoritas.map((pelicula) => pelicula.id));
  const peliculasParaAgregar = peliculasDisponibles.filter(
    (pelicula) => !favoritasIds.has(pelicula.id)
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Página de Perfil</h1>

        {isLoading && <p className="text-gray-500">Cargando perfil...</p>}
        {!isLoading && error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
        {!isLoading && success && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            {success}
          </p>
        )}

        {!isLoading && user && (
          <>
            <section className="border border-gray-200 rounded-xl p-4 md:p-5">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Datos del usuario autenticado</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-gray-600 font-semibold py-2 pr-4">Nombre</th>
                      <td className="py-2 text-gray-800">{user.nombre}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-gray-600 font-semibold py-2 pr-4">Email</th>
                      <td className="py-2 text-gray-800">{user.email}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-gray-600 font-semibold py-2 pr-4">Fecha de registro</th>
                      <td className="py-2 text-gray-800">
                        {formatDate(user.fechaRegistro, 'Sin fecha de registro')}
                      </td>
                    </tr>
                    <tr>
                      <th className="text-left text-gray-600 font-semibold py-2 pr-4">Id de usuario</th>
                      <td className="py-2 text-gray-800 break-all">{user.id}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowEditForm((currentValue) => !currentValue);
                  setError('');
                  setSuccess('');
                  setNombre(user.nombre || '');
                  setPassword('');
                  setConfirmPassword('');
                }}
                className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Modificar datos de usuario
              </button>

              {showEditForm && (
                <form onSubmit={handleSubmit} className="mt-5 max-w-md space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nuevo nombre</label>
                    <input
                      type="text"
                      value={nombre}
                      onChange={(event) => setNombre(event.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nueva contraseña</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                    >
                      {isSaving ? 'Guardando...' : 'Guardar cambios'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowEditForm(false)}
                      className="bg-indigo-100 text-indigo-700 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-200 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              )}
            </section>

            <section className="mt-8 border border-gray-200 rounded-xl p-4 md:p-5">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Películas marcadas como favoritas</h2>

              <button
                type="button"
                onClick={() => {
                  setShowAddFavoriteForm((currentValue) => !currentValue);
                  setSelectedPeliculaId('');
                  setError('');
                  setSuccess('');
                }}
                className="mb-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Añadir película a favoritos
              </button>

              {showAddFavoriteForm && (
                <form onSubmit={handleAddFavorite} className="mb-4 bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                    <select
                      value={selectedPeliculaId}
                      onChange={(event) => setSelectedPeliculaId(event.target.value)}
                      required
                      className="w-full sm:max-w-sm border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Selecciona una película</option>
                      {peliculasParaAgregar.map((pelicula) => (
                        <option key={pelicula.id} value={pelicula.id}>
                          {pelicula.titulo}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      disabled={isAddingFavorite || peliculasParaAgregar.length === 0}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                    >
                      {isAddingFavorite ? 'Añadiendo...' : 'Añadir'}
                    </button>
                  </div>

                  {peliculasParaAgregar.length === 0 && (
                    <p className="mt-2 text-sm text-gray-500">
                      No hay películas disponibles para añadir.
                    </p>
                  )}
                </form>
              )}

              {favoritas.length === 0 ? (
                <p className="text-gray-500">Este usuario todavía no tiene películas favoritas.</p>
              ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold">Película</th>
                        <th className="text-left px-4 py-3 font-semibold">Género</th>
                        <th className="text-left px-4 py-3 font-semibold">Fecha de estreno</th>
                        <th className="text-left px-4 py-3 font-semibold">Agregada a favoritas</th>
                        <th className="text-left px-4 py-3 font-semibold">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {favoritas.map((pelicula) => (
                        <tr key={pelicula.id} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{pelicula.titulo}</td>
                          <td className="px-4 py-3 text-gray-700">{pelicula.genero}</td>
                          <td className="px-4 py-3 text-gray-700">
                            {formatDate(pelicula.fechaEstreno)}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {formatDate(pelicula.fechaCreacion, 'Sin fecha')}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => setFavoriteToRemove(pelicula)}
                              disabled={removingFavoriteId === pelicula.id}
                              title="Eliminar de favoritas"
                              className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-70"
                            >
                              {removingFavoriteId === pelicula.id ? '...' : 'Eliminar'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <ConfirmModal
                isOpen={Boolean(favoriteToRemove)}
                message={
                  favoriteToRemove
                    ? `¿Seguro que quieres eliminar "${favoriteToRemove.titulo}" de favoritas?`
                    : '¿Estás seguro de que quieres eliminar esto?'
                }
                onCancel={() => setFavoriteToRemove(null)}
                onConfirm={handleConfirmRemoveFavorite}
                isConfirming={Boolean(
                  favoriteToRemove && removingFavoriteId === favoriteToRemove.id
                )}
                confirmLabel="Eliminar"
                cancelLabel="Cancelar"
              />
            </section>
          </>
        )}
      </div>
    </div>
  );
}