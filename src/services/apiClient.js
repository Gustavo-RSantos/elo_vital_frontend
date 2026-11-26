import { API_CONFIG, AUTH_STORAGE_KEYS } from "./config"

export class ApiError extends Error {
    constructor(message, status = 500, data = null) {
        super(message)
        this.name = "ApiError"
        this.status = status
        this.data = data
    }
}

export function getAuthToken() {
    return localStorage.getItem(AUTH_STORAGE_KEYS.token)
}

export function getStoredUser() {
    try {
        const raw = localStorage.getItem(AUTH_STORAGE_KEYS.user)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export function setAuthSession({ token, user }) {
    if (token) {
        localStorage.setItem(AUTH_STORAGE_KEYS.token, token)
    } else {
        localStorage.removeItem(AUTH_STORAGE_KEYS.token)
    }
    if (user) {
        localStorage.setItem(AUTH_STORAGE_KEYS.user, JSON.stringify(user))
    }
}

export function clearAuthSession() {
    localStorage.removeItem(AUTH_STORAGE_KEYS.token)
    localStorage.removeItem(AUTH_STORAGE_KEYS.user)
}

export async function apiRequest(endpoint, options = {}) {
    const { method = "GET", body, headers = {}, skipAuth = false } = options

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs)

    const token = !skipAuth ? getAuthToken() : null

    const finalHeaders = {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
    }

    const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`

    try {
        const response = await fetch(`${API_CONFIG.baseURL}${normalizedEndpoint}`, {
            method,
            headers: finalHeaders,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: controller.signal,
        })

        const contentType = response.headers.get("content-type") || ""
        // A API (Spring ProblemDetail) responde erros como "application/problem+json"
        const payload = /json/i.test(contentType)
            ? await response.json().catch(() => null)
            : await response.text().catch(() => null)

        if (!response.ok) {
            const validationErrors =
                payload && typeof payload === "object" && !Array.isArray(payload)
                    ? Object.entries(payload)
                          .filter(([k]) => !["message", "error", "status", "timestamp", "path"].includes(k))
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(" | ")
                    : ""

            // Erros de validação da API: { detail, campos: { campo: "mensagem" } }
            const fieldErrors =
                payload && typeof payload === "object" && payload.campos && typeof payload.campos === "object"
                    ? Object.entries(payload.campos)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(" | ")
                    : ""

            const message =
                fieldErrors ||
                (payload && (payload.message || payload.error || payload.detail)) ||
                validationErrors ||
                (typeof payload === "string" && payload.trim()) ||
                `Erro na requisição (${response.status})`

            // Token expirado/inválido (rotas autenticadas): encerra a sessão e avisa o App
            if (response.status === 401 && !skipAuth) {
                clearAuthSession()
                window.dispatchEvent(new Event("elo-vital:unauthorized"))
            }

            throw new ApiError(message, response.status, payload)
        }

        return payload
    } catch (error) {
        if (error instanceof ApiError) throw error
        if (error?.name === "AbortError") {
            throw new ApiError("A requisição excedeu o tempo limite.", 408)
        }
        throw new ApiError(
            error?.message === "Failed to fetch"
                ? `Não foi possível conectar à API (${API_CONFIG.baseURL}). Verifique se o servidor está rodando na porta 8080.`
                : error?.message || "Falha de conexão com o servidor.",
            0
        )
    } finally {
        clearTimeout(timeoutId)
    }
}

export function mockDelay(data, ms = 250) {
    return new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), ms))
}
