import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { renderWithTheme } from '../../../test/renderWithProviders';
import FirmasConsentimiento, { fechaHoraAr, dispositivoCorto } from './FirmasConsentimiento';
import { getConsentimientoFirmas, getConsentimientoFirmaImagen } from '../../../redux/api';

vi.mock('../../../redux/api', () => ({
  getConsentimientoFirmas: vi.fn(),
  getConsentimientoFirmaImagen: vi.fn(),
}));

const firmas = [
  { idConsentimiento: 2, dni: 41500101, nombre: 'Valentina Ríos', rol: 'Voluntaria', version: '1', fechaFirma: '2026-12-18T22:05:00', ip: '1.2.3.4', dispositivo: 'Mozilla/5.0 (Linux; Android 14) Chrome/131.0 Mobile' },
  { idConsentimiento: 1, dni: 20000001, nombre: 'Ana Coordi', rol: 'Coordinadora', version: '1', fechaFirma: '2026-12-18T21:00:00', ip: null, dispositivo: null },
];

describe('FirmasConsentimiento', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.URL.createObjectURL = vi.fn(() => 'blob:firma');
    global.URL.revokeObjectURL = vi.fn();
  });

  it('lista quién firmó con día y hora en hora Argentina', async () => {
    getConsentimientoFirmas.mockResolvedValue({ data: { data: firmas } });
    renderWithTheme(<FirmasConsentimiento />);

    expect(await screen.findByText('Valentina Ríos')).toBeInTheDocument();
    expect(screen.getByText('Firmó el 18/12/2026, 19:05 hs')).toBeInTheDocument();
    expect(screen.getByText('Coordinadora')).toBeInTheDocument();
  });

  it('al tocar una firma muestra la imagen y los datos', async () => {
    getConsentimientoFirmas.mockResolvedValue({ data: { data: firmas } });
    getConsentimientoFirmaImagen.mockResolvedValue(new Blob(['png']));
    renderWithTheme(<FirmasConsentimiento />);

    fireEvent.click(await screen.findByText('Valentina Ríos'));

    expect(await screen.findByAltText('Firma')).toHaveAttribute('src', 'blob:firma');
    expect(getConsentimientoFirmaImagen).toHaveBeenCalledWith(2);
    expect(screen.getByText('Android · Chrome')).toBeInTheDocument();
  });

  it('filtra por nombre', async () => {
    getConsentimientoFirmas.mockResolvedValue({ data: { data: firmas } });
    renderWithTheme(<FirmasConsentimiento />);
    await screen.findByText('Valentina Ríos');

    fireEvent.change(screen.getByLabelText('Buscar por nombre o DNI'), { target: { value: 'ana' } });

    expect(screen.queryByText('Valentina Ríos')).not.toBeInTheDocument();
    expect(screen.getByText('Ana Coordi')).toBeInTheDocument();
  });

  it('sin firmas lo avisa', async () => {
    getConsentimientoFirmas.mockResolvedValue({ data: { data: [] } });
    renderWithTheme(<FirmasConsentimiento />);
    expect(await screen.findByText('Todavía nadie firmó el consentimiento.')).toBeInTheDocument();
  });

  it('helpers de fecha y dispositivo', () => {
    expect(fechaHoraAr(null)).toBe('—');
    expect(dispositivoCorto('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Safari/604.1')).toBe('iPhone · Safari');
  });
});
