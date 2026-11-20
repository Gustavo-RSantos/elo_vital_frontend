import { API_CONFIG } from "./config"
import { apiRequest, mockDelay, setAuthSession, clearAuthSession } from "./apiClient"

export const authService = {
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

        const data = await apiRequest("/auth/login", {
            method: "POST",
            body: { email, password },
            skipAuth: true,
        })
        setAuthSession(data)
        return data
    },

    async register({ name, email, password, role = "Familiar", relation = "" }) {
        if (API_CONFIG.useMock) {
            const initials = name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() || "")
                .join("")

            const session = {
                token: "mock-jwt-token-registered",
                user: {
                    id: `u-${Date.now()}`,
                    name,
                    email,
                    role,
                    relation,
                    permission: "total",
                    initials: initials || "EV",
                },
            }
            setAuthSession(session)
            return mockDelay(session, 500)
        }

        const data = await apiRequest("/auth/register", {
            method: "POST",
            body: { name, email, password, role, relation },
            skipAuth: true,
        })
        setAuthSession(data)
        return data
    },

    logout() {
        clearAuthSession()
    },
}