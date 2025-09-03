"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, CircularProgress } from '@mui/material';

export default function UserDeletePage() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUser(data);
      setLoading(false);
    }
    fetchUser();
  }, [id]);

  async function handleDelete() {
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erro ao excluir usuário');
      router.push('/users');
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
    <CircularProgress color="primary" size={48} thickness={5} />
  </Box>;
  if (!user) return <div>Usuário não encontrado.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Excluir Usuário</h2>
      <div className="mb-2"><b>Email:</b> {user.email}</div>
      <div className="mb-2"><b>Nome:</b> {user.name}</div>
      <div className="mb-2"><b>Papel:</b> {user.role}</div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded font-bold hover:bg-red-700" onClick={handleDelete}>Confirmar Exclusão</button>
      <button className="mt-4 ml-2 bg-gray-300 text-gray-800 px-4 py-2 rounded font-bold hover:bg-gray-400" onClick={() => router.push('/users')}>Cancelar</button>
    </div>
  );
}
