"use client";
import { useEffect, useState } from 'react';
import { Box, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Menu, MenuItem, CircularProgress } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
  isActive: boolean;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUsers(data);
      setLoading(false);
    }
    fetchUsers();
  }, []);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Usuários</Typography>
        <IconButton component={Link} href="/users/new" color="primary" sx={{ fontSize: 32 }}>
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
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Email</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Nome</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Papel</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Ativo</TableCell>
                <TableCell sx={{ color: '#222831', fontWeight: 700 }}>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id} hover sx={{ cursor: 'pointer' }} onClick={() => window.location.href = `/users/${user.id}`}>
                  <TableCell sx={{ color: '#222831' }}>{user.email}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{user.name}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{user.role}</TableCell>
                  <TableCell sx={{ color: '#222831' }}>{user.isActive ? 'Sim' : 'Não'}</TableCell>
                  <TableCell>
                    <IconButton
                      onClick={e => {
                        e.stopPropagation();
                        setMenuAnchor(e.currentTarget);
                        setMenuId(user.id);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchor}
                      open={menuId === user.id && Boolean(menuAnchor)}
                      onClose={() => { setMenuAnchor(null); setMenuId(null); }}
                    >
                      <MenuItem component={Link} href={`/users/${user.id}/edit`}>Editar</MenuItem>
                      <MenuItem component={Link} href={`/users/${user.id}/delete`}>Excluir</MenuItem>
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
