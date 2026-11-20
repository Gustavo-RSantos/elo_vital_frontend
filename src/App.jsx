import { useState } from "react"
import "./App.css"
import AuthScreen from "./screens/AuthScreen.jsx"
import Dashboard from "./screens/Dashboard.jsx"
import { authService } from "./services/authService.js"

export default function App() {
    // Inicia sempre deslogado para que o Login seja sempre a primeira página
    const [session, setSession] = useState(null)

    const handleLogout = () => {
        authService.logout()
        setSession(null)
    }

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