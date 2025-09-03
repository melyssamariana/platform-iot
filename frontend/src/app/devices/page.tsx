"use client";
import { useEffect, useState } from 'react';
import { Box, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Menu, MenuItem, CircularProgress } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Link from 'next/link';

interface Device {
  id: string;
  name: string;
  serialNumber: string;
  type?: string;
  model?: string;
  firmwareVersion?: string;
  location?: string;
  isActive: boolean;
  status: string;
  lastCommunication?: string;
  dataFrequency: number;
}

export default function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDevices() {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/devices', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDevices(data);
      setLoading(false);
    }
    fetchDevices();
  }, []);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700} color="#fff">Dispositivos</Typography>
        <IconButton component={Link} href="/devices/new" color="primary" sx={{ fontSize: 32 }}>
          <AddCircleIcon fontSize="inherit" />
        </IconButton>
      </Box>
      {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
            <CircularProgress color="primary" size={48} thickness={5} />
          </Box>
      ) : (
        <TableContainer component={Box} sx={{ bgcolor: '#fff', borderRadius: 2, boxShadow: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#222831' }}>
                <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Nome</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Serial</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Tipo</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {devices.map(device => (
                <TableRow key={device.id} hover sx={{ cursor: 'pointer' }} onClick={() => window.location.href = `/devices/${device.id}`}>
                  <TableCell sx={{ color: '#222831' }}>{device.name}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{device.serialNumber}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{device.type}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{device.status}</TableCell>
                  <TableCell>
                    <IconButton
                      onClick={e => {
                        e.stopPropagation();
                        setMenuAnchor(e.currentTarget);
                        setMenuId(device.id);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchor}
                      open={menuId === device.id && Boolean(menuAnchor)}
                      onClose={() => { setMenuAnchor(null); setMenuId(null); }}
                    >
                      <MenuItem component={Link} href={`/devices/${device.id}/edit`}>Editar</MenuItem>
                      <MenuItem component={Link} href={`/devices/${device.id}/delete`}>Excluir</MenuItem>
                    </Menu>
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
