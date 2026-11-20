/**
 * Modelos de domínio do Elo Vital.
 * Centralizam o formato esperado pelas telas e aplicam valores padrão
 * para evitar quebras caso a API retorne campos nulos ou formatos distintos.
 */

export class EmergencyContactModel {
    constructor(data = {}) {
        this.name = data.name ?? "Não informado"
        this.phone = data.phone ?? "—"
        this.relation = data.relation ?? "Contato"
    }
}

export class PatientModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.name = data.name ?? "Paciente sem nome"
        this.age = Number(data.age ?? 0)
        this.bloodType = data.bloodType ?? data.blood_type ?? "—"
        this.conditions = Array.isArray(data.conditions) ? data.conditions : []
        this.allergies = Array.isArray(data.allergies) ? data.allergies : []
        this.emergencyContact = new EmergencyContactModel(
            data.emergencyContact ?? data.emergency_contact ?? {},
        )
        this.lastSync = data.lastSync ?? data.last_sync ?? null
    }
}

export class MedicationModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.name = data.name ?? ""
        this.dosage = data.dosage ?? ""
        this.times = Array.isArray(data.times) ? data.times : []
        this.frequency = data.frequency ?? ""
        this.color = data.color ?? "#462D77"
    }
}

export class ReminderModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.time = data.time ?? "--:--"
        this.type = data.type ?? "medication" // "medication" | "water" | "measurement" | "exercise"
        this.label = data.label ?? ""
        this.medicationId = data.medicationId ?? data.medication_id ?? null
        this.status = data.status ?? "pending" // "done" | "pending" | "missed"
    }
}

export class MeasurementModel {
    constructor(data = {}) {
        this.date = data.date ?? ""
        this.systolic = Number(data.systolic ?? 0)
        this.diastolic = Number(data.diastolic ?? 0)
        this.glucose = Number(data.glucose ?? 0)
    }
}

export class DailyReportModel {
    constructor(data = {}) {
        this.date = data.date ?? ""
        this.total = Number(data.total ?? 0)
        this.done = Number(data.done ?? 0)
        this.missed = Number(data.missed ?? 0)
        this.pending = Number(data.pending ?? 0)
    }
}

export class CareMemberModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.name = data.name ?? ""
        this.role = data.role ?? ""
        this.relation = data.relation ?? ""
        this.email = data.email ?? ""
        this.phone = data.phone ?? ""
        this.permission = data.permission ?? "leitura" // "total" | "rotina" | "leitura"
        this.avatar = data.avatar ?? ""
    }
}

export class PatientOverviewModel {
    constructor(data = {}) {
        this.patient = new PatientModel(data.patient ?? {})
        this.medications = (data.medications ?? []).map(
            (item) => new MedicationModel(item),
        )
        this.reminders = (data.reminders ?? []).map(
            (item) => new ReminderModel(item),
        )
        this.measurements = (data.measurements ?? []).map(
            (item) => new MeasurementModel(item),
        )
        this.dailyReports = (data.dailyReports ?? data.daily_reports ?? []).map(
            (item) => new DailyReportModel(item),
        )
        this.careTeam = (data.careTeam ?? data.care_team ?? []).map(
            (item) => new CareMemberModel(item),
        )
    }
}