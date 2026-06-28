import React, { useState } from 'react';
import type { Role } from '../../../types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import RoleSelector from './RoleSelector';

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
}

interface RegisterFormProps {
  onSubmit: (data: RegisterFormData) => void;
  loading: boolean;
  error: string | null;
}

export default function RegisterForm({ onSubmit, loading, error }: RegisterFormProps) {
  const [form, setForm] = useState<RegisterFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'PASSENGER',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const inputClass = 'bg-slate-50 border-slate-200 focus-visible:ring-[#56D8EC]/50 focus-visible:border-[#56D8EC]';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex flex-col gap-1.5 flex-1">
          <Label htmlFor="firstName" className="text-gray-700">Nombre</Label>
          <Input
            id="firstName"
            name="firstName"
            type="text"
            value={form.firstName}
            onChange={handleChange}
            required
            placeholder="Ana"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          <Label htmlFor="lastName" className="text-gray-700">Apellido</Label>
          <Input
            id="lastName"
            name="lastName"
            type="text"
            value={form.lastName}
            onChange={handleChange}
            required
            placeholder="García"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="text-gray-700">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="correo@ejemplo.com"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password" className="text-gray-700">Contraseña</Label>
        <Input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          minLength={6}
          placeholder="••••••••"
          className={inputClass}
        />
      </div>

      <RoleSelector
        value={form.role}
        onChange={(role) => setForm((prev) => ({ ...prev, role }))}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-[#131832] hover:bg-[#1e2545] text-white mt-1"
      >
        {loading ? 'Registrando...' : 'Registrarse'}
      </Button>
    </form>
  );
}
