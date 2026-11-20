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
    const [loadingOverview, setLoadingOverview] = useState(true)
    const [error, setError] = useState(null)

    const loadPatients = useCallback(async () => {
        try {
            setLoadingPatients(true)
            setError(null)
            const list = await patientsService.listPatients()
            setPatients(list)
            if (list.length > 0) {
                setSelectedPatientId((prev) => prev || list[0].id)
            }
        } catch (err) {
            setError(err?.message || "Erro ao carregar lista de pacientes.")
        } finally {
            setLoadingPatients(false)
        }
    }, [])

    const loadOverview = useCallback(async (patientId) => {
        if (!patientId) return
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
        patients.find((p) => p.id === selectedPatientId) || overview.patient

    const toggleReminderStatus = async (reminderId) => {
        const target = overview.reminders.find((r) => r.id === reminderId)
        if (!target) return

        const nextStatus = target.status === "done" ? "pending" : "done"

        // Atualização otimista na interface
        setOverview((prev) => ({
            ...prev,
            reminders: prev.reminders.map((r) =>
                r.id === reminderId ? { ...r, status: nextStatus } : r,
            ),
        }))

        try {
            await patientsService.updateReminderStatus(reminderId, nextStatus)
        } catch (err) {
            // Reverte caso a API falhe
            setOverview((prev) => ({
                ...prev,
                reminders: prev.reminders.map((r) =>
                    r.id === reminderId ? { ...r, status: target.status } : r,
                ),
            }))
            setError(err?.message || "Não foi possível atualizar o lembrete.")
        }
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
                refresh: () => loadOverview(selectedPatientId),
                toggleReminderStatus,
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