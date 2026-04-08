import { Film } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Clases para enlaces de navegación secundarios (activo / inactivo)
const navLinkClass = ({ isActive }) =>
  isActive
    ? 'text-white font-semibold underline underline-offset-4'
    : 'text-indigo-200 hover:text-white transition-colors';

export default function Navbar() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-700 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Nombre de la aplicación */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-white text-xl font-bold tracking-wide hover:text-indigo-100 transition-colors"
        >
          <Film className="h-5 w-5" aria-hidden="true" />
          <span>Archivo de películas PAUF05</span>
        </NavLink>

        {/* Enlaces de navegación */}
        <div className="flex items-center gap-6">
          {currentUser?.nombre ? (
            <span className="hidden text-sm font-medium text-indigo-100 md:inline">
              {currentUser.nombre}
            </span>
          ) : null}

          <NavLink to="/peliculas" className={navLinkClass}>
            Películas
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/perfil" className={navLinkClass}>
                Perfil
              </NavLink>
              <button
                onClick={handleLogout}
                className="bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
              <NavLink
                to="/login"
                className="bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                Login
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
