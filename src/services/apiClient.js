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

export function setAuthSession({ token, user }) {
    if (token) localStorage.setItem(AUTH_STORAGE_KEYS.token, token)
    if (user) localStorage.setItem(AUTH_STORAGE_KEYS.user, JSON.stringify(user))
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
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
    }

    try {
        const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, {
            method,
            headers: finalHeaders,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: controller.signal,
        })

        const contentType = response.headers.get("content-type") || ""
        const payload = contentType.includes("application/json")
            ? await response.json().catch(() => null)
            : await response.text().catch(() => null)

        if (!response.ok) {
            const message =
                (payload && (payload.message || payload.error)) ||
                `Erro na requisição (${response.status})`
            throw new ApiError(message, response.status, payload)
        }

        return payload
    } catch (error) {
        if (error instanceof ApiError) throw error
        if (error?.name === "AbortError") {
            throw new ApiError("A requisição excedeu o tempo limite.", 408)
        }
        throw new ApiError(
            error?.message || "Falha de conexão com o servidor.",
            0
        )
    } finally {
        clearTimeout(timeoutId)
    }
}

// Simula latência de rede no modo mock para já testar loading/skeletons
export function mockDelay(data, ms = 250) {
    return new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), ms))
}