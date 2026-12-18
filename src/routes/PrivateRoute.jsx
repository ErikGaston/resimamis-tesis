import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ConsentimientoGate } from '../pages/consentimiento/ConsentimientoGate';

export const PrivateRoute = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Primer ingreso (o texto nuevo): pide firmar el consentimiento antes de usar el sistema.
  return <ConsentimientoGate>{children}</ConsentimientoGate>;
};
