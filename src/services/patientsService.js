import {
    currentPatient,
    patients,
    medications,
    todayReminders,
    measurementHistory,
    careTeam,
    dailyReports,
} from "../data/staticData"
import { API_CONFIG } from "./config"
import { apiRequest, mockDelay } from "./apiClient"

export const patientsService = {
    async listPatients() {
        if (API_CONFIG.useMock) {
            return mockDelay(patients)
        }
        return apiRequest("/patients")
    },

    async getPatientById(patientId) {
        if (API_CONFIG.useMock) {
            const found = patients.find((p) => p.id === patientId) || currentPatient
            return mockDelay(found)
        }
        return apiRequest(`/patients/${patientId}`)
    },

    async getPatientOverview(patientId) {
        if (API_CONFIG.useMock) {
            const patient = patients.find((p) => p.id === patientId) || currentPatient
            return mockDelay({
                patient,
                medications,
                reminders: todayReminders,
                measurements: measurementHistory,
                careTeam,
                dailyReports,
            })
        }
        return apiRequest(`/patients/${patientId}/overview`)
    },

    async updateReminderStatus(reminderId, status) {
        if (API_CONFIG.useMock) {
            return mockDelay({ id: reminderId, status, updatedAt: new Date().toISOString() })
        }
        return apiRequest(`/reminders/${reminderId}`, {
            method: "PATCH",
            body: { status },
        })
    },
}