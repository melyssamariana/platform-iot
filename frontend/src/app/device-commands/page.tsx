"use client";
import { useEffect, useState } from 'react';
import { Box, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Menu, MenuItem, CircularProgress } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Link from 'next/link';

interface DeviceCommand {
  id: string;
  command: string;
  status: string;
  timestamp: string;
  device?: { id: string; name: string };
  user?: { id: string; email: string };
}

export default function DeviceCommandsPage() {
  const [commands, setCommands] = useState<DeviceCommand[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCommands() {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/device-commands', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCommands(Array.isArray(data) ? data : []);
      setLoading(false);
    }
    fetchCommands();
  }, []);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Comandos</Typography>
        <IconButton component={Link} href="/device-commands/new" color="primary" sx={{ fontSize: 32 }}>
          <AddCircleIcon fontSize="inherit" />
        </IconButton>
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
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Comando</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Dispositivo</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Usuário</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {commands.map(cmd => (
                <TableRow key={cmd.id} hover sx={{ cursor: 'pointer' }} onClick={() => window.location.href = `/device-commands/${cmd.id}`}>
                  <TableCell sx={{ color: '#222831' }}>{cmd.command}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{cmd.status}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{cmd.device?.name}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{cmd.user?.email}</TableCell>
                  <TableCell>
                    <IconButton
                      onClick={e => {
                        e.stopPropagation();
                        setMenuAnchor(e.currentTarget);
                        setMenuId(cmd.id);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchor}
                      open={menuId === cmd.id && Boolean(menuAnchor)}
                      onClose={() => { setMenuAnchor(null); setMenuId(null); }}
                    >
                      <MenuItem component={Link} href={`/device-commands/${cmd.id}/edit`}>Editar</MenuItem>
                      <MenuItem component={Link} href={`/device-commands/${cmd.id}/delete`}>Excluir</MenuItem>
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
