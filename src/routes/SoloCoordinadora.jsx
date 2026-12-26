import React from 'react';
import { Alert, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { isCoordinadoraSession } from '../utils/coordinadoraRole';

/** Pantallas de gestión: una voluntaria que entra por la URL ve el aviso en vez de un error del back. */
export const SoloCoordinadora = ({ children }) => {
  const navigate = useNavigate();
  if (isCoordinadoraSession()) return children;

  return (
    <Box sx={{ p: 3 }}>
      <Alert severity="warning" sx={{ mb: 2 }}>Esta sección es solo para coordinadoras.</Alert>
      <Button variant="contained" onClick={() => navigate('/overview')} sx={{ textTransform: 'none', minHeight: 44 }}>
        Volver al inicio
      </Button>
    </Box>
  );
};
