/**
 * Modelos de domínio do Elo Vital.
 * Fazem o mapeamento entre os DTOs da API (/api/usuarios, /api/idosos, /api/idosos/{id}/alergias)
 * e o formato esperado pelas telas do sistema.
 */

export function calculateAgeFromBirthDate(birthDate) {
    if (!birthDate) return null
    const parsed = new Date(`${String(birthDate).slice(0, 10)}T00:00:00`)
    if (Number.isNaN(parsed.getTime())) return null

    const today = new Date()
    let age = today.getFullYear() - parsed.getFullYear()
    const monthDiff = today.getMonth() - parsed.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < parsed.getDate())) {
        age -= 1
    }
    return Math.max(0, age)
}

function normalizeStringList(items) {
    if (!Array.isArray(items)) return []
    return items
        .map((item) => {
            if (typeof item === "string") return item
            if (item && typeof item === "object") {
                return (
                    item.nome ||
                    item.descricao ||
                    item.alergia ||
                    item.condicao ||
                    item.name ||
                    ""
                )
            }
            return ""
        })
        .filter(Boolean)
}

export class EmergencyContactModel {
    constructor(data = {}) {
        this.name = data.name ?? data.nome ?? data.contatoEmergenciaNome ?? "Não informado"
        this.phone = data.phone ?? data.telefone ?? data.contatoEmergenciaTelefone ?? "—"
        this.relation = data.relation ?? data.parentesco ?? data.contatoEmergenciaParentesco ?? "Contato"
    }
}

export class PatientModel {
    constructor(data = {}) {
        const birthDate = data.dataNascimento ?? data.data_nascimento ?? data.birthDate ?? null
        const computedAge =
            data.age !== undefined && data.age !== null
                ? Number(data.age)
                : data.idade !== undefined && data.idade !== null
                  ? Number(data.idade)
                  : calculateAgeFromBirthDate(birthDate) ?? 0

        this.id = String(data.id ?? data.idosoId ?? "")
        this.name = data.name ?? data.nome ?? "Paciente sem nome"
        this.birthDate = birthDate
        this.age = computedAge
        this.bloodType = data.bloodType ?? data.tipoSanguineo ?? data.tipo_sanguineo ?? "—"
        this.conditions = normalizeStringList(data.conditions ?? data.condicoes ?? data.doencas ?? [])
        this.allergies = normalizeStringList(data.allergies ?? data.alergias ?? [])
        this.emergencyContact = new EmergencyContactModel(
            data.emergencyContact ?? data.emergency_contact ?? data.contatoEmergencia ?? data,
        )
        this.usuarioId = data.usuarioId ?? data.usuario_id ?? data.usuario?.id ?? null
        this.lastSync = data.lastSync ?? data.last_sync ?? data.atualizadoEm ?? new Date().toISOString()
    }
}

export class MedicationModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.name = data.name ?? data.nome ?? ""
        this.dosage = data.dosage ?? data.dosagem ?? ""
        this.times = Array.isArray(data.times ?? data.horarios) ? (data.times ?? data.horarios) : []
        this.frequency = data.frequency ?? data.frequencia ?? ""
        this.color = data.color ?? "#462D77"
    }
}

export class ReminderModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.time = data.time ?? data.horario ?? "--:--"
        this.type = data.type ?? data.tipo ?? "medication"
        this.label = data.label ?? data.descricao ?? data.nome ?? ""
        this.medicationId = data.medicationId ?? data.medication_id ?? data.medicamentoId ?? null
        this.status = data.status ?? "pending"
    }
}

export class MeasurementModel {
    constructor(data = {}) {
        this.date = data.date ?? data.data ?? data.dataHora ?? ""
        this.systolic = Number(data.systolic ?? data.sistolica ?? 0)
        this.diastolic = Number(data.diastolic ?? data.diastolica ?? 0)
        this.glucose = Number(data.glucose ?? data.glicemia ?? 0)
    }
}

export class DailyReportModel {
    constructor(data = {}) {
        this.date = data.date ?? data.data ?? ""
        this.total = Number(data.total ?? 0)
        this.done = Number(data.done ?? data.concluidos ?? 0)
        this.missed = Number(data.missed ?? data.perdidos ?? 0)
        this.pending = Number(data.pending ?? data.pendentes ?? 0)
    }
}

export class CareMemberModel {
    constructor(data = {}) {
        this.id = String(data.id ?? "")
        this.name = data.name ?? data.nome ?? ""
        this.role = data.role ?? data.perfil ?? ""
        this.relation = data.relation ?? data.vinculo ?? ""
        this.email = data.email ?? ""
        this.phone = data.phone ?? data.telefone ?? ""
        this.permission = data.permission ?? "total"
        this.avatar = data.avatar ?? ""
    }
}

export class PatientOverviewModel {
    constructor(data = {}) {
        this.patient = new PatientModel(data.patient ?? {})
        this.medications = (data.medications ?? data.medicamentos ?? []).map(
            (item) => new MedicationModel(item),
        )
        this.reminders = (data.reminders ?? data.lembretes ?? []).map(
            (item) => new ReminderModel(item),
        )
        this.measurements = (data.measurements ?? data.medicoes ?? []).map(
            (item) => new MeasurementModel(item),
        )
        this.dailyReports = (data.dailyReports ?? data.daily_reports ?? data.relatoriosDiarios ?? []).map(
            (item) => new DailyReportModel(item),
        )
        this.careTeam = (data.careTeam ?? data.care_team ?? data.equipe ?? []).map(
            (item) => new CareMemberModel(item),
        )
    }
}
