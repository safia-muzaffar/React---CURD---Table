import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Navbar from './Navbar';
import EditNoteIcon from '@mui/icons-material/EditNote';
import DisabledByDefaultIcon from '@mui/icons-material/DisabledByDefault';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { Box, Tooltip, IconButton, Typography } from '@mui/material';

const MySwal = withReactContent(Swal);

export default function BasicTable({ userdata, onUserDeleted }) {
  const navigate = useNavigate();

  const deleteUser = async (ID) => {
    const result = await MySwal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the user.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3000/users/${ID}`);
        await MySwal.fire({
          icon: 'success',
          title: 'Deleted',
          text: 'User deleted successfully.',
          confirmButtonColor: '#10b981',
        });
        if (typeof onUserDeleted === 'function') {
          onUserDeleted(ID);
        } else {
          // fallback: reload
          window.location.reload();
        }
      } catch (err) {
        console.error(err);
        MySwal.fire({
          icon: 'error',
          title: 'Failed',
          text: err?.response?.data?.message || 'Could not delete user.',
          confirmButtonColor: '#ef4444',
        });
      }
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #4338ca 50%, #a78bfa 100%)',
        pb: 6,
      }}
    >
      <Navbar />
      <Box
        sx={{
          maxWidth: '1100px',
          mx: 'auto',
          mt: 4,
          px: 2,
        }}
      >
        <Box
          component={Paper}
          elevation={16}
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 40px 80px -20px rgba(67,56,202,0.35)',
          }}
        >
          <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ color: '#f5f3ff', fontWeight: 700 }}>
              Users
            </Typography>
            <Typography variant="body2" sx={{ color: '#d1d5db' }}>
              Manage existing users — edit or delete as needed.
            </Typography>
          </Box>
          <TableContainer>
            <Table sx={{ minWidth: 650 }} aria-label="styled table">
              <TableHead>
                <TableRow
                  sx={{
                    background: 'linear-gradient(90deg, #6366f1 0%, #a78bfa 100%)',
                  }}
                >
                  {['ID', 'Name', 'Username', 'Email', 'Phone', 'Action'].map((head) => (
                    <TableCell
                      key={head}
                      sx={{
                        color: 'white',
                        fontSize: 15,
                        fontWeight: 600,
                        borderBottom: 'none',
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {userdata && userdata.length ? (
                  userdata.map((e) => (
                    <TableRow
                      key={e.id}
                      sx={{
                        '&:hover': {
                          background: 'rgba(255,255,255,0.04)',
                        },
                        transition: 'background 0.2s',
                      }}
                    >
                      <TableCell sx={{ color: '#e5e7eb' }}>{e.id}</TableCell>
                      <TableCell sx={{ color: '#f5f3ff' }}>{e.name}</TableCell>
                      <TableCell sx={{ color: '#d1d5db' }}>{e.username}</TableCell>
                      <TableCell sx={{ color: '#d1d5db' }}>{e.email}</TableCell>
                      <TableCell sx={{ color: '#d1d5db' }}>{e.phone}</TableCell>
                      <TableCell>
                        <Tooltip title="Edit user">
                          <IconButton
                            onClick={() => navigate(`/edit/${e.id}`)}
                            size="small"
                            sx={{
                              mr: 1,
                              background: 'rgba(16,185,129,0.08)',
                              '&:hover': {
                                background: 'rgba(16,185,129,0.15)',
                              },
                            }}
                          >
                            <EditNoteIcon sx={{ color: '#10b981' }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete user">
                          <IconButton
                            onClick={() => deleteUser(e.id)}
                            size="small"
                            sx={{
                              background: 'rgba(239,68,68,0.08)',
                              '&:hover': {
                                background: 'rgba(239,68,68,0.15)',
                              },
                            }}
                          >
                            <DisabledByDefaultIcon sx={{ color: '#ef4444' }} />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ color: '#c7d2fe', py: 4 }}>
                      No users available.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>
    </Box>
  );
}
