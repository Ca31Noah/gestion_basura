import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RoutesPage from './pages/RoutesPage';
import RegisterPage from './pages/RegisterPage'; 
import ServiciosPage from './pages/ServiciosPage';
import AdminPage from './pages/AdminPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} /> 
        <Route path="/servicio" element={<ServiciosPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/routes" element={<RoutesPage/>} />
      </Routes>
    </Router>
  );
}

export default App;
