import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import RegisterForm from './components/RegisterForm';
import type { RegisterFormData } from './components/RegisterForm';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    setError(null);
    try {
      const { data: authData } = await api.post<{ token: string }>('/auth/register', data);
      localStorage.setItem('token', authData.token);

      const { data: me } = await api.get('/users/me');
      navigate(me.role === 'DRIVER' ? '/driver' : '/passenger');
    } catch (err: any) {
      setError(err.response?.data?.error ?? 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8" style={{ backgroundColor: '#F5F7FF' }}>
      <Card className="w-full max-w-md shadow-2xl border-0">
        <CardHeader>
          <CardTitle className="text-xl text-[#131832]">Crear cuenta</CardTitle>
          <CardDescription className="text-[#628a90cc]">
            Completa los datos para registrarte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm onSubmit={handleSubmit} loading={loading} error={error} />
        </CardContent>
        <CardFooter className="justify-center border-t-0 bg-transparent">
          <p className="text-sm text-slate-500">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="font-medium hover:underline" style={{ color: '#131832' }}>
              Inicia sesión
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
