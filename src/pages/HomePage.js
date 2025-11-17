import React from 'react';
import { Container, Typography, Box, Grid} from '@mui/material';
import threeRImage from '../images/3r.png'; // Asegúrate de que la ruta sea correcta
import planetImage from '../images/planeta.png'; // Asegúrate de que la ruta sea correcta

const HomePage = () => {
  return (
    <Container>
      <Box
        mt={5}
        sx={{
          border: '2px solid black',
          borderRadius: '8px',
          padding: '16px',
          textAlign: 'center'
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          Gestión de Residuos "GRS"
        </Typography>
        <Grid container spacing={2} justifyContent="center" alignItems="center" mt={5}>
          <Grid item xs={12} sm={6} md={4}>
            <img
              src={planetImage}
              alt="Imagen del planeta"
              style={{ maxWidth: '70%', height: 'auto' }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <img
              src={threeRImage}
              alt="Imagen de las 3R"
              style={{ maxWidth: '70%', height: 'auto' }}
            />
          </Grid>
        </Grid>
      </Box>
      <Box mt={5} textAlign="center">
        <Typography variant="h2" component="h1" gutterBottom>
          BIENVENIDOS
        </Typography>
      </Box>
    </Container>
  );
};

export default HomePage;
