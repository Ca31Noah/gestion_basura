import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#008F39', // Aquí puedes usar el color que prefieras. '#00FF00' es un ejemplo de color verde claro.
    },
    secondary: {
      main: '#ff5722', // Color secundario
    },
    background: {
      default: '#f5f5f5', // Fondo por defecto
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

export default theme;
