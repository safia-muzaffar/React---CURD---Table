import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { Paper, TextField, Button, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';

const MySwal = withReactContent(Swal);

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editUser, setEdituser] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const isValid = () =>
    editUser.name.trim() &&
    editUser.username.trim() &&
    editUser.email.trim() &&
    editUser.phone.trim();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/users/${id}`)
      .then((res) => {
        setEdituser(res.data);
      })
      .catch((err) => {
        console.error(err);
        MySwal.fire({
          icon: 'error',
          title: 'Failed to load user',
          text: 'Could not fetch user data.',
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const editUserfun = async () => {
    if (!isValid()) {
      MySwal.fire({
        icon: 'warning',
        title: 'Missing fields',
        text: 'Please complete all fields before submitting.',
        confirmButtonColor: '#6366f1',
      });
      return;
    }
    setSubmitting(true);
    try {
      await axios.put(`http://localhost:3000/users/${id}`, editUser);
      await MySwal.fire({
        icon: 'success',
        title: 'Updated',
        text: 'User updated successfully.',
        confirmButtonColor: '#10b981',
      });
      navigate('/');
    } catch (err) {
      console.error(err);
      MySwal.fire({
        icon: 'error',
        title: 'Update failed',
        text: err?.response?.data?.message || 'Something went wrong.',
        confirmButtonColor: '#ef4444',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Box
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #4338ca 50%, #a78bfa 100%)',
          color: '#f5f3ff',
        }}
      >
        Loading...
      </Box>
    );
  }

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
        background: 'linear-gradient(135deg, #0f172a 0%, #4338ca 50%, #a78bfa 100%)',
      }}
    >
      <Paper
        elevation={16}
        sx={{
          width: '100%',
          maxWidth: 500,
          p: 4,
          borderRadius: 3,
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 40px 80px -20px rgba(67,56,202,0.35)',
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#f5f3ff', textAlign: 'center' }}>
          Edit User
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: '#d1d5db', textAlign: 'center' }}>
          Update the user details below.
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {['name', 'username', 'email', 'phone'].map((field) => (
            <TextField
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              variant="filled"
              value={editUser[field]}
              fullWidth
              onChange={(e) => setEdituser((prev) => ({ ...prev, [field]: e.target.value }))}
              size="medium"
              InputProps={{
                sx: {
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 1.5,
                  color: '#f8f9fa',
                  '& .MuiInputBase-input': { color: '#f8f9fa' },
                  '& .MuiInputLabel-root': { color: '#c7d2fe' },
                  '& .MuiFilledInput-root:before': { borderBottom: 'none' },
                },
              }}
              InputLabelProps={{ shrink: true }}
            />
          ))}
        </Box>
        <Button
          onClick={editUserfun}
          disabled={!isValid() || submitting}
          fullWidth
          variant="contained"
          sx={{
            mt: 4,
            py: 1.5,
            fontWeight: 600,
            textTransform: 'uppercase',
            background: 'linear-gradient(90deg, #6366f1 0%, #a78bfa 100%)',
            boxShadow: '0 12px 30px -10px rgba(167,139,250,0.6)',
          }}
        >
          {submitting ? 'Updating...' : 'Submit'}
        </Button>
        <Typography variant="caption" sx={{ display: 'block', mt: 2, textAlign: 'center', color: '#9ca3af' }}>
          Changes will reflect immediately after saving.
        </Typography>
      </Paper>
    </Box>
  );
};

export default Edit;
