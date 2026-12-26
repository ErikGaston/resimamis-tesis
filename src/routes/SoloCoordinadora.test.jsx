import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SoloCoordinadora } from './SoloCoordinadora';

const mostrar = () => render(<MemoryRouter><SoloCoordinadora><p>Madres</p></SoloCoordinadora></MemoryRouter>);

describe('SoloCoordinadora', () => {
  beforeEach(() => localStorage.clear());

  it('deja pasar a la coordinadora', () => {
    localStorage.setItem('voluntaria', JSON.stringify({ rol: 'Coordinadora' }));
    mostrar();
    expect(screen.getByText('Madres')).toBeTruthy();
  });

  it('a una voluntaria le muestra el aviso y no la pantalla', () => {
    localStorage.setItem('voluntaria', JSON.stringify({ rol: 'Voluntaria' }));
    mostrar();
    expect(screen.queryByText('Madres')).toBeNull();
    expect(screen.getByText(/solo para coordinadoras/i)).toBeTruthy();
  });
});
