"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Box, CircularProgress } from '@mui/material';

export default function DeviceDataViewPage() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) return   (<Box display="flex" justifyContent="center" alignItems="center" height="60vh">
    <CircularProgress color="primary" size={48} thickness={5} />
  </Box>);
  if (!data) return <div>Dado não encontrado.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Dados do Dispositivo</h2>
      <div className="mb-2"><b>Dispositivo:</b> {data.device?.name}</div>
      <div className="mb-2"><b>Timestamp:</b> {data.timestamp}</div>
      <div className="mb-2"><b>Dados:</b>
        <pre className="bg-gray-100 p-2 rounded text-xs max-w-xs overflow-x-auto">{JSON.stringify(data.data, null, 2)}</pre>
      </div>
    </div>
  );
}
