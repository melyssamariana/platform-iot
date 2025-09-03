"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, CircularProgress } from '@mui/material';

export default function DeviceDataEditPage() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/device-data/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      setData(result);
      setLoading(false);
    }
    fetchData();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/device-data/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Erro ao atualizar dado');
      router.push(`/device-data/${id}`);
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
    <CircularProgress color="primary" size={48} thickness={5} />
  </Box>;
  if (!data) return <div>Dado não encontrado.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Editar Dado do Dispositivo</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" value={data.device?.name || ''} disabled className="border px-4 py-2 rounded bg-gray-100" />
        <input type="text" value={data.timestamp} disabled className="border px-4 py-2 rounded bg-gray-100" />
        <textarea value={JSON.stringify(data.data, null, 2)} onChange={e => setData({ ...data, data: JSON.parse(e.target.value) })} className="border px-4 py-2 rounded" rows={6} />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">Salvar</button>
      </form>
    </div>
  );
}
