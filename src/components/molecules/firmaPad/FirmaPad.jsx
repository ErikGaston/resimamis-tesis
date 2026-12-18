import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';

/**
 * Recuadro para firmar con el dedo, lápiz o mouse (pointer events). Se ajusta a la densidad de
 * pantalla para que el trazo no salga borroso. Por ref expone: limpiar(), estaVacia(), aPng().
 * `onCambio(hayTrazo)` avisa cuando se dibuja o se borra.
 */
const FirmaPad = forwardRef(({ onCambio, alto = 180, color = '#2B1A4A' }, ref) => {
  const canvasRef = useRef(null);
  const dibujando = useRef(false);
  const ultimo = useRef(null);
  const hayTrazo = useRef(false);

  const prepararLienzo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const escala = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(width * escala));
    canvas.height = Math.max(1, Math.round(height * escala));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    hayTrazo.current = false;
    onCambio?.(false);
  }, [color, onCambio]);

  useEffect(() => {
    prepararLienzo();
    // Si cambia el ancho (rotar el celular) se rearma el lienzo: la firma se borra para no deformarla.
    let ancho = canvasRef.current?.getBoundingClientRect().width;
    const alRedimensionar = () => {
      const nuevo = canvasRef.current?.getBoundingClientRect().width;
      if (nuevo && Math.abs(nuevo - ancho) > 1) {
        ancho = nuevo;
        prepararLienzo();
      }
    };
    window.addEventListener('resize', alRedimensionar);
    return () => window.removeEventListener('resize', alRedimensionar);
  }, [prepararLienzo]);

  const punto = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const empezar = (e) => {
    e.preventDefault();
    canvasRef.current.setPointerCapture?.(e.pointerId);
    dibujando.current = true;
    ultimo.current = punto(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.arc(ultimo.current.x, ultimo.current.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };

  const mover = (e) => {
    if (!dibujando.current) return;
    e.preventDefault();
    const p = punto(e);
    const ctx = canvasRef.current.getContext('2d');
    // Curva suave entre el punto anterior y el actual.
    const medio = { x: (ultimo.current.x + p.x) / 2, y: (ultimo.current.y + p.y) / 2 };
    ctx.beginPath();
    ctx.moveTo(ultimo.current.x, ultimo.current.y);
    ctx.quadraticCurveTo(ultimo.current.x, ultimo.current.y, medio.x, medio.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ultimo.current = p;
    if (!hayTrazo.current) {
      hayTrazo.current = true;
      onCambio?.(true);
    }
  };

  const terminar = () => {
    dibujando.current = false;
  };

  useImperativeHandle(ref, () => ({
    limpiar: prepararLienzo,
    estaVacia: () => !hayTrazo.current,
    aPng: () => canvasRef.current?.toDataURL('image/png') ?? '',
  }), [prepararLienzo]);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      aria-label="Recuadro para firmar"
      onPointerDown={empezar}
      onPointerMove={mover}
      onPointerUp={terminar}
      onPointerLeave={terminar}
      onPointerCancel={terminar}
      sx={{
        display: 'block',
        width: '100%',
        height: `${alto}px`,
        touchAction: 'none',
        cursor: 'crosshair',
        background: 'transparent',
      }}
    />
  );
});

FirmaPad.displayName = 'FirmaPad';

export default FirmaPad;
