import {
    currentPatient,
    patients,
    medications,
    todayReminders,
    measurementHistory,
    careTeam,
    dailyReports,
} from "../data/staticData.js"
import { PatientModel, PatientOverviewModel } from "../models/patientModels.js"
import { API_CONFIG } from "./config.js"
import { apiRequest, getStoredUser, mockDelay } from "./apiClient.js"

/**
 * Integração de pacientes (idosos) com a API Spring Boot.
 *
 * Endpoints utilizados:
 *   GET   /api/idosos?usuarioId={id}                  -> lista de pacientes do usuário logado
 *   GET   /api/idosos/{id}/condicoes-saude            -> ficha do paciente na lista
 *   GET   /api/idosos/{id}/alergias                   -> ficha do paciente na lista
 *   GET   /api/idosos/{id}/contatos-emergencia        -> ficha do paciente na lista
 *   GET   /api/idosos/{id}/overview                   -> Painel do Dia, Histórico, Relatório Diário e Ficha Médica
 *   POST  /api/usuarios                               -> cria o usuário (perfil IDOSO) do paciente
 *   POST  /api/idosos                                 -> cria o idoso (a API já vincula o usuário logado a ele)
 *   POST  /api/idosos/{id}/contatos-emergencia        -> contato de emergência do cadastro
 *   POST  /api/idosos/{id}/alergias                   -> "Adicionar alergia"
 *   POST  /api/idosos/{id}/medicamentos               -> "Adicionar medicamento" (aparece no app do idoso)
 *
 * Lembretes são somente leitura no WEB: quem marca como feito é o idoso, pelo app
 * (a API recusa PATCH de lembrete vindo de familiar/cuidador).
 */

const BLOOD_TYPE_PATTERN = /^(A|B|AB|O)[+-]$/
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/

function asList(raw) {
    return Array.isArray(raw) ? raw : Array.isArray(raw?.content) ? raw.content : []
}

function todayLocalISO() {
    const d = new Date()
    const mm = String(d.getMonth() + 1).padStart(2, "0")
    const dd = String(d.getDate()).padStart(2, "0")
    return `${d.getFullYear()}-${mm}-${dd}`
}

function randomToken() {
    return (
        globalThis.crypto?.randomUUID?.() ||
        `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`
    )
}

/**
 * Monta o PatientModel a partir do resumo do idoso (IdosoResumoResponse) + listas da ficha.
 * `contatoEmergencia` sempre é um objeto: se fosse nulo, o modelo leria o próprio paciente
 * como contato de emergência (cairia no `data` completo, com o nome do paciente).
 */
function toPatientModel(resumo = {}, condicoes = [], alergias = [], contatos = []) {
    return new PatientModel({
        id: resumo.id,
        usuarioId: resumo.usuarioId,
        nome: resumo.nome,
        dataNascimento: resumo.dataNascimento,
        idade: resumo.idade,
        tipoSanguineo: resumo.tipoSanguineo,
        condicoes,
        alergias,
        contatoEmergencia: contatos[0] ?? {},
    })
}

/** VinculoAcessoResponse -> campos aceitos pelo CareMemberModel */
function toCareMemberData(vinculo = {}) {
    return {
        id: vinculo.id,
        nome: vinculo.nomeUsuario,
        perfil: vinculo.tipoRelacao === "FAMILIAR" ? "Familiar" : "Profissional",
        email: vinculo.emailUsuario,
        telefone: vinculo.telefoneUsuario,
    }
}

async function loadPatientProfile(resumo) {
    // Erros propagam de propósito: numa ficha médica, falha de carga não pode virar "nenhuma alergia".
    const [condicoes, alergias, contatos] = await Promise.all([
        apiRequest(`/api/idosos/${resumo.id}/condicoes-saude`),
        apiRequest(`/api/idosos/${resumo.id}/alergias`),
        apiRequest(`/api/idosos/${resumo.id}/contatos-emergencia`),
    ])
    return toPatientModel(resumo, asList(condicoes), asList(alergias), asList(contatos))
}

export const patientsService = {
    async listPatients() {
        if (API_CONFIG.useMock) {
            const rawList = await mockDelay(patients)
            return rawList.map((item) => new PatientModel(item))
        }

        // Sem usuário logado a API devolveria TODOS os idosos; nunca consultar assim.
        const user = getStoredUser()
        if (!user?.id) return []

        const resumos = asList(
            await apiRequest(`/api/idosos?usuarioId=${encodeURIComponent(user.id)}`)
        )
        return Promise.all(resumos.map((resumo) => loadPatientProfile(resumo)))
    },

    async createPatient({ name, birthDate, bloodType, emergencyContact = {} }) {
        const user = getStoredUser()
        if (!user?.id) {
            throw new Error("Sessão expirada. Entre novamente para cadastrar um paciente.")
        }

        // --- Pré-validações (regras da API) antes de criar qualquer registro ---
        const patientName = String(name || "").trim()
        if (!patientName) throw new Error("Informe o nome completo do paciente.")
        if (!birthDate) throw new Error("Informe a data de nascimento do paciente.")
        if (String(birthDate) >= todayLocalISO()) {
            throw new Error("A data de nascimento deve ser anterior a hoje.")
        }

        const normalizedBlood = bloodType ? String(bloodType).trim().toUpperCase() : null
        if (normalizedBlood && !BLOOD_TYPE_PATTERN.test(normalizedBlood)) {
            throw new Error("Tipo sanguíneo inválido (ex.: A+, O-, AB+).")
        }

        const contactName = String(emergencyContact.name || "").trim()
        const contactPhone = String(emergencyContact.phone || "").trim()
        const contactRelation = String(emergencyContact.relation || "").trim()
        const hasContact = Boolean(contactName || contactPhone || contactRelation)
        if (hasContact && (!contactName || !contactPhone)) {
            throw new Error("Para cadastrar o contato de emergência, informe nome e telefone.")
        }

        // A API exige que todo idoso seja um Usuario com perfil IDOSO (e-mail e senha obrigatórios).
        // O front não coleta esses dados do paciente, então a conta é gerada internamente.
        const idosoUser = await apiRequest("/api/usuarios", {
            method: "POST",
            body: {
                nome: patientName,
                email: `paciente-${randomToken()}@idosos.elovital.invalid`,
                senha: randomToken(),
                tipoPerfil: "IDOSO",
            },
        })

        // A API cria também o vínculo ATIVO entre o usuário logado e o idoso.
        const idoso = await apiRequest("/api/idosos", {
            method: "POST",
            body: {
                usuarioId: idosoUser.id,
                dataNascimento: birthDate,
                tipoSanguineo: normalizedBlood,
            },
        })

        let contato = null
        if (hasContact) {
            try {
                contato = await apiRequest(`/api/idosos/${idoso.id}/contatos-emergencia`, {
                    method: "POST",
                    body: {
                        nome: contactName,
                        telefone: contactPhone,
                        parentesco: contactRelation || null,
                    },
                })
            } catch (error) {
                throw new Error(
                    `Paciente cadastrado, mas o contato de emergência não foi salvo (${error.message}). ` +
                        "Atualize a página para ver o paciente na lista."
                )
            }
        }

        return toPatientModel(
            {
                id: idoso.id,
                usuarioId: idoso.usuarioId,
                nome: patientName,
                dataNascimento: idoso.dataNascimento,
                tipoSanguineo: idoso.tipoSanguineo,
            },
            [],
            [],
            contato ? [contato] : []
        )
    },

    async updatePatient(patientId, data) {
        const updated = await apiRequest(`/api/idosos/${patientId}`, {
            method: "PUT",
            body: data,
        })
        return new PatientModel(updated)
    },

    async deletePatient(patientId) {
        return apiRequest(`/api/idosos/${patientId}`, {
            method: "DELETE",
        })
    },

    async listAllergies(patientId) {
        if (API_CONFIG.useMock) {
            const found = patients.find((p) => p.id === patientId) || currentPatient
            return mockDelay(found.allergies || [])
        }

        return asList(await apiRequest(`/api/idosos/${patientId}/alergias`))
    },

    async addAllergy(patientId, allergyName) {
        if (API_CONFIG.useMock) {
            return mockDelay({ id: `a-${Date.now()}`, nome: allergyName })
        }

        // POST /api/idosos/{id}/alergias -> AlergiaRequest { descricao }
        return apiRequest(`/api/idosos/${patientId}/alergias`, {
            method: "POST",
            body: { descricao: allergyName },
        })
    },

    async addMedication(patientId, { name, dosage, doctor, times = [] }) {
        const medName = String(name || "").trim()
        if (!medName) throw new Error("Informe o nome do medicamento.")

        const schedule = [...new Set(times.map((t) => String(t || "").trim()).filter(Boolean))].sort()
        if (schedule.some((t) => !TIME_PATTERN.test(t))) {
            throw new Error("Horário inválido. Use o formato HH:MM.")
        }
        if (schedule.length === 0) {
            throw new Error("Informe ao menos um horário para o lembrete do medicamento.")
        }

        if (API_CONFIG.useMock) {
            return mockDelay({ id: `m-${Date.now()}`, nome: medName, horarios: schedule })
        }

        // POST /api/idosos/{id}/medicamentos -> MedicamentoRequest; cada horário vira um lembrete no app
        return apiRequest(`/api/idosos/${patientId}/medicamentos`, {
            method: "POST",
            body: {
                nome: medName,
                dosagem: String(dosage || "").trim() || null,
                medicoNome: String(doctor || "").trim() || null,
                horarios: schedule,
            },
        })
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

        // Uma única chamada traz tudo que as 4 telas precisam.
        const data = await apiRequest(`/api/idosos/${patientId}/overview`)

        return new PatientOverviewModel({
            patient: toPatientModel(
                data.paciente,
                data.condicoesSaude,
                data.alergias,
                data.contatosEmergencia
            ),
            medications: data.medicamentos ?? [],
            reminders: data.lembretesHoje ?? [],
            measurements: data.medicoes ?? [],
            dailyReports: (data.relatoriosDiarios ?? []).map((r) => ({
                ...r,
                missed: r.naoRealizados,
            })),
            careTeam: (data.equipeCuidado ?? [])
                .filter((v) => v.status === "ATIVO")
                .map(toCareMemberData),
        })
    },
}
