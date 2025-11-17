import React, { useState } from 'react';
import { Container, Typography, Box, Grid, TextField, Button, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import planetImage from '../images/planeta.png';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    try {
      const response = await axios.post('https://us-central1-migestion-424002.cloudfunctions.net/app/api/register', {
        username,
        email,
        password,
        confirmPassword
      });
      console.log(response.data);
      alert('Registro exitoso');
    } catch (error) {
      console.error(error);
      alert('Error al registrarse');
    }
  };

  return (
    <Container maxWidth="sm">
      <Grid container spacing={2} justifyContent="center" alignItems="center" mt={5}>
        <Grid item xs={12} sm={6} md={4} textAlign="center">
          <img
            src={planetImage}
            alt="Imagen del planeta"
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </Grid>
      </Grid>
      <Box mt={8} style={{ border: '2px solid black', borderRadius: '8px', padding: '16px' }}>
        <Box mb={2} style={{ border: '2px solid black', borderRadius: '8px', padding: '8px', textAlign: 'center' }}>
          <Typography variant="h4" component="h1" style={{ display: 'inline-block' }} fontWeight="fontWeightBold">
            ACCESO
          </Typography>
        </Box>
        <Box textAlign="center">
          <Typography variant="h4" component="h1" gutterBottom>
            Registro
          </Typography>
        </Box>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Nombre de usuario"
            variant="outlined"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            label="Correo electrónico"
            type="email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Contraseña"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            label="Confirmar contraseña"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Box mt={2}>
            <Button variant="contained" color="primary" type="submit" fullWidth>
              Registrarse
            </Button>
          </Box>
        </form>
        <Box mt={2}>
          <Typography variant="body1">
            ¿Ya tienes una cuenta?{' '}
            <Link component={RouterLink} to="/login">
              Inicia sesión aquí
            </Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default RegisterPage;
