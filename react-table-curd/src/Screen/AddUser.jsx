import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { Paper, TextField, Button, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
// import withReactContent from 'sweetalert2-react-content';


const MySwal = withReactContent(Swal);

const fieldsMeta = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'username', label: 'Username', type: 'text' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Phone Number', type: 'tel' },
];

const AddUser = () => {
  const [adduser, setAdduser] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const isValid = () => {
    return (
      adduser.name.trim() &&
      adduser.username.trim() &&
      adduser.email.trim() &&
      adduser.phone.trim()
    );
  };

  const handleChange = (key) => (e) => {
    setAdduser((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const addUser = async () => {
    if (!isValid()) {
      MySwal.fire({
        icon: 'warning',
        title: 'Missing fields',
        text: 'Please fill out all fields before submitting.',
        confirmButtonColor: '#6366f1',
      });
      return;
    }

    setSubmitting(true);
    try {
      await axios.post('http://localhost:3000/users', adduser);
      await MySwal.fire({
        icon: 'success',
        title: 'User Created',
        text: 'Create User Successfully',
        confirmButtonColor: '#10b981',
      });
      // navigate if needed: replace with react-router's useNavigate in parent context
      window.history.back();
    } catch (err) {
      console.error(err);
      MySwal.fire({
        icon: 'error',
        title: 'Failed',
        text: err?.response?.data?.message || 'Something went wrong while creating the user.',
        confirmButtonColor: '#ef4444',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 3,
        background: 'linear-gradient(135deg, #0f172a 0%, #4338ca 50%, #a78bfa 100%)',
      }}
    >
      <Paper
        elevation={12}
        sx={{
          maxWidth: 500,
          width: '100%',
          p: 4,
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 30px 60px -10px rgba(67,56,202,0.35)',
        }}
      >
        <Box sx={{ mb: 2, textAlign: 'center' }}>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700, color: '#f5f3ff' }}>
            Add New User
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: '#d1d5db' }}>
            Fill in the details below to create a user.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {fieldsMeta.map(({ key, label, type }) => (
            <TextField
              key={key}
              onChange={handleChange(key)}
              value={adduser[key]}
              fullWidth
              id={`outlined-${key}`}
              label={label}
              variant="filled"
              type={type}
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
              InputLabelProps={{
                shrink: true,
              }}
            />
          ))}
        </Box>
        <Box sx={{ mt: 4 }}>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={addUser}
              disabled={!isValid() || submitting}
              fullWidth
              variant="contained"
              sx={{
                py: 1.5,
                fontWeight: 600,
                letterSpacing: 1,
                textTransform: 'uppercase',
                background: 'linear-gradient(90deg, #6366f1 0%, #a78bfa 100%)',
                boxShadow: '0 12px 30px -10px rgba(167,139,250,0.6)',
              }}
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </Button>
          </motion.div>
        </Box>
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: '#9ca3af' }}>
            By creating a user you agree to the terms and data policy.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddUser;
