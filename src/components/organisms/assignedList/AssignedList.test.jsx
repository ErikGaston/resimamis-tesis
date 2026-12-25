import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AssignedList from './AssignedList';

describe('AssignedList', () => {
    it('muestra el título del listado', () => {
        render(<AssignedList listAssignedVolunteer={[]} setChangeAssignedList={() => {}} submitStartHug={() => {}} />);
        expect(screen.getByText('Asignaciones del día')).toBeInTheDocument();
    });

    it('renderiza una tarjeta por asignación recibida', () => {
        const lista = [
            { idAsignacion: 1, nombreBebe: 'Bebé Uno', nombreVoluntaria: 'Ana' },
            { idAsignacion: 2, nombreBebe: 'Bebé Dos', nombreVoluntaria: 'Lucía' },
        ];
        render(<AssignedList listAssignedVolunteer={lista} setChangeAssignedList={() => {}} submitStartHug={() => {}} />);
        expect(screen.getByText('Bebé Uno')).toBeInTheDocument();
        expect(screen.getByText('Bebé Dos')).toBeInTheDocument();
    });

    it('el botón de volver avisa al padre', async () => {
        const user = userEvent.setup();
        const setChangeAssignedList = vi.fn();
        render(<AssignedList listAssignedVolunteer={[]} setChangeAssignedList={setChangeAssignedList} submitStartHug={() => {}} />);
        await user.click(screen.getByRole('button'));
        expect(setChangeAssignedList).toHaveBeenCalledWith(false);
    });

    it('en el detalle, la coordinadora ve por qué se eligió y la voluntaria no', async () => {
        const user = userEvent.setup();
        const motivo = '42 abrazos realizados, bebé con 2 días de internación';
        const lista = [{ idAsignacion: 1, nombreBebe: 'Bebé Uno', nombreVoluntaria: 'Ana', motivo }];
        const abrir = async (rol, idRol) => {
            localStorage.setItem('voluntaria', JSON.stringify({ id: 1, nombre: 'X', rol, idRol }));
            const { unmount } = render(<AssignedList listAssignedVolunteer={lista} setChangeAssignedList={() => {}} submitStartHug={() => {}} />);
            await user.click(screen.getByText('Bebé Uno'));
            return unmount;
        };

        const cerrar = await abrir('coordinadora', 3);
        expect(screen.getByText(motivo)).toBeInTheDocument();
        cerrar();
        await abrir('voluntaria', 2);
        expect(screen.getAllByText('Voluntaria').length).toBeGreaterThan(1);
        expect(screen.queryByText(motivo)).not.toBeInTheDocument();
        localStorage.clear();
    });
});
