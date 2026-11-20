import {
    currentPatient,
    patients,
    medications,
    todayReminders,
    measurementHistory,
    careTeam,
    dailyReports,
} from "../data/staticData.js"
import {
    PatientModel,
    PatientOverviewModel,
    ReminderModel,
} from "../models/patientModels.js"
import { API_CONFIG } from "./config.js"
import { apiRequest, mockDelay } from "./apiClient.js"

export const patientsService = {
    async listPatients() {
        const rawList = API_CONFIG.useMock
            ? await mockDelay(patients)
            : await apiRequest("/patients")

        return (Array.isArray(rawList) ? rawList : []).map(
            (item) => new PatientModel(item),
        )
    },

    async getPatientById(patientId) {
        const rawPatient = API_CONFIG.useMock
            ? await mockDelay(
                patients.find((p) => p.id === patientId) || currentPatient,
            )
            : await apiRequest(`/patients/${patientId}`)

        return new PatientModel(rawPatient)
    },

    async getPatientOverview(patientId) {
        if (API_CONFIG.useMock) {
            const patient =
                patients.find((p) => p.id === patientId) || currentPatient

            const rawOverview = await mockDelay({
                patient,
                medications,
                reminders: todayReminders,
                measurements: measurementHistory,
                careTeam,
                dailyReports,
            })

            return new PatientOverviewModel(rawOverview)
        }

        const rawOverview = await apiRequest(`/patients/${patientId}/overview`)
        return new PatientOverviewModel(rawOverview)
    },

    async updateReminderStatus(reminderId, status) {
        const rawUpdated = API_CONFIG.useMock
            ? await mockDelay({ id: reminderId, status })
            : await apiRequest(`/reminders/${reminderId}`, {
                method: "PATCH",
                body: { status },
            })

        return new ReminderModel(rawUpdated)
    },
}