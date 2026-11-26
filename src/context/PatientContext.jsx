import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react"
import { PatientOverviewModel } from "../models/patientModels.js"
import { patientsService } from "../services/patientsService.js"

const PatientContext = createContext(null)

export function PatientProvider({ children }) {
    const [patients, setPatients] = useState([])
    const [selectedPatientId, setSelectedPatientId] = useState(null)
    const [overview, setOverview] = useState(() => new PatientOverviewModel())
    const [loadingPatients, setLoadingPatients] = useState(true)
    const [loadingOverview, setLoadingOverview] = useState(false)
    const [error, setError] = useState(null)

    const loadPatients = useCallback(async () => {
        try {
            setLoadingPatients(true)
            setError(null)
            const list = await patientsService.listPatients()
            setPatients(list)
            if (list.length > 0) {
                setSelectedPatientId((prev) =>
                    prev && list.some((p) => p.id === prev) ? prev : list[0].id
                )
            } else {
                setSelectedPatientId(null)
                setOverview(new PatientOverviewModel())
            }
        } catch (err) {
            setError(err?.message || "Erro ao carregar lista de pacientes.")
        } finally {
            setLoadingPatients(false)
        }
    }, [])

    const loadOverview = useCallback(async (patientId) => {
        if (!patientId) {
            setLoadingOverview(false)
            return
        }
        try {
            setLoadingOverview(true)
            setError(null)
            const data = await patientsService.getPatientOverview(patientId)
            setOverview(data)
        } catch (err) {
            setError(err?.message || "Erro ao carregar dados do paciente.")
        } finally {
            setLoadingOverview(false)
        }
    }, [])

    useEffect(() => {
        loadPatients()
    }, [loadPatients])

    useEffect(() => {
        if (selectedPatientId) {
            loadOverview(selectedPatientId)
        }
    }, [selectedPatientId, loadOverview])

    const selectedPatient =
        patients.find((p) => p.id === selectedPatientId) ||
        (selectedPatientId ? overview.patient : null)

    const createPatient = async (patientData) => {
        const created = await patientsService.createPatient(patientData)
        await loadPatients()
        if (created?.id) {
            setSelectedPatientId(created.id)
        }
        return created
    }

    const addPatientAllergy = async (patientId, allergyName) => {
        await patientsService.addAllergy(patientId, allergyName)
        await Promise.all([loadPatients(), loadOverview(patientId)])
    }

    const addPatientMedication = async (patientId, medication) => {
        await patientsService.addMedication(patientId, medication)
        await loadOverview(patientId)
    }

    return (
        <PatientContext.Provider
            value={{
                patients,
                selectedPatientId,
                selectedPatient,
                selectPatient: setSelectedPatientId,
                overview,
                loading: loadingPatients || loadingOverview,
                error,
                refresh: () => {
                    loadPatients()
                    if (selectedPatientId) loadOverview(selectedPatientId)
                },
                createPatient,
                addPatientAllergy,
                addPatientMedication,
            }}
        >
            {children}
        </PatientContext.Provider>
    )
}

export function usePatientData() {
    const ctx = useContext(PatientContext)
    if (!ctx) {
        throw new Error("usePatientData deve ser usado dentro de <PatientProvider>.")
    }
    return ctx
}
