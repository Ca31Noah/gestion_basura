import React, { useRef, useCallback, useState } from 'react';
import { Container, Typography, Box, Button, TextField, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { GoogleMap, LoadScript, StandaloneSearchBox, Marker, DirectionsRenderer } from '@react-google-maps/api';
import axios from 'axios';

const RoutesPage = () => {
  const mapStyles = {
    height: "400px",
    width: "100%"
  };

  const defaultCenter = {
    lat: -0.4667,
    lng: -76.9871
  };

  const originCoordinates = {
    lat: -0.451826,
    lng: -76.994359
  };

  const searchBoxRef = useRef(null);
  const mapRef = useRef(null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [garbageBins, setGarbageBins] = useState([]);
  const [directions, setDirections] = useState(null);

  const [manualHour, setManualHour] = useState('');
  const [manualDay, setManualDay] = useState('');
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');
  const [manualLevel, setManualLevel] = useState('');

  const [predictedLevel, setPredictedLevel] = useState('');
  const [predictedDay, setPredictedDay] = useState('');
  const [routeDistance, setRouteDistance] = useState('');

  const yellowIcon = 'http://maps.google.com/mapfiles/ms/icons/yellow-dot.png';
  const greenIcon = 'http://maps.google.com/mapfiles/ms/icons/green-dot.png';
  const blueIcon = 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png';

  const getMarkerIcon = (id) => {
    if (id >= 1 && id <= 20) {
      return yellowIcon;
    } else if (id >= 21 && id <= 30) {
      return greenIcon;
    } else if (id >= 31 && id <= 40) {
      return blueIcon;
    } else {
      return null;
    }
  };

  const onLoad = useCallback((ref) => {
    searchBoxRef.current = ref;
  }, []);

  const onPlacesChanged = useCallback(() => {
    const places = searchBoxRef.current.getPlaces();
    const place = places[0];

    if (place) {
      const { geometry: { location } } = place;
      const newCenter = {
        lat: location.lat(),
        lng: location.lng()
      };

      setSelectedPosition(newCenter);
      mapRef.current.panTo(newCenter);
      mapRef.current.setZoom(15);
    }
  }, []);

  const addGarbageBin = () => {
    if (manualLat && manualLng && manualLevel && manualHour && manualDay) {
      const newGarbageBin = {
        position: { lat: parseFloat(manualLat), lng: parseFloat(manualLng) },
        level: parseFloat(manualLevel),
        hour: manualHour,
        day: manualDay
      };
      setGarbageBins([...garbageBins, newGarbageBin]);
      setManualHour('');
      setManualDay('');
      setManualLat('');
      setManualLng('');
      setManualLevel('');
    }
  };

  const clearGarbageBins = () => {
    setGarbageBins([]);
    setDirections(null);
    setRouteDistance('');
  };

  const calculateRoute = async () => {
    const filteredGarbageBins = garbageBins.filter(bin => bin.level >= 50);

    if (filteredGarbageBins.length < 1) {
      alert('Por favor, añada al menos un basurero con un nivel de llenado del 50% o más.');
      return;
    }

    const sortedGarbageBins = [...filteredGarbageBins].sort((a, b) => b.level - a.level);

    const directionsService = new window.google.maps.DirectionsService();
    const waypoints = sortedGarbageBins.slice(0, sortedGarbageBins.length - 1).map(bin => ({
      location: bin.position,
      stopover: true
    }));

    const origin = originCoordinates;
    const destination = sortedGarbageBins[sortedGarbageBins.length - 1].position;

    try {
      const result = await directionsService.route({
        origin,
        destination,
        waypoints,
        optimizeWaypoints: true,
        travelMode: window.google.maps.TravelMode.DRIVING
      });
      setDirections(result);

      // Obtener la distancia de la ruta
      if (result.routes.length > 0) {
        const route = result.routes[0];
        let totalDistance = 0;
        route.legs.forEach((leg) => {
          totalDistance += leg.distance.value;
        });
        setRouteDistance(totalDistance / 1000); // Convertir a kilómetros
      }
    } catch (error) {
      console.error('Error al calcular las direcciones:', error);
    }
  };

  const predictGarbageLevel = async () => {
    if (manualHour && manualDay && manualLat && manualLng) {
      try {
        console.log('Enviando datos para predecir:', {
          hora: manualHour,
          dia: manualDay,
          latitud: manualLat,
          longitud: manualLng
        });

        const response = await axios.post('https://us-central1-migestion-424002.cloudfunctions.net/predict', {
          hora: manualHour,
          dia: manualDay,
          latitud: manualLat,
          longitud: manualLng
        });

        console.log('Respuesta recibida:', response.data);

        const { nivel_basura, dia_predicho } = response.data;

        setPredictedLevel(nivel_basura);
        setPredictedDay(dia_predicho);
      } catch (error) {
        console.error('Error al predecir el nivel de basura:', error);
        alert('Error al predecir el nivel de basura. Verifique la consola para más detalles.');
      }
    } else {
      alert('Por favor, complete todos los campos antes de predecir.');
    }
  };

  const clearPredictions = () => {
    setPredictedLevel('');
    setPredictedDay('');
  };

  const levels = Array.from({ length: 100 }, (_, index) => index + 1);

  const garbageBinLocations = [
    { id: 1, hour: 15, day: 1, lat: -0.465024, lng: -76.987744 },
    { id: 2, hour: 15, day: 5, lat: -0.465392, lng: -76.988331 },
    { id: 3, hour: 15, day: 7, lat: -0.464312, lng: -76.988154 },
    { id: 4, hour: 15, day: 6, lat: -0.463626, lng: -76.988593 },
    { id: 5, hour: 15, day: 2, lat: -0.47073, lng: -76.984508 },
    { id: 6, hour: 15, day: 3, lat: -0.464577, lng: -76.988703 },
    { id: 7, hour: 15, day: 4, lat: -0.463853, lng: -76.989084 },
    { id: 8, hour: 15, day: 6, lat: -0.470481, lng: -76.985171 },
    { id: 9, hour: 15, day: 5, lat: -0.470062, lng: -76.984431 },
    { id: 10, hour: 15, day: 3, lat: -0.470628, lng: -76.984232 },
    { id: 11, hour: 16, day: 1, lat: -0.462549, lng: -76.990503 },
    { id: 12, hour: 16, day: 5, lat: -0.462327, lng: -76.990053 },
    { id: 13, hour: 16, day: 4, lat: -0.463247, lng: -76.990136 },
    { id: 14, hour: 16, day: 7, lat: -0.463027, lng: -76.989688 },
    { id: 15, hour: 19, day: 3, lat: -0.462912, lng: -76.989484 },
    { id: 16, hour: 19, day: 6, lat: -0.462716, lng: -76.989111 },
    { id: 17, hour: 19, day: 5, lat: -0.462088, lng: -76.989342 },
    { id: 18, hour: 19, day: 4, lat: -0.462252, lng: -76.989929 },
    { id: 19, hour: 19, day: 7, lat: -0.470379, lng: -76.985107 },
    { id: 20, hour: 19, day: 3, lat: -0.470105, lng: -76.984463 },
    { id: 21, hour: 19, day: 2, lat: -0.4724626, lng: -76.985525 },
    { id: 22, hour: 19, day: 5, lat: -0.466302, lng: -76.988559 },
    { id: 23, hour: 19, day: 1, lat: -0.466431, lng: -76.987802 },
    { id: 24, hour: 19, day: 6, lat: -0.466683, lng: -76.987502 },
    { id: 25, hour: 19, day: 4, lat: -0.466157, lng: -76.9874 },
    { id: 26, hour: 19, day: 6, lat: -0.466055, lng: -76.988784 },
    { id: 27, hour: 20, day: 5, lat: -0.466511, lng: -76.987148 },
    { id: 28, hour: 22, day: 5, lat: -0.473962, lng: -76.984927 },
    { id: 29, hour: 22, day: 7, lat: -0.473635, lng: -76.984294 },
    { id: 30, hour: 22, day: 5, lat: -0.474691, lng: -76.986365 },
    { id: 31, hour: 22, day: 6, lat: -0.469499, lng: -76.987024 },
    { id: 32, hour: 22, day: 1, lat: -0.469885, lng: -76.987813 },
    { id: 33, hour: 22, day: 2, lat: -0.468952, lng: -76.985957 },
    { id: 34, hour: 22, day: 3, lat: -0.471028, lng: -76.990012 },
    { id: 35, hour: 22, day: 5, lat: -0.468791, lng: -76.985801 },
    { id: 36, hour: 22, day: 6, lat: -0.466747, lng: -76.98935 },
    { id: 37, hour: 22, day: 3, lat: -0.4676, lng: -76.989237 },
    { id: 38, hour: 22, day: 4, lat: -0.46826, lng: -76.990691 },
    { id: 39, hour: 22, day: 4, lat: -0.466436, lng: -76.990975 },
    { id: 40, hour: 23, day: 3, lat: -0.467096, lng: -76.991957 }
  ];

  const handleGarbageBinChange = (event) => {
    const selectedBin = garbageBinLocations.find(bin => bin.id === event.target.value);
    if (selectedBin) {
      setManualHour(selectedBin.hour);
      setManualDay(selectedBin.day);
      setManualLat(selectedBin.lat);
      setManualLng(selectedBin.lng);
    }
  };

  return (
    <Container>
      <Box mt={5}>
        <Typography variant="h4" component="h1" gutterBottom>
          Mapa de la Provincia de Orellana
        </Typography>
        <Box mt={2} mb={2}>
          <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY} libraries={['places']}>
            <StandaloneSearchBox onLoad={onLoad} onPlacesChanged={onPlacesChanged}>
              <input
                type="text"
                placeholder="Buscar lugares"
                style={{
                  boxSizing: `border-box`,
                  border: `1px solid #ccc`,
                  width: `300px`,
                  height: `40px`,
                  padding: `0 12px`,
                  borderRadius: `20px`,
                  boxShadow: `0 2px 6px rgba(0, 0, 0, 0.3)`,
                  fontSize: `14px`,
                  outline: `none`,
                  textOverflow: `ellipses`,
                }}
              />
            </StandaloneSearchBox>
            <GoogleMap
              mapContainerStyle={mapStyles}
              zoom={10}
              center={defaultCenter}
              onLoad={(map) => { mapRef.current = map; }}
            >
              {selectedPosition && <Marker position={selectedPosition} />}
              {garbageBins.map((bin, index) => (
                <Marker
                  key={index}
                  position={bin.position}
                  label={`${bin.level.toFixed(0)}%`}
                  icon={getMarkerIcon(index + 1)}
                />
              ))}
              {garbageBinLocations.map((bin, index) => (
                <Marker
                  key={bin.id}
                  position={{ lat: bin.lat, lng: bin.lng }}
                  icon={getMarkerIcon(bin.id)}
                />
              ))}
              {directions && <DirectionsRenderer directions={directions} />}
            </GoogleMap>
          </LoadScript>
        </Box>
        <Box display="flex" flexDirection="column">
          <Box display="flex" flexWrap="wrap" alignItems="center" mt={2}>
            <FormControl variant="outlined" style={{ marginRight: '10px', marginBottom: '10px', minWidth: '120px' }}>
              <InputLabel>Basurero</InputLabel>
              <Select
                onChange={handleGarbageBinChange}
                label="Basurero"
              >
                {garbageBinLocations.map((bin) => (
                  <MenuItem key={bin.id} value={bin.id}>Basurero {bin.id}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Hora"
              variant="outlined"
              value={manualHour}
              onChange={(e) => setManualHour(e.target.value)}
              style={{ marginRight: '10px', marginBottom: '10px' }}
            />
            <TextField
              label="Día"
              variant="outlined"
              value={manualDay}
              onChange={(e) => setManualDay(e.target.value)}
              style={{ marginRight: '10px', marginBottom: '10px' }}
            />
            <TextField
              label="Latitud"
              variant="outlined"
              value={manualLat}
              onChange={(e) => setManualLat(e.target.value)}
              style={{ marginRight: '10px', marginBottom: '10px' }}
            />
            <TextField
              label="Longitud"
              variant="outlined"
              value={manualLng}
              onChange={(e) => setManualLng(e.target.value)}
              style={{ marginRight: '10px', marginBottom: '10px' }}
            />
            <FormControl variant="outlined" style={{ marginRight: '10px', marginBottom: '10px', minWidth: '120px' }}>
              <InputLabel>Nivel de llenado</InputLabel>
              <Select
                value={manualLevel}
                onChange={(e) => setManualLevel(e.target.value)}
                label="Nivel de llenado"
              >
                {levels.map((level, index) => (
                  <MenuItem key={index} value={level}>{level}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box mt={2}>
            <Button variant="contained" color="primary" onClick={addGarbageBin}>
              Añadir Basurero
            </Button>
          </Box>
        </Box>
        <Box mt={2}>
          <Button variant="contained" color="secondary" onClick={calculateRoute} disabled={garbageBins.length < 2}>
            Calcular Ruta
          </Button>
          <Button variant="contained" color="error" onClick={clearGarbageBins} style={{ marginLeft: '10px' }}>
            Borrar Basureros
          </Button>
        </Box>
        <Box mt={2}>
          <Button variant="contained" color="primary" onClick={predictGarbageLevel}>
            Predecir
          </Button>
          <Button variant="contained" color="warning" onClick={clearPredictions} style={{ marginLeft: '10px' }}>
            Limpiar Predicción
          </Button>
        </Box>
        <Box mt={2}>
          <TextField
            label="Nivel de basura predicho"
            variant="outlined"
            value={predictedLevel}
            InputProps={{
              readOnly: true,
            }}
            fullWidth
            style={{ marginBottom: '10px' }}
          />
          <TextField
            label="Día predicho"
            variant="outlined"
            value={predictedDay}
            InputProps={{
              readOnly: true,
            }}
            fullWidth
          />
        </Box>
        <Box mt={2}>
          <Typography variant="h6">Distancia del recorrido: {routeDistance ? `${routeDistance.toFixed(2)} kilómetros` : 'N/A'}</Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default RoutesPage;
