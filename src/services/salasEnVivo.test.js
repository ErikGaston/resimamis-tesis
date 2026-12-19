import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../redux/interceptor/interceptor', () => ({
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
}));

import AxiosInstance from '../redux/interceptor/interceptor';
import { cargarSalasEnVivo } from './salasEnVivo';

beforeEach(() => vi.clearAllMocks());

describe('cargarSalasEnVivo', () => {
  it('con todos los endpoints ok devuelve los cuatro datasets y fallo vacío', async () => {
    AxiosInstance.get.mockResolvedValue({ data: { data: [{}] } });
    const r = await cargarSalasEnVivo();
    expect(r.salas).toHaveLength(1);
    expect(r.bebes).toHaveLength(1);
    expect(r.presentes).toHaveLength(1);
    expect(r.asignaciones).toHaveLength(1);
    expect(r.fallo).toEqual([]);
  });

  it('si un endpoint falla, degrada: ese dataset queda vacío y fallo lo nombra, sin lanzar', async () => {
    AxiosInstance.get.mockImplementation((url) =>
      url === '/asignacion/listarAsignacionesHoy/'
        ? Promise.reject(new Error('429'))
        : Promise.resolve({ data: { data: [{}] } }),
    );
    const r = await cargarSalasEnVivo();
    expect(r.salas).toHaveLength(1);
    expect(r.asignaciones).toEqual([]);
    expect(r.fallo).toEqual(['las asignaciones de hoy']);
  });

  it('si fallan todos, los cuatro quedan vacíos y fallo nombra a los cuatro', async () => {
    AxiosInstance.get.mockRejectedValue(new Error('429'));
    const r = await cargarSalasEnVivo();
    expect(r.salas).toEqual([]);
    expect(r.bebes).toEqual([]);
    expect(r.presentes).toEqual([]);
    expect(r.asignaciones).toEqual([]);
    expect(r.fallo).toHaveLength(4);
  });
});
