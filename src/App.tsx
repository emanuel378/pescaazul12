import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import Perfil from './pages/Perfil';
import RegistroPeixe from './pages/RegistroPeixe';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} /> {/* Redireciona para login por padrão */}
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/registrar-peixe" element={<RegistroPeixe />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;