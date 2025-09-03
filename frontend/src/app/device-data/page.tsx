"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Box, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';

interface DeviceData {
  id: string;
  timestamp: string;
  data: any;
  device?: { id: string; name: string };
}

export default function DeviceDataPage() {
  const [dataList, setDataList] = useState<DeviceData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/device-data', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDataList(data.slice(0, 10)); // mostra apenas os 10 últimos
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Dados dos Dispositivos</Typography>
      </Box>
      {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
            <CircularProgress color="primary" size={48} thickness={5} />
          </Box>
      ) : (
        <TableContainer component={Box} sx={{ bgcolor: '#ffffff', borderRadius: 2, boxShadow: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#dddddd' }}>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Dispositivo</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Timestamp</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Dados</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataList.map(d => (
                <TableRow key={d.id}>
                  <TableCell sx={{ color: '#222831' }}>{d.device?.name}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{d.timestamp}</TableCell>
                  <TableCell>
                    <Box sx={{ bgcolor: '#dddddd', p: 1, borderRadius: 1, fontSize: '0.85rem', maxWidth: 300, overflowX: 'auto', color: '#ffffff' }}>
                      <pre style={{ margin: 0 }}>{JSON.stringify(d.data, null, 2)}</pre>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
