import { useEffect, useState } from "react"
import "./App.css"
import AuthScreen from "./screens/AuthScreen.jsx"
import Dashboard from "./screens/Dashboard.jsx"
import { authService } from "./services/authService.js"

export default function App() {
    // Restaura a sessão salva no navegador (se o token ainda for válido); senão abre o Login
    const [session, setSession] = useState(() => authService.restoreSession())

    const handleLogout = () => {
        authService.logout()
        setSession(null)
    }

    // O apiClient dispara este evento quando a API responde 401 (token expirado ou inválido)
    useEffect(() => {
        const onUnauthorized = () => setSession(null)
        window.addEventListener("elo-vital:unauthorized", onUnauthorized)
        return () => window.removeEventListener("elo-vital:unauthorized", onUnauthorized)
    }, [])

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#FBF9FD",
            }}
        >
            {!session ? (
                <AuthScreen onAuthenticated={(nextSession) => setSession(nextSession)} />
            ) : (
                <Dashboard session={session} onLogout={handleLogout} />
            )}
        </div>
    )
}