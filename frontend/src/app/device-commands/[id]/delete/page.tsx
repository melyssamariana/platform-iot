"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CircularProgress, Box } from '@mui/material';

export default function DeviceCommandDeletePage() {
  const { id } = useParams();
  const [command, setCommand] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function fetchCommand() {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/device-commands/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCommand(data);
      setLoading(false);
    }
    fetchCommand();
  }, [id]);

  async function handleDelete() {
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/device-commands/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erro ao excluir comando');
      router.push('/device-commands');
    } catch (err: any) {
      setError(err.message);
    }
  }

if (loading) return (
  <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
    <CircularProgress color="primary" size={48} thickness={5} />
  </Box>
);
  if (!command) return <div>Comando não encontrado.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Excluir Comando</h2>
      <div className="mb-2"><b>Comando:</b> {command.command}</div>
      <div className="mb-2"><b>Status:</b> {command.status}</div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded font-bold hover:bg-red-700" onClick={handleDelete}>Confirmar Exclusão</button>
      <button className="mt-4 ml-2 bg-gray-300 text-gray-800 px-4 py-2 rounded font-bold hover:bg-gray-400" onClick={() => router.push('/device-commands')}>Cancelar</button>
    </div>
  );
}
