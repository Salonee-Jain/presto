import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE } from './config';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import Landing from './page/Landing';
import Register from './page/register';
import Login from './page/login';
import Dashboard from './page/Dashbaord';
import Presentation from './page/Presentation';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [presentations, setPresentations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPresentations = async () => {
    setLoading(true);
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setPresentations([]);
        setLoading(false);
        return;
      }

      const response = await axios.get(`${API_BASE}/store`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      setPresentations(response.data.store.presentations);
    } catch (error) {
      console.error('Error fetching presentations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPresentations();
  }, []);

  if (loading) {
    return (
      <Box
        minHeight="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bgcolor="background.default"
      >
        <CircularProgress size={40} />
      </Box>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register onLogin={fetchPresentations} />} />
        <Route path="/login" element={<Login onLogin={fetchPresentations} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard presentations={presentations} setPresentations={setPresentations} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/presentation/:id"
          element={
            <ProtectedRoute>
              <Presentation presentations={presentations} setPresentations={setPresentations} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
