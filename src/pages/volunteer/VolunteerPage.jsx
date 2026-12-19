import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearVolunteer, postVolunteer, getVolunteers } from "../../redux/actions/volunteerActions";
import { showLoading } from "../../redux/actions/loadingActions";
import { showToast } from "../../redux/actions/toastActions";
import Loading from "../../components/atoms/loading/Loading";
import Footer from "../../components/molecules/Footer";
import VolunteerTemplate from "../../components/templates/volunteer/VolunteerTemplate";
import { useNavigate } from "react-router-dom";
import {
    validateVolunteerAlta,
    normalizeVolunteerPayload,
    INITIAL_VOLUNTEER_FIELD_ERRORS,
} from "../../utils/volunteerFormValidation";
import { erroresVisibles } from "../../utils/erroresVisibles";

export const VolunteerPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const localities = useSelector(state => state.genericsReducer?.getLocalities)
    const dataVolunteer = useSelector(state => state.volunteerReducer)
    const loading = useSelector(state => state.volunteerReducer?.loading)
    const [model, setModel] = useState({});
    const [fieldErrors, setFieldErrors] = useState({ ...INITIAL_VOLUNTEER_FIELD_ERRORS });

    // El botón queda deshabilitado hasta que el alta sea válida; para que se entienda por qué, los
    // errores de los campos ya cargados se ven al momento (los vacíos, recién al intentar guardar).
    const validacion = validateVolunteerAlta(model || {}, { volunteers: dataVolunteer?.getVolunteers?.data ?? [] });
    const errorDeCampos = erroresVisibles(model, fieldErrors, validacion.errors);

    const submitVolunteer = () => {
        const mdl = model || {};
        const volunteers = dataVolunteer?.getVolunteers?.data ?? [];
        const { ok, errors } = validateVolunteerAlta(mdl, { volunteers });
        setFieldErrors(errors);
        if (!ok) return;
        dispatch(showLoading(true))
        dispatch(postVolunteer(normalizeVolunteerPayload(mdl)))
    }

    useEffect(() => {
        dispatch(clearVolunteer())
        dispatch(getVolunteers())
        return () => {
            dispatch(clearVolunteer())
        }
    }, [])

    useEffect(() => {
        if (dataVolunteer?.error !== null) {
            dispatch(showLoading(false))
        }
        if (dataVolunteer?.postVolunteer !== null) {
            setModel({})
            setFieldErrors({ ...INITIAL_VOLUNTEER_FIELD_ERRORS });
            dispatch(showLoading(false))
            dispatch(showToast({ message: '¡La voluntaria se registró con éxito!', severity: 'success' }))
            navigate('/voluntarias')
        }
    }, [dataVolunteer?.error, dataVolunteer?.postVolunteer])


    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            {loading &&
                <Loading />
            }
            <VolunteerTemplate
                model={model}
                setModel={setModel}
                localities={localities?.data ?? null}
                submitVolunteer={submitVolunteer}
                submitDisabled={!validacion.ok}
                fieldErrors={errorDeCampos}
                setFieldErrors={setFieldErrors}
            />
            <Footer />
        </div>
    )
}
