import React, { useEffect, useState } from 'react';
import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Paper, TextField, Typography } from '@mui/material';
import DrawIcon from '@mui/icons-material/Draw';
import TextoConsentimiento from '../../molecules/textoConsentimiento/TextoConsentimiento';
import { getConsentimientoEstado, getConsentimientoFirmaImagen, getConsentimientoFirmas } from '../../../redux/api';
import { coincideBusqueda } from '../../../utils/textSearch';

const NAVY = '#152C70';
const VIOLET = '#7A659B';
const SECUNDARIO = 'rgba(21,44,112,0.75)';

// El back guarda la fecha en UTC sin zona: se le agrega la Z y se muestra en hora Argentina.
export const fechaHoraAr = (texto) => {
    if (!texto) return '—';
    const conZona = /[zZ]|[+-]\d\d:\d\d$/.test(texto) ? texto : `${texto}Z`;
    const d = new Date(conZona);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires',
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
    }) + ' hs';
};

/** "Android · Chrome" a partir del user agent. */
export const dispositivoCorto = (ua) => {
    if (!ua) return null;
    const so = /Android/i.test(ua) ? 'Android'
        : /iPhone|iPad|iOS/i.test(ua) ? 'iPhone'
            : /Windows/i.test(ua) ? 'Windows'
                : /Mac OS/i.test(ua) ? 'Mac'
                    : /Linux/i.test(ua) ? 'Linux' : null;
    const nav = /Edg\//.test(ua) ? 'Edge'
        : /OPR\//.test(ua) ? 'Opera'
            : /Firefox\//.test(ua) ? 'Firefox'
                : /Chrome\//.test(ua) ? 'Chrome'
                    : /Safari\//.test(ua) ? 'Safari' : null;
    return [so, nav].filter(Boolean).join(' · ') || 'Otro';
};

const FirmasConsentimiento = () => {
    const [firmas, setFirmas] = useState(null);
    const [error, setError] = useState(null);
    const [busqueda, setBusqueda] = useState('');
    const [abierta, setAbierta] = useState(null);
    const [imagen, setImagen] = useState(null);
    const [errorImagen, setErrorImagen] = useState(null);
    const [verTexto, setVerTexto] = useState(false);
    const [vigente, setVigente] = useState(null);
    const [errorTexto, setErrorTexto] = useState(null);

    useEffect(() => {
        let vivo = true;
        getConsentimientoFirmas()
            .then((r) => { if (vivo) setFirmas(r?.data?.data ?? []); })
            .catch((e) => { if (vivo) setError(e?.data?.message ?? 'No se pudieron cargar las firmas.'); });
        return () => { vivo = false; };
    }, []);

    useEffect(() => {
        if (!abierta) return undefined;
        let url = null;
        let vivo = true;
        setImagen(null);
        setErrorImagen(null);
        getConsentimientoFirmaImagen(abierta.idConsentimiento)
            .then((blob) => {
                if (!vivo) return;
                url = URL.createObjectURL(blob);
                setImagen(url);
            })
            .catch(() => { if (vivo) setErrorImagen('No se pudo cargar la imagen de la firma.'); });
        return () => {
            vivo = false;
            if (url) URL.revokeObjectURL(url);
        };
    }, [abierta]);

    const abrirTexto = () => {
        setVerTexto(true);
        if (vigente) return;
        setErrorTexto(null);
        getConsentimientoEstado()
            .then((r) => {
                const d = r?.data?.data;
                if (d?.texto) setVigente(d);
                else setErrorTexto('No se pudo cargar el texto.');
            })
            .catch((e) => setErrorTexto(e?.data?.message ?? 'No se pudo cargar el texto.'));
    };

    // El sistema solo guarda el texto vigente: una firma de otra versión no se muestra con el texto equivocado.
    const mismaVersion = !!vigente && String(vigente.version) === String(abierta?.version);

    const visibles = (firmas ?? []).filter((f) => coincideBusqueda(busqueda, [f.nombre], f.dni));

    return (
        <Box>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 0.5, color: NAVY }}>
                Firmas de consentimiento
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: SECUNDARIO }}>
                Quién aceptó el consentimiento informado, el día y la hora en que lo firmó. Tocá una firma para verla.
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {firmas && firmas.length > 0 && (
                <TextField
                    size="small"
                    fullWidth
                    label="Buscar por nombre o DNI"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    sx={{ mb: 1.5 }}
                />
            )}

            {!firmas && !error && (
                <Typography sx={{ fontSize: '0.85rem', color: SECUNDARIO }}>Cargando…</Typography>
            )}

            {firmas && firmas.length === 0 && (
                <Typography sx={{ fontSize: '0.9rem', color: SECUNDARIO }}>Todavía nadie firmó el consentimiento.</Typography>
            )}

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {visibles.map((f) => (
                    <Paper
                        key={f.idConsentimiento}
                        elevation={0}
                        onClick={() => setAbierta(f)}
                        sx={{
                            p: 1.5, borderRadius: '12px', cursor: 'pointer',
                            border: '1px solid rgba(122,101,155,0.25)', bgcolor: '#faf8fc',
                            display: 'flex', alignItems: 'center', gap: 1.25,
                            '&:active': { opacity: 0.85 },
                        }}
                    >
                        <DrawIcon sx={{ color: VIOLET }} />
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '0.92rem' }} noWrap>
                                {f.nombre || `DNI ${f.dni}`}
                            </Typography>
                            <Typography sx={{ fontSize: '0.82rem', color: SECUNDARIO }}>
                                Firmó el {fechaHoraAr(f.fechaFirma)}
                            </Typography>
                        </Box>
                        <Chip size="small" label={f.rol} sx={{ bgcolor: 'rgba(143,0,255,0.08)', color: '#5F1FA8', fontWeight: 600 }} />
                    </Paper>
                ))}
            </Box>

            <Dialog open={!!abierta} onClose={() => setAbierta(null)} fullWidth maxWidth="xs">
                <DialogTitle sx={{ color: NAVY, fontWeight: 700 }}>{abierta?.nombre || `DNI ${abierta?.dni}`}</DialogTitle>
                <DialogContent>
                    <Box sx={{
                        border: '1px dashed rgba(122,101,155,0.5)', borderRadius: '12px', bgcolor: '#fff',
                        minHeight: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, p: 1,
                    }}>
                        {imagen && <Box component="img" src={imagen} alt="Firma" sx={{ maxWidth: '100%', maxHeight: 200 }} />}
                        {!imagen && !errorImagen && <Typography sx={{ color: SECUNDARIO, fontSize: '0.85rem' }}>Cargando firma…</Typography>}
                        {errorImagen && <Typography sx={{ color: 'error.main', fontSize: '0.85rem' }}>{errorImagen}</Typography>}
                    </Box>
                    <Dato titulo="DNI" valor={abierta?.dni} />
                    <Dato titulo="Rol" valor={abierta?.rol} />
                    <Dato titulo="Aceptó y firmó" valor={fechaHoraAr(abierta?.fechaFirma)} />
                    <Dato titulo="Versión del texto" valor={(
                        <>
                            {abierta?.version ?? '—'}
                            <Button size="small" onClick={abrirTexto} sx={{ textTransform: 'none', ml: 1, p: 0, minWidth: 0, fontWeight: 700 }}>
                                Ver texto
                            </Button>
                        </>
                    )} />
                    <Dato titulo="Dispositivo" valor={dispositivoCorto(abierta?.dispositivo)} />
                    <Dato titulo="IP" valor={abierta?.ip} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAbierta(null)}>Cerrar</Button>
                </DialogActions>
            </Dialog>

            <Dialog open={verTexto} onClose={() => setVerTexto(false)} fullWidth maxWidth="sm" scroll="paper">
                <DialogTitle sx={{ color: NAVY, fontWeight: 700 }}>
                    {mismaVersion ? vigente.titulo : 'Texto del consentimiento'}
                    <Typography sx={{ fontSize: '0.82rem', color: SECUNDARIO }}>Versión {abierta?.version}</Typography>
                </DialogTitle>
                <DialogContent dividers sx={{ fontSize: 14.5, lineHeight: 1.65, color: '#2B1A4A' }}>
                    {mismaVersion && <TextoConsentimiento texto={vigente.texto} />}
                    {vigente && !mismaVersion && (
                        <Alert severity="info">
                            Esta firma es de la versión {abierta?.version} y el texto vigente es la versión {vigente.version}. El texto anterior no se puede ver desde acá.
                        </Alert>
                    )}
                    {!vigente && !errorTexto && <Typography sx={{ color: SECUNDARIO, fontSize: '0.85rem' }}>Cargando texto…</Typography>}
                    {errorTexto && <Alert severity="error">{errorTexto}</Alert>}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setVerTexto(false)}>Volver</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

const Dato = ({ titulo, valor }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.5, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <Typography sx={{ fontSize: '0.85rem', color: SECUNDARIO }}>{titulo}</Typography>
        <Typography sx={{ fontSize: '0.85rem', color: NAVY, fontWeight: 600, textAlign: 'right' }}>{valor ?? '—'}</Typography>
    </Box>
);

export default FirmasConsentimiento;
