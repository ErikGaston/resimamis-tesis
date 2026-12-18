import AxiosInstance from "../interceptor/interceptor";
import { capitalizarNombre } from "../../utils/capitalizacion";

//#region - GENERICS
const getLocalitiesURL = '/genericos/localidades';

export const getLocalities = async () => {
  return AxiosInstance
    .get(`${getLocalitiesURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

const getEstadosCivilesURL = '/genericos/estadosCiviles';

export const getEstadosCiviles = async () => {
  return AxiosInstance
    .get(`${getEstadosCivilesURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};
//#endregion

//#region - USER
const postLoginURL = 'usuario/login/';

/** Alineado a OpenAPI `RequestLogin`: `dni` (int), `contrasena` (string). Acepta también `Dni`/`Contrasena` del formulario. */
export const postLogin = async (param) => {
  const dniRaw = param?.dni ?? param?.Dni;
  const digits = dniRaw != null ? String(dniRaw).replace(/\D/g, '') : '';
  const dni = digits ? Number(digits) : 0;
  const contrasena = param?.contrasena ?? param?.Contrasena ?? '';
  const body = { dni, contrasena };
  return AxiosInstance
    .post(`${postLoginURL}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};
//#endregion

//#region - VOLUNTEER
const postVolunteerURL = '/voluntaria/';
const postAssistanceURL = '/asistencia/entrada/';
const postAssistanceSalidaURL = '/asistencia/salida/';
const getAssistanceURL = '/asistencia/id/';
const getAssistanceHoyURL = '/asistencia/hoy';
const getAssistanceHistoricasURL = '/asistencia/historicas/';
const getVolunteersFreeURL = '/voluntaria/libres/';
const getVolunteersStatesURL = '/voluntaria/estados/';
const getVolunteersURL = '/voluntaria/';

export const postVolunteer = async (param) => {
  return AxiosInstance
    .post(`${postVolunteerURL}`, param)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const postAssistance = async (param) => {
  return AxiosInstance
    .post(`${postAssistanceURL}${param}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const postAssistanceSalida = async (idVoluntaria) => {
  return AxiosInstance
    .post(`${postAssistanceSalidaURL}${idVoluntaria}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getAssistanceToday = async () => {
  return AxiosInstance
    .get(`${getAssistanceHoyURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getAssistanceHistoricas = async (idVoluntaria) => {
  return AxiosInstance
    .get(`${getAssistanceHistoricasURL}${idVoluntaria}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getVolunteersFree = async () => {
  return AxiosInstance
    .get(`${getVolunteersFreeURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getAssistance = async (param) => {
  return AxiosInstance
    .get(`${getAssistanceURL}${param}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getVolunteersStates = async () => {
  return AxiosInstance
    .get(`${getVolunteersStatesURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getVolunteerById = async (id) => {
  return AxiosInstance
    .get(`${postVolunteerURL}id/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const putVolunteer = async (param) => {
  return AxiosInstance
    .put(`${postVolunteerURL}id/${param.idVoluntaria}/`, param)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getVolunteers = async () => {
  return AxiosInstance
    .get(`${getVolunteersURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

//#endregion

//#region - MOTHER
const postMotherURL = '/madre/';
const putMotherURL = '/madre/';
const getMotherURL = '/madre/';
const getMotherIdURL = '/madre/id/';
const getStatisticsLocalitiesURL = '/madre/estadisticaLocalidades';
const getStatisticsAgeMotherURL = '/madre/estadisticaEdadesMadre';

export const postMother = async (param) => {
  return AxiosInstance
    .post(`${postMotherURL}`, param)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getMother = async () => {
  return AxiosInstance
    .get(`${getMotherURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getMotherId = async (param) => {
  return AxiosInstance
    .get(`${getMotherIdURL}${param}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};


export const getStatisticsLocalities = async () => {
  return AxiosInstance
    .get(`${getStatisticsLocalitiesURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getStatisticsAgeMother = async () => {
  return AxiosInstance
    .get(`${getStatisticsAgeMotherURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const putMother = async (param) => {
  return AxiosInstance
    .put(`${putMotherURL}id/${param.idMadre}/`, param)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};
//#endregion

//#region - BABY
const babyURL = '/bebe/';
/** Listado de bebés disponibles para abrazar (backend: GET .../bebe/abrazar, no /bebes/abrazar). */
const getBabysFreeURL = '/bebe/abrazar';

export const postBaby = async (param) => {
  return AxiosInstance
    .post(`${babyURL}`, param)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/** OpenAPI: PUT `/api/Bebe` con body `BEBE` (mismo esquema que POST). */
export const putBaby = async (param) => {
  return AxiosInstance
    .put(`${babyURL}`, param)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getBabysFree = async (params) => {
  return AxiosInstance.get(getBabysFreeURL, params ? { params } : undefined)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getBabys = async () => {
  return AxiosInstance
    .get(`${babyURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getBabySalas = async () => {
  return AxiosInstance
    .get(`${babyURL}listarSalas`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};
//#endregion

//#region - ASSIGNMENT
const postAssignmentGenerateURL = '/asignacion/generar/';
const postAssignmentGenerateTareasURL = '/asignacion/generarTareas/';
const postDetailAssignmentURL = '/asignacion/registrarDetalleAsignacion/';
const postStartHugURL = '/asignacion/iniciarAbrazo/';
const postEndHugURL = '/asignacion/finalizarAbrazo/';
const getAssignmentTodayURL = '/asignacion/listarAsignacionesHoy/';
const getAssignmentTodayByIdURL = '/asignacion/listarAsignacionesHoyVoluntaria/';
const getStatisticsAssignmentMonthURL = '/asignacion/listarCantidadAsignacionesPorDia/';
const getConsultarAsignacionURL = '/asignacion/consultar/';
const postGenerarTareaURL = '/asignacion/generarTarea';

/**
 * POST vacío a `/asignacion/generar/` (legacy OpenAPI).
 * El flujo de **Tareas → Asignación** usa `postAssignmentGenerateTareas` vía la acción Redux `POST_ASSIGNMENT_GENERATE`.
 * Mantener solo si el backend sigue exponiendo este endpoint y hay un caso de uso explícito.
 */
export const postAssignmentGenerateLegacy = async () => {
  return AxiosInstance
    .post(`${postAssignmentGenerateURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/**
 * Body `RequestAsignacionTareas`: `idVoluntarias` (int[]), `idTareas` (int[]).
 * El backend hace `.Contains()` sobre `idTareas` sin null-check — nunca enviar null,
 * usar array vacío si no hay tareas seleccionadas (el backend responderá "No se encontraron tareas válidas").
 */
export const postAssignmentGenerateTareas = async (body) => {
  const payload = {
    idVoluntarias: Array.isArray(body?.idVoluntarias) ? body.idVoluntarias.map((n) => Number(n)) : [],
    idTareas: Array.isArray(body?.idTareas) ? body.idTareas.map((n) => Number(n)) : [],
  };
  return AxiosInstance
    .post(`${postAssignmentGenerateTareasURL}`, payload)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/** OpenAPI `RequestAsignacionTarea`: una voluntaria y una tarea. */
export const postAssignmentGenerateTarea = async (body) => {
  const payload = {
    idVoluntaria: body?.idVoluntaria != null ? Number(body.idVoluntaria) : null,
    idTarea: body?.idTarea != null ? Number(body.idTarea) : null,
  };
  return AxiosInstance
    .post(`${postGenerarTareaURL}`, payload)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getAssignmentById = async (idAsignacion) => {
  return AxiosInstance
    .get(`${getConsultarAsignacionURL}${idAsignacion}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/** Body: arreglo de RequestDetalleAsignacion (OpenAPI). Acepta un solo objeto o un array. */
export const postDetailAssignment = async (param) => {
  const toItem = (p) => ({
    idAsignacion: p.idAsignacion != null ? Number(p.idAsignacion) : null,
    idInsumo: p.idInsumo != null ? Number(p.idInsumo) : null,
    cantidadInsumo: p.cantidadInsumo != null ? Number(p.cantidadInsumo) : null,
  });
  const body = Array.isArray(param) ? param.map(toItem) : [toItem(param)];
  return AxiosInstance
    .post(`${postDetailAssignmentURL}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const postStartHug = async (param) => {
  return AxiosInstance
    .post(`${postStartHugURL}${param}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/** Body: ResquestFinalizarAbrazo — idAsignacion, comentario (nullable). */
export const postEndHug = async (param) => {
  const idAsignacion = param.idAsignacion ?? param.id;
  const body = {
    idAsignacion: idAsignacion != null ? Number(idAsignacion) : null,
    comentario: param.comentario != null && param.comentario !== '' ? String(param.comentario) : null,
  };
  return AxiosInstance
    .post(`${postEndHugURL}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};


export const getAssignmentToday = async () => {
  return AxiosInstance
    .get(`${getAssignmentTodayURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getAssignmentTodayById = async (param) => {
  return AxiosInstance
    .get(`${getAssignmentTodayByIdURL}${param}`,)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getStatisticsAssignmentMonth = async () => {
  return AxiosInstance
    .get(`${getStatisticsAssignmentMonthURL}`,)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};
//#endregion

//#region - SUPPLY
const getSuppliesURL = '/insumo';
const getStatisticsSuppliesURL = '/insumo/estadisticaInsumoCantidad';
const postInsumoConsultaMovimientosURL = '/insumo/consultaMovimientos';
const getInsumoProveedoresURL = '/insumo/proveedores';
const postInsumoRegistrarMovimientoURL = '/insumo/registrarMovimiento';

export const getSupplies = async () => {
  return AxiosInstance
    .get(`${getSuppliesURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getStatisticsSupplies = async () => {
  return AxiosInstance
    .get(`${getStatisticsSuppliesURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/** Body OpenAPI `RequestMovimiento`: `fechaDesde`, `fechaHasta` (opcionales, date-time). */
export const postSupplyConsultMovements = async (body = {}) => {
  return AxiosInstance
    .post(`${postInsumoConsultaMovimientosURL}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getSupplyProviders = async () => {
  return AxiosInstance
    .get(`${getInsumoProveedoresURL}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/** Body OpenAPI `MOVIMIENTOSTOCK`. */
export const postSupplyRegisterMovement = async (body) => {
  return AxiosInstance
    .post(`${postInsumoRegistrarMovimientoURL}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

/**
 * Alta de insumo en catálogo (mismo recurso que GET `/insumo`).
 * Contrato alineado a schema `INSUMO`: sin `idInsumo` en alta.
 * Si el despliegue devuelve 405, falta exponer POST en el backend.
 */
export const postSupplyCreate = async (body) => {
  return AxiosInstance
    .post(`${getSuppliesURL}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      throw error;
    });
};

export const getSupplyById = async (idInsumo) => {
  return AxiosInstance
    .get(`${getSuppliesURL}/id/${idInsumo}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const putSupplyById = async (idInsumo, body) => {
  return AxiosInstance
    .put(`${getSuppliesURL}/id/${idInsumo}/`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** OpenAPI: POST `/api/Insumo/delete` query `idInsumo`. */
export const postSupplyDelete = async (idInsumo) => {
  return AxiosInstance
    .post(`${getSuppliesURL}/delete`, null, { params: { idInsumo } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - ASSIGNMENT EXTRA
const asignacionBase = '/asignacion';

/** OpenAPI: PUT `/api/Asignacion/id/{idAsignacion}` body `ASIGNACION`. */
export const putAssignmentById = async (idAsignacion, body) => {
  return AxiosInstance
    .put(`${asignacionBase}/id/${idAsignacion}/`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const deleteAssignmentById = async (idAsignacion) => {
  return AxiosInstance
    .delete(`${asignacionBase}/id/${idAsignacion}/`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const postResetAbrazosColgados = async () => {
  return AxiosInstance
    .post(`${asignacionBase}/resetearAbrazosColgados`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - ASISTENCIA EXTRA
/**
 * Reporte de asistencia por período.
 * `fechaInicio` y `fechaFin` son **requeridos** por el backend (`DateTime` no-nullable).
 * Pasar siempre ambos: `{ fechaInicio: '2026-01-01', fechaFin: '2026-01-31' }`.
 */
export const getAssistanceReporte = async (params = {}) => {
  return AxiosInstance
    .get('/asistencia/reporte', { params })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const postAssistanceDelete = async (idAsistencia) => {
  return AxiosInstance
    .post('/asistencia/delete', null, { params: { idAsistencia } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getAsistenciasAll = async () => {
  return AxiosInstance.get('/asistencia').then((r) => r).catch((e) => { throw e; });
};
//#endregion

//#region - BEBE EXTRA
export const getBabyByDni = async (dni) => {
  const n = dni != null ? String(dni).replace(/\D/g, '') : '';
  return AxiosInstance
    .get(`${babyURL}id/${n}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** OpenAPI alternativo a `abrazar`; mismo propósito según backend. */
export const getBabysDisponiblesAbrazo = async () => {
  return AxiosInstance
    .get(`${babyURL}disponibles-abrazo`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const postBabyDelete = async (idBebe) => {
  return AxiosInstance
    .post(`${babyURL}delete`, null, { params: { idBebe } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** Evolución de peso ingreso NEO vs egreso. `params` opcional: { fechaDesde, fechaHasta }. */
export const getBabyWeightEvolution = async (params) => {
  return AxiosInstance
    .get('/dashboard/bebes/evolucion-peso', params ? { params } : undefined)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/**
 * Permanencia en NEO de los bebés activos: días transcurridos desde FechaIngresoNEO.
 * No acepta parámetros: el filtro por período se resuelve en el cliente sobre
 * `fechaIngresoNeo`, porque el endpoint devuelve siempre la foto del día de hoy.
 */
export const getBabyPermanencia = async () => {
  return AxiosInstance
    .get('/dashboard/bebes/permanencia')
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - MADRE EXTRA
export const postMotherDelete = async (idMadre) => {
  return AxiosInstance
    .post(`${postMotherURL}delete`, null, { params: { idMadre } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - VOLUNTARIA EXTRA
export const postVolunteerDelete = async (idVoluntaria) => {
  return AxiosInstance
    .post(`${postVolunteerURL}delete`, null, { params: { idVoluntaria } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - USUARIO (admin)
const usuarioBase = '/usuario';

export const postUsuario = async (body) => {
  return AxiosInstance
    .post(`${usuarioBase}`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getUsuarioById = async (idUsuario) => {
  return AxiosInstance
    .get(`${usuarioBase}/id/${idUsuario}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const putUsuarioById = async (idUsuario, body) => {
  return AxiosInstance
    .put(`${usuarioBase}/id/${idUsuario}/`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** Cambia el rol de la voluntaria dueña del usuario (2 = Voluntaria, 3 = Coordinadora). */
export const putUsuarioRol = async (idUsuario, idRol) => {
  return AxiosInstance
    .put(`${usuarioBase}/id/${idUsuario}/rol`, { idRol })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const postUsuarioDelete = async (idUsuario) => {
  return AxiosInstance
    .post(`${usuarioBase}/delete`, null, { params: { idUsuario } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getUsuarios = async () => {
  return AxiosInstance
    .get(`${usuarioBase}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getVoluntariasSinUsuario = async () => {
  return AxiosInstance
    .get(`${usuarioBase}/voluntarias-sin-usuario`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** Body `RequestCambiarContrasena`: `ContrasenaActual` (string), `ContrasenaNueva` (string). */
export const putUsuarioContrasena = async (body) => {
  return AxiosInstance
    .put(`${usuarioBase}/contrasena`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - HORARIO
const horarioDiasURL = '/horario/dias';
const horarioURL = '/horario';

export const getHorarioDias = async () => {
  return AxiosInstance
    .get(`${horarioDiasURL}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** @param {Array<Record<string, unknown>>} body — `HorarioVoluntaria[]` */
export const postHorario = async (body) => {
  return AxiosInstance
    .post(`${horarioURL}`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/**
 * Reemplaza TODOS los horarios de la voluntaria con la lista recibida.
 * @param {number} idVoluntaria
 * @param {Array<{idDia: number, idVoluntaria: number, turno: string}>} body
 */
export const putHorario = async (idVoluntaria, body) => {
  return AxiosInstance
    .put(`${horarioURL}/${idVoluntaria}`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - TAREA
const tareaBase = '/tarea';

export const getTareas = async () => {
  return AxiosInstance
    .get(`${tareaBase}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** Tareas disponibles para asignar hoy (respeta flag `esUnica`: si ya hay una asignación activa, no aparece). */
export const getTareasDisponibles = async () => {
  return AxiosInstance
    .get(`${tareaBase}/disponibles`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getTareaById = async (idTarea) => {
  return AxiosInstance
    .get(`${tareaBase}/id/${idTarea}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/** Body `TAREA`: `nombre` (string), `Estado` (bool activa), `esUnica` (bool). */
export const postTarea = async (body) => {
  return AxiosInstance
    .post(`${tareaBase}`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const putTareaById = async (idTarea, body) => {
  return AxiosInstance
    .put(`${tareaBase}/id/${idTarea}`, body)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const postTareaDelete = async (idTarea) => {
  return AxiosInstance
    .post(`${tareaBase}/delete`, null, { params: { idTarea } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - VISITA
const visitaBase = '/visita';

export const getVisitas = async () => {
  return AxiosInstance
    .get(`${visitaBase}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getVisitasByBebe = async (idBebe) => {
  return AxiosInstance
    .get(`${visitaBase}/bebe/${idBebe}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const getVisitaById = async (idVisita) => {
  return AxiosInstance
    .get(`${visitaBase}/id/${idVisita}`)
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

/**
 * Normaliza el body al contrato `VISITA` del backend:
 * - `documentoVisitante` → `int?` (7-8 dígitos). Enviar como número o null.
 * - `telefonoVisitante` → `long?` (10-13 dígitos). Enviar como número o null.
 * - `observacion` → `string?` (max 500 chars). Opcional.
 * - `fechaRegistro` y `Activa` los setea el backend; no hace falta enviarlos.
 */
const normalizeVisitaBody = (body) => ({
  ...body,
  nombreVisitante: capitalizarNombre(body?.nombreVisitante),
  familiar: capitalizarNombre(body?.familiar),
  idBebe: body?.idBebe != null ? Number(body.idBebe) : body?.idBebe,
  documentoVisitante:
    body?.documentoVisitante != null && body.documentoVisitante !== ''
      ? Number(body.documentoVisitante)
      : null,
  telefonoVisitante:
    body?.telefonoVisitante != null && body.telefonoVisitante !== ''
      ? Number(body.telefonoVisitante)
      : null,
});

export const postVisita = async (body) => {
  return AxiosInstance
    .post(`${visitaBase}`, normalizeVisitaBody(body))
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const putVisitaById = async (idVisita, body) => {
  return AxiosInstance
    .put(`${visitaBase}/id/${idVisita}`, normalizeVisitaBody(body))
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};

export const postVisitaDelete = async (idVisita) => {
  return AxiosInstance
    .post(`${visitaBase}/delete`, null, { params: { idVisita } })
    .then((r) => r)
    .catch((e) => {
      throw e;
    });
};
//#endregion

//#region - PROVEEDOR
const proveedorBase = '/proveedor';

export const getProveedoresAll = async () => {
  return AxiosInstance.get(`${proveedorBase}`).then((r) => r).catch((e) => { throw e; });
};

/** Body `PROVEEDOR`: `nombre` (string), `descripcion` (string?), `Activa` (bool). */
export const postProveedor = async (body) => {
  return AxiosInstance.post(`${proveedorBase}`, body).then((r) => r).catch((e) => { throw e; });
};

export const putProveedor = async (idProveedor, body) => {
  return AxiosInstance.put(`${proveedorBase}/id/${idProveedor}`, body).then((r) => r).catch((e) => { throw e; });
};

export const postProveedorDelete = async (idProveedor) => {
  return AxiosInstance.post(`${proveedorBase}/delete`, null, { params: { idProveedor } }).then((r) => r).catch((e) => { throw e; });
};
//#endregion

//#region - SALA
const salaBase = '/sala';

export const getSalasAll = async () => {
  return AxiosInstance.get(`${salaBase}`).then((r) => r).catch((e) => { throw e; });
};

/** Body `SALA`: `Nombre` (string), `Activa` (bool). */
export const postSala = async (body) => {
  return AxiosInstance.post(`${salaBase}`, body).then((r) => r).catch((e) => { throw e; });
};

export const putSala = async (idSala, body) => {
  return AxiosInstance.put(`${salaBase}/id/${idSala}`, body).then((r) => r).catch((e) => { throw e; });
};

export const postSalaDelete = async (idSala) => {
  return AxiosInstance.post(`${salaBase}/delete`, null, { params: { idSala } }).then((r) => r).catch((e) => { throw e; });
};
//#endregion

//#region - DASHBOARD
/** Snapshot operativo del día: bebés, abrazos, voluntarias presentes, abrazos colgados. */
export const getCoordinacionHoy = async () =>
  AxiosInstance.get('/dashboard/coordinacion/hoy').then((r) => r).catch((e) => { throw e; });

/** Cobertura de abrazos del día + lista nominal de bebés que no recibieron. */
export const getCoberturaHoy = async () =>
  AxiosInstance.get('/dashboard/coordinacion/cobertura-hoy').then((r) => r).catch((e) => { throw e; });

/** Duración de abrazos finalizados en un período. Sin params, toma todo el histórico. */
export const getDuracionAbrazosPeriodo = async (params) =>
  AxiosInstance.get('/dashboard/abrazos/duracion', params ? { params } : undefined).then((r) => r).catch((e) => { throw e; });

export const getBebesPorSala = async () =>
  AxiosInstance.get('/dashboard/bebes/por-sala').then((r) => r).catch((e) => { throw e; });

export const getBebesPorEstado = async () =>
  AxiosInstance.get('/dashboard/bebes/por-estado').then((r) => r).catch((e) => { throw e; });

export const getBebesRangoEdades = async () =>
  AxiosInstance.get('/dashboard/bebes/rango-edades').then((r) => r).catch((e) => { throw e; });

/** Ranking de voluntarias. Requiere fechaDesde y fechaHasta; `top` va de 1 a 100. */
export const getRankingVoluntarias = async (params) =>
  AxiosInstance.get('/dashboard/voluntarias/ranking-abrazos', { params }).then((r) => r).catch((e) => { throw e; });
//#endregion

//#region - ASISTENTE IA
/** Estado del asistente: si está habilitado, modelo y qué puede consultar. */
export const getAsistenteEstado = async () =>
  AxiosInstance.get('/asistente/estado').then((r) => r).catch((e) => { throw e; });

/**
 * El asistente encadena hasta 8 vueltas de tool-calling contra OpenAI, así que no entra en
 * los 20 s del interceptor. El backend corta a los 180 s de su propio HttpClient y tiene una
 * policy de 600 s; 3 min cubre una consulta con varias tools sin dejar la pantalla colgada.
 */
export const ASISTENTE_TIMEOUT_MS = 180000;

/** Pregunta al asistente. Body: { pregunta, historial: [{ rol, contenido }] }. Solo coordinadora. */
export const postAsistentePregunta = async (payload) =>
  AxiosInstance
    .post('/asistente/preguntar', payload, { timeout: ASISTENTE_TIMEOUT_MS })
    .then((r) => r)
    .catch((e) => { throw e; });

/** Calificación opcional de una respuesta: { idRegistro, calificacion: 1 | -1 | 0, comentario? }. */
export const postAsistenteCalificar = async (payload) =>
  AxiosInstance.post('/asistente/calificar', payload).then((r) => r).catch((e) => { throw e; });
//#endregion

//#region - REPORTES
/** `tipo` opcional: Madre | Bebé | Voluntaria. */
export const getHistorialBajas = async (tipo) => {
  return AxiosInstance.get('/bajas/historial', { params: tipo ? { tipo } : {} }).then((r) => r).catch((e) => { throw e; });
};

/** `{ fechaDesde, fechaHasta, idVoluntaria? }` con fechas `YYYY-MM-DD`. */
export const getDiasTurnos = async (params) => {
  return AxiosInstance.get('/asistencia/dias-turnos', { params }).then((r) => r).catch((e) => { throw e; });
};

/** `fecha` opcional `YYYY-MM-DD`; sin ella el back usa hoy. */
export const getReporteDiario = async (fecha) => {
  return AxiosInstance.get('/dashboard/reporte-diario', { params: fecha ? { fecha } : {} }).then((r) => r).catch((e) => { throw e; });
};

/** `{ fechaDesde, fechaHasta, idBebe? }`; la respuesta trae `porBebe` ordenado de mayor a menor. */
export const getVisitasEstadisticas = async (params) => {
  return AxiosInstance.get('/dashboard/visitas/estadisticas', { params }).then((r) => r).catch((e) => { throw e; });
};
//#endregion

//#region - ESTADÍSTICAS AVANZADAS
/**
 * `tipo`: impacto | primer-abrazo | equidad-bebes | bebes-sin-visitas | proyeccion-insumos |
 * tasa-completados | cumplimiento-horario. `params`: `fechaDesde`/`fechaHasta` (YYYY-MM-DD) o `dias`.
 */
export const getEstadisticaAvanzada = async ({ tipo, params }) => {
  return AxiosInstance.get(`/estadisticas/${tipo}`, { params: params ?? {} }).then((r) => r).catch((e) => { throw e; });
};
//#endregion

//#region - ALERTAS Y CIERRES
/** Insumos activos con stock actual menor o igual al mínimo. Responde un array (sin envelope de listado). */
export const getSupplyBajoMinimo = async () => {
  return AxiosInstance.get('/insumo/bajoStockMinimo').then((r) => r).catch((e) => { throw e; });
};

/** `{ fechaDesde?, fechaHasta? }` en YYYY-MM-DD; sin fechas, los últimos 7 días. */
export const getCierresAutomaticos = async (params) => {
  return AxiosInstance.get('/asignacion/cierres-automaticos', { params: params ?? {} }).then((r) => r).catch((e) => { throw e; });
};

/** Últimas corridas del cierre diario y la próxima programada (hora Argentina). */
export const getCierreDiarioEstado = async () => {
  return AxiosInstance.get('/asignacion/cierre-diario/estado').then((r) => r).catch((e) => { throw e; });
};
//#endregion

//#region - CONSENTIMIENTO
/** Texto vigente del consentimiento y si la usuaria logueada ya lo firmó. */
export const getConsentimientoEstado = async () =>
  AxiosInstance.get('/consentimiento/estado').then((r) => r).catch((e) => { throw e; });

/** Firma del consentimiento: `{ version, acepto, firmaPng }` (firmaPng = data URL PNG del trazo). */
export const postConsentimientoFirmar = async (payload) =>
  AxiosInstance.post('/consentimiento/firmar', payload).then((r) => r).catch((e) => { throw e; });
//#endregion

/** Firmas del consentimiento (solo coordinadoras): [{ idConsentimiento, dni, nombre, rol, version, fechaFirma (UTC), ip, dispositivo }]. */
export const getConsentimientoFirmas = async () =>
  AxiosInstance.get('/consentimiento/firmas').then((r) => r).catch((e) => { throw e; });

/** Imagen PNG de una firma, como Blob. */
export const getConsentimientoFirmaImagen = async (id) =>
  AxiosInstance.get(`/consentimiento/firmas/${id}/imagen`, { responseType: 'blob' }).then((r) => r.data).catch((e) => { throw e; });
