import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth } from '../context/AuthContext';
import ConfirmModal from '../components/ConfirmModal';

const API_BASE = 'http://localhost:8080/api';

function formatFecha(value) {
  if (!value) {
    return 'Sin fecha de publicación';
  }
  return value;
}

export default function PeliculasPage() {
  const navigate = useNavigate();
  const { token, getToken } = useAuth();
  const PAGE_SIZE = 5;

  const [peliculas, setPeliculas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState('');
  const [peliculaToDelete, setPeliculaToDelete] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [genero, setGenero] = useState('');
  const [fechaPublicacion, setFechaPublicacion] = useState('');
  const [duracion, setDuracion] = useState('');

  const loadPeliculas = async (targetPage = page, targetSort = sortBy) => {
    setIsLoading(true);
    setError('');

    try {
      const authToken = getToken() || token;
      const params = new URLSearchParams({
        page: String(targetPage),
        size: String(PAGE_SIZE),
      });

      if (targetSort) {
        const [field, direction] = targetSort.split(',');
        params.set('sortBy', field);
        params.set('direction', direction);
      }

      const response = await fetch(`${API_BASE}/peliculas?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('No se pudieron cargar las películas');
      }

      const data = await response.json();

      // Compatibilidad: backend con respuesta paginada (Page) o lista simple
      if (Array.isArray(data)) {
        setPeliculas(data);
        setTotalPages(1);
        setPage(0);
      } else {
        setPeliculas(Array.isArray(data.content) ? data.content : []);
        setTotalPages(Number.isInteger(data.totalPages) ? data.totalPages : 1);
        setPage(Number.isInteger(data.number) ? data.number : targetPage);
      }
    } catch (loadError) {
      setError(loadError.message || 'Error al cargar películas');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPeliculas(page, sortBy);
  }, [page, sortBy]);

  const resetForm = () => {
    setTitulo('');
    setDescripcion('');
    setGenero('');
    setFechaPublicacion('');
    setDuracion('');
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const payload = {
        titulo,
        descripcion,
        genero,
        duracionMinutos: Number(duracion),
        fechaEstreno: fechaPublicacion,
      };

      const response = await fetch(`${API_BASE}/peliculas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message || errorData?.error || 'No se pudo crear la película';
        throw new Error(message);
      }

      resetForm();
      setSuccess('Película creada correctamente');
      await loadPeliculas(page, sortBy);
    } catch (saveError) {
      setError(saveError.message || 'Error al crear la película');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (peliculaId) => {
    setDeletingId(peliculaId);
    setError('');
    setSuccess('');

    try {
      const authToken = getToken() || token;
      const response = await fetch(`${API_BASE}/peliculas/${peliculaId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message || errorData?.error || 'No se pudo eliminar la película';
        throw new Error(message);
      }

      setSuccess('Película eliminada correctamente');
      await loadPeliculas(page, sortBy);
    } catch (deleteError) {
      setError(deleteError.message || 'Error al eliminar la película');
    } finally {
      setDeletingId('');
    }
  };

  const handleConfirmDelete = async () => {
    if (!peliculaToDelete) {
      return;
    }

    await handleDelete(peliculaToDelete.id);
    setPeliculaToDelete(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Archivo de películas</h1>

        {error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
        {success && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            {success}
          </p>
        )}

        <section className="border border-gray-200 rounded-xl p-4 md:p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Listado completo de películas</h2>

          <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (sortBy.startsWith('titulo,asc')) {
                setSortBy('titulo,desc');
              } else if (sortBy.startsWith('titulo,desc')) {
                setSortBy('titulo,asc');
              } else {
                setSortBy('titulo,asc');
              }
              setPage(0);
            }}
            className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Ordenar por nombre {sortBy.startsWith('titulo') && (sortBy.includes('desc') ? '↓' : '↑')}
          </button>
          <button
            type="button"
            onClick={() => {
              if (sortBy.startsWith('duracionMinutos,asc')) {
                setSortBy('duracionMinutos,desc');
              } else if (sortBy.startsWith('duracionMinutos,desc')) {
                setSortBy('duracionMinutos,asc');
              } else {
                setSortBy('duracionMinutos,asc');
              }
              setPage(0);
            }}
            className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Ordenar por duración {sortBy.startsWith('duracionMinutos') && (sortBy.includes('desc') ? '↓' : '↑')}
          </button>
          </div>

          {isLoading ? (
            <p className="text-gray-500">Cargando películas...</p>
          ) : (
            <>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                <Table>
                  <TableHeader className="bg-gray-100">
                    <TableRow className="hover:bg-gray-100">
                      <TableHead className="px-4 py-3 font-semibold text-gray-700">Título</TableHead>
                      <TableHead className="px-4 py-3 font-semibold text-gray-700">Descripción</TableHead>
                      <TableHead className="px-4 py-3 font-semibold text-gray-700">Género</TableHead>
                      <TableHead className="px-4 py-3 font-semibold text-gray-700">Duración</TableHead>
                      <TableHead className="px-4 py-3 font-semibold text-gray-700">Fecha de publicación</TableHead>
                      <TableHead className="px-4 py-3 font-semibold text-gray-700">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {peliculas.map((pelicula) => (
                      <TableRow key={pelicula.id} className="hover:bg-gray-50">
                        <TableCell className="px-4 py-3 text-gray-800 whitespace-normal">{pelicula.titulo}</TableCell>
                        <TableCell className="px-4 py-3 text-gray-700 whitespace-normal">{pelicula.descripcion}</TableCell>
                        <TableCell className="px-4 py-3 text-gray-700">{pelicula.genero}</TableCell>
                        <TableCell className="px-4 py-3 text-gray-700">{pelicula.duracionMinutos}</TableCell>
                        <TableCell className="px-4 py-3 text-gray-700">{formatFecha(pelicula.fechaEstreno)}</TableCell>
                        <TableCell className="px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            <Button
                              type="button"
                              title="Ver detalle"
                              variant="secondary"
                              size="sm"
                              onClick={() => navigate(`/peliculas/${pelicula.id}`)}
                              className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                            >
                              Ver
                            </Button>
                            <Button
                              type="button"
                              title="Eliminar película"
                              variant="destructive"
                              size="sm"
                              onClick={() => setPeliculaToDelete(pelicula)}
                              disabled={deletingId === pelicula.id}
                              className="bg-red-100 text-red-700 hover:bg-red-200"
                            >
                              {deletingId === pelicula.id ? '...' : 'Eliminar'}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((currentPage) => Math.max(currentPage - 1, 0))}
                  disabled={page === 0}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                >
                  Anterior
                </button>
                <span className="text-sm text-gray-600 px-2">
                  Página {page + 1} de {Math.max(totalPages, 1)}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((currentPage) => currentPage + 1)}
                  disabled={page >= Math.max(totalPages, 1) - 1}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
                >
                  Siguiente
                </button>
              </div>
            </>
          )}

          <ConfirmModal
            isOpen={Boolean(peliculaToDelete)}
            message={
              peliculaToDelete
                ? `¿Seguro que quieres eliminar "${peliculaToDelete.titulo}"?`
                : '¿Estás seguro de que quieres eliminar esto?'
            }
            onCancel={() => setPeliculaToDelete(null)}
            onConfirm={handleConfirmDelete}
            isConfirming={Boolean(peliculaToDelete && deletingId === peliculaToDelete.id)}
            confirmLabel="Eliminar"
            cancelLabel="Cancelar"
          />
        </section>

        <section className="mt-6 border border-gray-200 rounded-xl p-4 md:p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-5">Añadir nueva película</h2>

          <form onSubmit={handleCreate} className="max-w-2xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
            <input
              type="text"
              value={titulo}
              onChange={(event) => setTitulo(event.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
            <textarea
              value={descripcion}
              onChange={(event) => setDescripcion(event.target.value)}
              required
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Género</label>
              <input
                type="text"
                value={genero}
                onChange={(event) => setGenero(event.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duración (min)</label>
              <input
                type="number"
                min="1"
                value={duracion}
                onChange={(event) => setDuracion(event.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de publicación</label>
            <input
              type="date"
              value={fechaPublicacion}
              onChange={(event) => setFechaPublicacion(event.target.value)}
              required
              className="w-full md:w-auto border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-70"
          >
            {isSaving ? 'Creando...' : 'Crear película'}
          </button>
          </form>
        </section>
      </div>
    </div>
  );
}
