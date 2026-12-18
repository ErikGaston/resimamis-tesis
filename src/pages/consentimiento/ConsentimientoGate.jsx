import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Checkbox, CircularProgress, FormControlLabel, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import DrawOutlinedIcon from '@mui/icons-material/DrawOutlined';
import logoMamis from '../../assets/login/mamis-login.svg';
import FirmaPad from '../../components/molecules/firmaPad/FirmaPad';
import { getConsentimientoEstado, postConsentimientoFirmar } from '../../redux/api';

/** Marca de "ya firmó" por sesión (token), así no se consulta en cada cambio de pantalla. */
const CLAVE_FIRMADO = 'consentimientoFirmado';

const yaFirmadoEnSesion = () => {
  try {
    const token = localStorage.getItem('token');
    return !!token && sessionStorage.getItem(CLAVE_FIRMADO) === token;
  } catch {
    return false;
  }
};

const marcarFirmadoEnSesion = () => {
  try {
    const token = localStorage.getItem('token');
    if (token) sessionStorage.setItem(CLAVE_FIRMADO, token);
  } catch { /* sin storage */ }
};

const mensajeDeError = (e, porDefecto) =>
  e?.data?.message || e?.data?.errors?.[0] || porDefecto;

/** Títulos del texto ("1. CARÁCTER VOLUNTARIO", encabezado en mayúsculas) van en negrita. */
const esTitulo = (linea) => {
  const t = linea.trim();
  return t.length > 3 && t === t.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(t);
};

/**
 * En el primer ingreso (y cada vez que cambia el texto) pide leer y firmar el consentimiento
 * antes de usar el sistema. Si el servidor no responde, no bloquea: deja pasar y vuelve a
 * consultar en el próximo ingreso (el back igual impide abrazar sin firma).
 */
export const ConsentimientoGate = ({ children }) => {
  const [estado, setEstado] = useState(() => (yaFirmadoEnSesion() ? 'ok' : 'cargando'));
  const [datos, setDatos] = useState(null);

  useEffect(() => {
    if (estado !== 'cargando') return undefined;
    let vigente = true;
    getConsentimientoEstado()
      .then((r) => {
        if (!vigente) return;
        const d = r?.data?.data;
        if (!d || d.firmado) {
          if (d?.firmado) marcarFirmadoEnSesion();
          setEstado('ok');
        } else {
          setDatos(d);
          setEstado('pendiente');
        }
      })
      .catch(() => vigente && setEstado('ok'));
    return () => { vigente = false; };
  }, [estado]);

  if (estado === 'ok') return children;
  if (estado === 'cargando') {
    return (
      <Box sx={{ flex: 1, minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress sx={{ color: '#8F00FF' }} />
      </Box>
    );
  }
  return (
    <PantallaConsentimiento
      datos={datos}
      alFirmar={() => { marcarFirmadoEnSesion(); setEstado('ok'); }}
    />
  );
};

const PantallaConsentimiento = ({ datos, alFirmar }) => {
  const navigate = useNavigate();
  const firmaRef = useRef(null);
  const textoRef = useRef(null);
  const [leyoTodo, setLeyoTodo] = useState(false);
  const [acepto, setAcepto] = useState(false);
  const [hayFirma, setHayFirma] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [listo, setListo] = useState(false);

  const nombre = (() => {
    try { return JSON.parse(localStorage.getItem('voluntaria') || 'null')?.nombre || ''; } catch { return ''; }
  })();

  const revisarLectura = useCallback(() => {
    const el = textoRef.current;
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 24) setLeyoTodo(true);
  }, []);

  // Si el texto entra completo sin scroll, ya cuenta como leído.
  useEffect(() => { revisarLectura(); }, [revisarLectura]);

  const alCambiarFirma = useCallback((hay) => setHayFirma(hay), []);

  const firmar = async () => {
    if (!acepto || !hayFirma || enviando) return;
    setEnviando(true);
    setError('');
    try {
      await postConsentimientoFirmar({ version: datos.version, acepto: true, firmaPng: firmaRef.current.aPng() });
      setListo(true);
      setTimeout(alFirmar, 1100);
    } catch (e) {
      setError(mensajeDeError(e, 'No se pudo guardar la firma. Probá de nuevo.'));
      setEnviando(false);
    }
  };

  const salir = () => {
    localStorage.clear();
    navigate('/login');
  };

  const puedeFirmar = acepto && hayFirma && !enviando;

  return (
    <Box sx={{
      flex: 1,
      minHeight: '100dvh',
      background: 'linear-gradient(135deg, #A54DFF 0%, #F187FF 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: { xs: 'stretch', sm: 'center' },
      p: { xs: 0, sm: 3 },
      boxSizing: 'border-box',
    }}>
      <Box sx={{
        width: '100%',
        maxWidth: 760,
        background: '#fff',
        borderRadius: { xs: 0, sm: '22px' },
        boxShadow: '0 24px 60px rgba(76, 0, 130, .28)',
        p: { xs: 2.5, sm: 4 },
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}>
        {listo ? (
          <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, textAlign: 'center' }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 76, color: '#1F9D6B' }} />
            <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#2B1A4A' }}>¡Gracias{nombre ? `, ${nombre}` : ''}!</Typography>
            <Typography sx={{ color: '#5d5d68' }}>Tu consentimiento quedó firmado. Ya podés usar el sistema.</Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box component="img" src={logoMamis} alt="" sx={{ width: 56, height: 56, borderRadius: '14px', background: 'linear-gradient(135deg, #A54DFF, #F187FF)', p: 1, boxSizing: 'border-box' }} />
              <Box>
                <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: '.08em', color: '#8F00FF', textTransform: 'uppercase' }}>
                  Antes de empezar
                </Typography>
                <Typography component="h1" sx={{ fontSize: { xs: 19, sm: 22 }, fontWeight: 800, color: '#2B1A4A', lineHeight: 1.2 }}>
                  {datos.titulo}
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ color: '#5d5d68', fontSize: 15 }}>
              {nombre ? `${nombre}, l` : 'L'}eé el documento completo y firmalo para poder usar el sistema. Sin el consentimiento firmado no se pueden realizar abrazos.
            </Typography>

            <Box
              ref={textoRef}
              onScroll={revisarLectura}
              tabIndex={0}
              aria-label="Texto del consentimiento"
              sx={{
                maxHeight: { xs: '42dvh', sm: 300 },
                overflowY: 'auto',
                border: '1px solid #E6DDF2',
                background: '#FBF8FE',
                borderRadius: '14px',
                p: { xs: 2, sm: 2.5 },
                fontSize: 14.5,
                lineHeight: 1.65,
                color: '#2B1A4A',
                outline: 'none',
                '&:focus-visible': { boxShadow: '0 0 0 3px rgba(143,0,255,.25)' },
              }}
            >
              {datos.texto.split('\n').map((linea, i) => (
                linea.trim() === ''
                  ? <Box key={i} sx={{ height: 10 }} />
                  : <Box key={i} component="p" sx={{ m: 0, fontWeight: esTitulo(linea) ? 700 : 400, color: esTitulo(linea) ? '#6b2d8e' : 'inherit', mt: esTitulo(linea) ? 0.5 : 0 }}>{linea}</Box>
              ))}
            </Box>
            {!leyoTodo && (
              <Typography sx={{ fontSize: 12.5, color: '#8F00FF', mt: -1 }}>
                Deslizá hasta el final del texto para poder aceptarlo.
              </Typography>
            )}

            <FormControlLabel
              disabled={!leyoTodo}
              control={<Checkbox checked={acepto} onChange={(e) => setAcepto(e.target.checked)} sx={{ color: '#8F00FF', '&.Mui-checked': { color: '#8F00FF' } }} />}
              label={<Typography sx={{ fontSize: 15, color: '#2B1A4A' }}>Leí y acepto el consentimiento informado y el compromiso de confidencialidad.</Typography>}
            />

            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#2B1A4A', display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <DrawOutlinedIcon sx={{ fontSize: 19, color: '#8F00FF' }} /> Tu firma
                </Typography>
                <Button size="small" onClick={() => firmaRef.current?.limpiar()} disabled={!hayFirma || enviando} sx={{ textTransform: 'none', color: '#8F00FF' }}>
                  Borrar
                </Button>
              </Box>
              <Box sx={{
                position: 'relative',
                border: '2px dashed',
                borderColor: hayFirma ? '#8F00FF' : '#D5C4EA',
                borderRadius: '14px',
                background: '#fff',
                overflow: 'hidden',
                transition: 'border-color .2s',
              }}>
                {!hayFirma && (
                  <Typography sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#B9A6D3', fontSize: 15, pointerEvents: 'none' }}>
                    Firmá acá con el dedo o el mouse
                  </Typography>
                )}
                <Box sx={{ position: 'absolute', left: 24, right: 24, bottom: 38, borderBottom: '1px solid #E6DDF2', pointerEvents: 'none' }} />
                <FirmaPad ref={firmaRef} onCambio={alCambiarFirma} alto={170} />
              </Box>
            </Box>

            {error && (
              <Box role="alert" sx={{ px: 2, py: 1.25, borderRadius: '10px', background: '#FDECEC', color: '#B3261E', fontSize: 14, display: 'flex', alignItems: 'center', gap: 1 }}>
                <ErrorOutlineIcon sx={{ fontSize: 20 }} /> {error}
              </Box>
            )}

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column-reverse', sm: 'row' }, gap: 1.5, justifyContent: 'space-between', alignItems: { sm: 'center' }, mt: 0.5 }}>
              <Button onClick={salir} disabled={enviando} sx={{ textTransform: 'none', color: '#5d5d68' }}>
                Cerrar sesión
              </Button>
              <Button
                variant="contained"
                onClick={firmar}
                disabled={!puedeFirmar}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  fontSize: 16,
                  px: 4,
                  height: 48,
                  borderRadius: '12px',
                  background: 'linear-gradient(90deg, #8F00FF, #C34DFF)',
                  boxShadow: '0 8px 20px rgba(143,0,255,.3)',
                  '&.Mui-disabled': { background: '#E6DDF2', color: '#fff', boxShadow: 'none' },
                }}
              >
                {enviando ? <CircularProgress size={22} sx={{ color: '#fff' }} /> : 'Firmar y continuar'}
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default ConsentimientoGate;
