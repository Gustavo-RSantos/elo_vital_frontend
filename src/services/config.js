export const API_CONFIG = {
    baseURL: (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/$/, ""),
    useMock: import.meta.env.VITE_USE_MOCK === "true",
    timeoutMs: 50000,
}

export const AUTH_STORAGE_KEYS = {
    token: "elo_vital_token",
    user: "elo_vital_user",
}
