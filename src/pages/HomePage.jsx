import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold text-gray-800">Bienvenido al archivo de películas</h1>

      {isAuthenticated ? (
        <p className="text-gray-600 leading-7">
          Tu espacio de gestión ya está preparado. Para empezar a organizar, consultar y mantener el
          archivo de películas, accede al{' '}
          <Link to="/peliculas" className="font-semibold text-indigo-600 hover:underline">
            archivo de películas
          </Link>
          .
        </p>
      ) : (
        <p className="text-gray-600 leading-7">
          Bienvenido al archivo de películas. Inicia sesión o crea tu cuenta para continuar y acceder
          a un entorno claro y profesional desde el que gestionar toda la información de tu colección.
        </p>
      )}
    </div>
  );
}
