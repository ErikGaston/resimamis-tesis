import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AxiosInstance from '../../../redux/interceptor/interceptor';
import { getIdVolunteer } from '../../../utils/localStorage';
import { showToast } from '../../../redux/actions/toastActions';
import { getVolunteersFree } from '../../../redux/actions/volunteerActions';
import { resolveApiErrorMessage } from '../../../utils/apiErrorMessage';

const NAVY = '#152C70';
const hora = (f) => (f ? dayjs(f).format('HH:mm') : '');

/**
 * Tarjeta de Inicio para marcar la entrada y la salida del día sin ir a Tareas.
 * Sin entrada: llamado grande a registrarla. Adentro: hora de entrada y botón de salida.
 */
const TarjetaEntrada = () => {
  const dispatch = useDispatch();
  const id = getIdVolunteer();
  // undefined = cargando, null = sin entrada hoy, objeto = la última jornada de hoy
  const [jornada, setJornada] = useState(undefined);
  const [ocupado, setOcupado] = useState(false);

  const cargar = useCallback(async () => {
    if (!id) return;
    try {
      const r = await AxiosInstance.get(`/asistencia/id/${id}`);
      setJornada(r?.data?.data ?? null);
    } catch {
      setJornada(null);
    }
  }, [id]);

  useEffect(() => { cargar(); }, [cargar]);

  const marcar = async (tipo) => {
    if (ocupado) return;
    setOcupado(true);
    try {
      await AxiosInstance.post(`/asistencia/${tipo}/${id}`);
      dispatch(showToast({ message: tipo === 'entrada' ? '¡Entrada registrada! Buen turno.' : 'Salida registrada. ¡Gracias por venir!', severity: 'success' }));
      await cargar();
      dispatch(getVolunteersFree());
    } catch (err) {
      dispatch(showToast({ message: resolveApiErrorMessage(err), severity: 'error' }));
    } finally {
      setOcupado(false);
    }
  };

  if (!id || jornada === undefined) return null;

  const adentro = jornada && !jornada.fechaHoraSalida;

  if (adentro) {
    return (
      <Box sx={{ mx: 2.5, mt: 1.5, p: 1.75, borderRadius: '16px', bgcolor: '#fff', border: '1px solid rgba(46,125,50,0.25)', display: 'flex', alignItems: 'center', gap: 1.5, boxShadow: '0 4px 14px rgba(21,44,112,0.08)' }}>
        <CheckCircleRoundedIcon sx={{ color: '#2E7D32', fontSize: 30 }} />
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ color: NAVY, fontWeight: 700, fontSize: 15 }}>Estás en el hospital</Typography>
          <Typography sx={{ color: 'rgba(21,44,112,0.7)', fontSize: 13 }}>Entraste a las {hora(jornada.fechaHoraIngreso)}</Typography>
        </Box>
        <Button
          variant="outlined"
          onClick={() => marcar('salida')}
          disabled={ocupado}
          startIcon={ocupado ? <CircularProgress size={14} /> : <LogoutRoundedIcon />}
          sx={{ textTransform: 'none', borderRadius: '12px', fontWeight: 600, color: '#7F00FF', borderColor: 'rgba(127,0,255,0.4)', minHeight: 40 }}
        >
          Salida
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ mx: 2.5, mt: 1.5, p: 2, borderRadius: '18px', color: '#fff', background: 'linear-gradient(120deg, #6a00cc 0%, #8F00FF 55%, #b25cff 100%)', boxShadow: '0 8px 22px rgba(143,0,255,0.3)' }}>
      <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
        {jornada ? `Saliste a las ${hora(jornada.fechaHoraSalida)}` : 'Todavía no registraste tu entrada'}
      </Typography>
      <Typography sx={{ fontSize: 13, opacity: 0.9, mb: 1.5 }}>
        {jornada ? '¿Volviste? Marcá una nueva entrada.' : 'Marcala al llegar para que te puedan asignar bebés.'}
      </Typography>
      <Button
        fullWidth
        variant="contained"
        onClick={() => marcar('entrada')}
        disabled={ocupado}
        startIcon={ocupado ? <CircularProgress size={16} sx={{ color: '#7F00FF' }} /> : <LoginRoundedIcon />}
        sx={{ textTransform: 'none', borderRadius: '12px', fontWeight: 700, fontSize: 15, minHeight: 46, bgcolor: '#fff', color: '#7F00FF', '&:hover': { bgcolor: '#f3e8ff' } }}
      >
        Registrar entrada
      </Button>
    </Box>
  );
};

export default TarjetaEntrada;
