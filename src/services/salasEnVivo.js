import AxiosInstance from '../redux/interceptor/interceptor';

const datos = (r) => {
  const d = r?.data?.data ?? r?.data;
  return Array.isArray(d) ? d : [];
};

/**
 * Todo lo que muestra el panel de salas, en paralelo:
 * salas, bebés, voluntarias presentes hoy y asignaciones de hoy.
 * Usa los mismos endpoints que el resto de la app.
 *
 * Con `allSettled` la pantalla degrada: si un endpoint falla (ej. listarAsignacionesHoy pide
 * rol coordinadora en el server), se muestra lo que sí cargó y se avisa qué parte falló, en
 * vez de dejar todo el panel en blanco.
 */
export const cargarSalasEnVivo = async () => {
  const [salas, bebes, presentes, asignaciones] = await Promise.allSettled([
    AxiosInstance.get('/sala').then(datos),
    AxiosInstance.get('/bebe/').then(datos),
    AxiosInstance.get('/voluntaria/libres/').then(datos),
    AxiosInstance.get('/asignacion/listarAsignacionesHoy/').then(datos),
  ]);
  const valor = (r) => (r.status === 'fulfilled' ? r.value : []);
  const fallo = [];
  if (salas.status === 'rejected') fallo.push('las salas');
  if (bebes.status === 'rejected') fallo.push('los bebés');
  if (presentes.status === 'rejected') fallo.push('las voluntarias presentes');
  if (asignaciones.status === 'rejected') fallo.push('las asignaciones de hoy');
  return {
    salas: valor(salas),
    bebes: valor(bebes),
    presentes: valor(presentes),
    asignaciones: valor(asignaciones),
    fallo,
  };
};

/** Asignación individual: el mismo endpoint que "Asignación rápida". */
export const asignarVoluntariaABebe = (idVoluntaria, idBebe) =>
  AxiosInstance.post('/asignacion/generarTarea', { idVoluntaria, idTarea: idBebe });

export const moverBebeDeSala = (idBebe, idSala) =>
  AxiosInstance.put(`/bebe/${idBebe}/sala`, { idSala });
