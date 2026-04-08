import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white px-8 py-12 text-center shadow-md">
        <p className="text-7xl font-bold tracking-tight text-indigo-600 md:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-bold text-gray-800">Página no encontrada</h1>
        <p className="mt-3 text-sm text-gray-500 md:text-base">
          La ruta que intentas abrir no existe o ya no está disponible. Puedes volver al
          inicio para seguir navegando por la aplicación.
        </p>

        <div className="mt-8 flex justify-center">
          <Button asChild className="bg-indigo-600 text-white hover:bg-indigo-700">
            <Link to="/">Volver al inicio</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}