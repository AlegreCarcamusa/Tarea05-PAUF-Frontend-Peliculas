import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/peliculas');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      // Ejemplo de llamada real al backend Spring Boot para login
      const resp = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!resp.ok) {
        throw new Error('Login fallido: comprueba tus credenciales');
      }

      const data = await resp.json();
      const token = data.token || data.accessToken;

      if (!token) {
        throw new Error('El servidor no devolvió token');
      }

      login(token);
      navigate('/peliculas');
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
      <Card className="w-full max-w-md rounded-2xl bg-white py-0 shadow-md">
        <CardHeader className="px-8 pt-10 pb-0">
          <CardTitle className="text-2xl font-bold text-gray-800">Iniciar sesión</CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Accede a tu cuenta para continuar
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-10 pt-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700" htmlFor="email">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10 border-gray-300 px-3 text-sm focus-visible:border-indigo-500 focus-visible:ring-indigo-500/50"
                placeholder="tu@email.com"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700" htmlFor="password">
                Contraseña
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-10 border-gray-300 px-3 text-sm focus-visible:border-indigo-500 focus-visible:ring-indigo-500/50"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <Button
              type="submit"
              className="h-10 bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              Entrar
            </Button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-indigo-600 hover:underline font-medium">
              Regístrate
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
