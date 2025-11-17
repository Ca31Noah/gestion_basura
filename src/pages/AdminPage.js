// src/pages/AdminPage.js
import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AdminPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <Container>
      <Box mt={4} mb={4} textAlign="center">
        <Typography variant="h4">Panel de Administración</Typography>
      </Box>
      <Box textAlign="center">
        <Button variant="contained" color="primary" onClick={handleLogout}>
          Cerrar Sesión
        </Button>
      </Box>
    </Container>
  );
};

export default AdminPage;
