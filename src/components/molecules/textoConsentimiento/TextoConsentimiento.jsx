import { Box } from '@mui/material';

/** Títulos del texto ("1. CARÁCTER VOLUNTARIO", encabezado en mayúsculas) van en negrita. */
const esTitulo = (linea) => {
  const t = linea.trim();
  return t.length > 3 && t === t.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(t);
};

/** Texto del consentimiento con sus títulos resaltados: igual al firmar y al consultarlo. */
const TextoConsentimiento = ({ texto }) => (texto ?? '').split('\n').map((linea, i) => (
  linea.trim() === ''
    ? <Box key={i} sx={{ height: 10 }} />
    : <Box key={i} component="p" sx={{ m: 0, fontWeight: esTitulo(linea) ? 700 : 400, color: esTitulo(linea) ? '#6b2d8e' : 'inherit', mt: esTitulo(linea) ? 0.5 : 0 }}>{linea}</Box>
));

export default TextoConsentimiento;
