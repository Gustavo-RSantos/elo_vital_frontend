import { API_CONFIG } from "./config"
import {
    apiRequest,
    mockDelay,
    setAuthSession,
    clearAuthSession,
    getAuthToken,
    getStoredUser,
} from "./apiClient"

const PROFILE_CACHE_KEY = "elo_vital_profiles"

const TIPO_PERFIL_BY_ROLE = { Familiar: "FAMILIAR", Cuidador: "CUIDADOR" }
const ROLE_BY_TIPO_PERFIL = { FAMILIAR: "Familiar", CUIDADOR: "Cuidador", IDOSO: "Idoso" }

// Conta usada pelo botão "Acesso de demonstração" da AuthScreen
const DEMO_EMAIL = "ana.silva@demo.elovital.com"

function buildInitials(name = "") {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || "")
        .join("")
    return initials || "EV"
}

function normalizeUserSession(rawUser, fallbackEmail = "", fallbackRole = "Familiar", fallbackRelation = "") {
    const name = rawUser?.nome || rawUser?.name || fallbackEmail.split("@")[0] || "Usuário"
    const email = rawUser?.email || fallbackEmail
    const perfil = rawUser?.perfil || rawUser?.role || fallbackRole
    const relation = rawUser?.vinculo || rawUser?.relation || fallbackRelation

    return {
        token: rawUser?.token || null,
        user: {
            id: String(rawUser?.id ?? ""),
            name,
            email,
            role: relation ? `${perfil} · ${relation}` : perfil,
            perfil,
            relation,
            permission: "total",
            initials: buildInitials(name),
        },
    }
}

function readProfileCache() {
    try {
        const raw = localStorage.getItem(PROFILE_CACHE_KEY)
        return raw ? JSON.parse(raw) : {}
    } catch {
        return {}
    }
}

function saveProfile(userId, profile) {
    try {
        const cache = readProfileCache()
        cache[String(userId)] = profile
        localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(cache))
    } catch {
        // Ignora falha de storage
    }
}

function labelFromTipoPerfil(tipoPerfil) {
    return ROLE_BY_TIPO_PERFIL[tipoPerfil] || "Cuidador"
}

/** Lê o campo "exp" (segundos) do JWT sem validar assinatura; quem valida é a API. */
function isTokenExpired(token) {
    try {
        const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
        const { exp } = JSON.parse(atob(base64))
        return typeof exp === "number" && exp * 1000 <= Date.now()
    } catch {
        return true // não é um JWT válido
    }
}

export const authService = {
    /**
     * Restaura a sessão salva no navegador (token + usuário) ao abrir/recarregar o site.
     * Retorna null se não houver sessão ou se o token já tiver expirado.
     */
    restoreSession() {
        const token = getAuthToken()
        const user = getStoredUser()
        if (!token || !user) return null

        if (!API_CONFIG.useMock && isTokenExpired(token)) {
            clearAuthSession()
            return null
        }
        return { token, user }
    },

    /**
     * A API não expõe listagem de usuários (e nem deveria, por conter e-mails).
     * Retorna sempre vazio; o "Acesso de demonstração" cai no fluxo de cadastro/login.
     */
    async listUsers() {
        return mockDelay([], 200)
    },

    async getUserById(id) {
        if (API_CONFIG.useMock) {
            return mockDelay({ id }, 200)
        }
        return apiRequest(`/api/usuarios/${id}`)
    },

    async login({ email, password }) {
        if (API_CONFIG.useMock) {
            const session = {
                token: "mock-jwt-token-elo-vital",
                user: {
                    id: "u1",
                    name: "Ana Silva",
                    email,
                    role: "Familiar",
                    permission: "total",
                    initials: "AS",
                },
            }
            setAuthSession(session)
            return mockDelay(session, 400)
        }

        // POST /api/auth/login -> { token, tipoToken, autenticadoEm, usuario, idosoId }
        const data = await apiRequest("/api/auth/login", {
            method: "POST",
            body: { email: email.trim(), senha: password },
            skipAuth: true,
        })

        const usuario = data?.usuario ?? {}
        const cached = readProfileCache()[String(usuario.id)] || {}

        const session = normalizeUserSession(
            {
                token: data?.token,
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                perfil: labelFromTipoPerfil(usuario.tipoPerfil),
                vinculo: cached.relation || "",
            },
            email
        )
        setAuthSession(session)
        return session
    },

    async register({ name, email, password, role = "Familiar", relation = "" }) {
        if (API_CONFIG.useMock) {
            const session = {
                token: "mock-jwt-token-registered",
                user: {
                    id: `u-${Date.now()}`,
                    name,
                    email,
                    role,
                    relation,
                    permission: "total",
                    initials: buildInitials(name),
                },
            }
            setAuthSession(session)
            return mockDelay(session, 500)
        }

        let created
        try {
            // POST /api/usuarios -> UsuarioCriarRequest { nome, email, senha, tipoPerfil }
            created = await apiRequest("/api/usuarios", {
                method: "POST",
                body: {
                    nome: name,
                    email,
                    senha: password,
                    tipoPerfil: TIPO_PERFIL_BY_ROLE[role] || "CUIDADOR",
                },
                skipAuth: true,
            })
        } catch (err) {
            // Acesso de demonstração: a conta demo já existe de um acesso anterior -> apenas entra.
            if (err?.status === 409 && email.trim().toLowerCase() === DEMO_EMAIL) {
                try {
                    return await authService.login({ email, password })
                } catch {
                    // mantém o erro original (409)
                }
            }
            throw err
        }

        // O cadastro não devolve token: autentica em seguida para abrir a sessão.
        saveProfile(created.id, { relation })
        return authService.login({ email, password })
    },

    async updateUser(id, data) {
        return apiRequest(`/api/usuarios/${id}`, {
            method: "PUT",
            body: data,
        })
    },

    async deleteUser(id) {
        return apiRequest(`/api/usuarios/${id}`, {
            method: "DELETE",
        })
    },

    logout() {
        clearAuthSession()
    },
}