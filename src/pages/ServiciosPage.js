import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Paper, Divider, Grid, Card, CardContent } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { styled } from '@mui/material/styles';
import horarios from './horarios';
import camionRecolectorImg from '../images/camion.png'; // Importa la imagen del camión recolector

// Estilos personalizados para el componente
const CustomButton = styled(Button)(({ theme }) => ({
  marginLeft: theme.spacing(2),
}));

const CustomPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginTop: theme.spacing(3),
  backgroundColor: '#f0f0f0', // Cambia el color de fondo del papel
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(3), // Agrega espacio inferior
}));

const CamionImg = styled('img')(({ theme }) => ({
  width: '300px', // Reduce el tamaño de la imagen
  height: 'auto',
  marginBottom: theme.spacing(2),
}));

const ZonaCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3), // Agrega espacio inferior
  backgroundColor: '#fff', // Cambia el color de fondo de la tarjeta
  borderRadius: '15px',
  boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)', // Agrega una sombra más suave
  transition: 'transform 0.3s', // Agrega una transición suave
  '&:hover': {
    transform: 'scale(1.05)', // Escala la tarjeta al pasar el cursor sobre ella
  },
}));

const ZonaCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2),
}));

const BarrioTypography = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
}));

const ServiciosPage = () => {
  const [zona, setZona] = useState('');
  const [horariosFiltrados, setHorariosFiltrados] = useState(horarios);
  const [error, setError] = useState('');

  const handleBuscarHorarios = () => {
    const resultados = horarios.filter(h => h.zona.toLowerCase().includes(zona.toLowerCase()));
    if (resultados.length > 0) {
      setHorariosFiltrados(resultados);
      setError('');
    } else {
      setHorariosFiltrados([]);
      setError('No se encontraron horarios para la zona proporcionada.');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleBuscarHorarios();
    }
  };

  return (
    <Container>
      <HeaderSection>
        <CamionImg src={camionRecolectorImg} alt="Camión recolector" />
        <Typography variant="h4" component="h1" gutterBottom fontWeight="fontWeightBold">
          HORARIOS DE RECOLECCIÓN
        </Typography>
        <Box display="flex" justifyContent="center">
          <TextField
            label="Buscar Zona"
            variant="outlined"
            value={zona}
            onChange={(e) => setZona(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ backgroundColor: '#fff', borderRadius: '20px', marginRight: '10px', width: '300px' }}
          />
          <CustomButton
            variant="contained"
            color="primary"
            onClick={handleBuscarHorarios}
            startIcon={<SearchIcon />}
            style={{ borderRadius: '20px' }}
          >
            Buscar
          </CustomButton>
        </Box>
        {error && <Typography color="error">{error}</Typography>}
      </HeaderSection>
      <CustomPaper elevation={3}>
        <Grid container spacing={3}>
          {horariosFiltrados.map((h, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <ZonaCard>
                <ZonaCardContent>
                  <Typography variant="h6" component="h2" gutterBottom>
                    {h.zona}
                  </Typography>
                  <Divider />
                  <Box mt={2}>
                    <Typography variant="subtitle1" gutterBottom>
                      Horarios Diurnos
                    </Typography>
                    {h.barrios.map((barrio, idx) => (
                      <BarrioTypography variant="body2" key={idx} gutterBottom>
                        <strong>{barrio.nombre}</strong>: {barrio.dias} - {barrio.mañana}
                      </BarrioTypography>
                    ))}
                  </Box>
                  <Divider />
                  <Box mt={2}>
                    <Typography variant="subtitle1" gutterBottom>
                      Horarios Nocturnos
                    </Typography>
                    {h.barrios.map((barrio, idx) => (
                      <BarrioTypography variant="body2" key={idx} gutterBottom>
                        <strong>{barrio.nombre}</strong>: {barrio.dias} - {barrio.noche}
                      </BarrioTypography>
                    ))}
                  </Box>
                </ZonaCardContent>
              </ZonaCard>
            </Grid>
          ))}
        </Grid>
      </CustomPaper>
    </Container>
  );
};

export default ServiciosPage;
