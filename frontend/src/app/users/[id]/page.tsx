"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, CircularProgress } from '@mui/material';

export default function UserViewPage() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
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

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
    <CircularProgress color="primary" size={48} thickness={5} />
  </Box>;
  if (!user) return <div>Usuário não encontrado.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{user.email}</h2>
      <div className="mb-2"><b>Nome:</b> {user.name}</div>
      <div className="mb-2"><b>Papel:</b> {user.role}</div>
      <div className="mb-2"><b>Ativo:</b> {user.isActive ? 'Sim' : 'Não'}</div>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded font-bold hover:bg-blue-700" onClick={() => router.push(`/users/${id}/edit`)}>Editar</button>
    </div>
  );
}
