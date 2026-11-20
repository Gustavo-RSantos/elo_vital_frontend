export const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_URL|| "http://localhost:3000/api",
    useMock: import.meta.env.VITE_USE_MOCK !== "false",
    timeoutMs: 10000,
}

export const AUTH_STORAGE_KEYS = {
    token: "elo_vital_token",
    user: "elo_vital_user",
}