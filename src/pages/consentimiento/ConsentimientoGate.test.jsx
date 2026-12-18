import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';
import { ConsentimientoGate } from './ConsentimientoGate';
import { getConsentimientoEstado } from '../../redux/api';

vi.mock('../../redux/api', () => ({
  getConsentimientoEstado: vi.fn(),
  postConsentimientoFirmar: vi.fn(),
}));

// jsdom no tiene canvas: el recuadro de firma no hace falta para estos casos.
vi.mock('../../components/molecules/firmaPad/FirmaPad', () => ({ default: () => null }));

const pendiente = {
  data: { data: { firmado: false, version: '1', titulo: 'Consentimiento informado', texto: '1. CONFIDENCIALIDAD\nNo divulgar datos.' } },
};

describe('ConsentimientoGate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    localStorage.setItem('token', 'tok-1');
    localStorage.setItem('voluntaria', JSON.stringify({ nombre: 'Lucía' }));
  });

  it('si no firmó, muestra el consentimiento en lugar del sistema', async () => {
    getConsentimientoEstado.mockResolvedValue(pendiente);

    renderWithProviders(<ConsentimientoGate><p>Inicio</p></ConsentimientoGate>);

    expect(await screen.findByText('Consentimiento informado')).toBeInTheDocument();
    expect(screen.getByText('1. CONFIDENCIALIDAD')).toBeInTheDocument();
    expect(screen.queryByText('Inicio')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Firmar y continuar' })).toBeDisabled();
  });

  it('si ya firmó, entra directo y no vuelve a preguntar en la sesión', async () => {
    getConsentimientoEstado.mockResolvedValue({ data: { data: { firmado: true, version: '1' } } });

    const { unmount } = renderWithProviders(<ConsentimientoGate><p>Inicio</p></ConsentimientoGate>);
    expect(await screen.findByText('Inicio')).toBeInTheDocument();
    unmount();

    renderWithProviders(<ConsentimientoGate><p>Inicio</p></ConsentimientoGate>);
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(getConsentimientoEstado).toHaveBeenCalledTimes(1);
  });

  it('si el servidor no responde, no deja a la usuaria trabada', async () => {
    getConsentimientoEstado.mockRejectedValue(new Error('sin red'));

    renderWithProviders(<ConsentimientoGate><p>Inicio</p></ConsentimientoGate>);

    await waitFor(() => expect(screen.getByText('Inicio')).toBeInTheDocument());
  });
});
