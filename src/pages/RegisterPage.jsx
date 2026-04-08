import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const resp = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password }),
      });

      if (!resp.ok) {
        const errorData = await resp.json().catch(() => null);
        const message = (errorData && (errorData.message || errorData.error)) || 'Error en el registro';
        throw new Error(message);
      }

      setSuccess('Registro exitoso. Redirigiendo a login...');
      setTimeout(() => {
        navigate('/login');
      }, 1200);
    } catch (e) {
      setError(e.message || 'Error al registrar usuario');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
      <Card className="w-full max-w-md rounded-2xl bg-white py-0 shadow-md">
        <CardHeader className="px-8 pt-10 pb-0">
          <CardTitle className="text-2xl font-bold text-gray-800">Crear cuenta</CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Rellena los datos para registrarte
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-10 pt-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700" htmlFor="nombre">
                Nombre
              </label>
              <Input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="h-10 border-gray-300 px-3 text-sm focus-visible:border-indigo-500 focus-visible:ring-indigo-500/50"
                placeholder="Tu nombre"
              />
            </div>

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

            {success && (
              <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                {success}
              </p>
            )}

            <Button
              type="submit"
              className="h-10 bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              Registrar
            </Button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-indigo-600 hover:underline font-medium">
              Inicia sesión
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
