import { useState } from "react"
import { patients, currentPatient } from "../data/staticData.js"
import PainelDoDia from "./DashboardScreens/PainelDoDia.jsx"
import Historico from "./DashboardScreens/Historico.jsx"
import RelatorioDiario from "./DashboardScreens/RelatorioDiario.jsx"
import FichaMedica from "./DashboardScreens/FichaMedica.jsx"
import Sidebar from "../components/layout/Sidebar.jsx";
import Header from "../components/layout/Header.jsx";

export default function Dashboard() {
    const [screen, setScreen] = useState("dashboard")
    const [selectedPatientId, setSelectedPatientId] = useState(currentPatient.id)
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")

    const selectedPatient =
        patients.find((p) => p.id === selectedPatientId) || currentPatient

    return (
        <div
            style={{
                display: "flex",
                height: "100vh",
                background: "#FBF9FD",
                fontFamily: "'Nunito', sans-serif",
                overflow: "hidden",
            }}
        >
            {/* Main */}
            <Sidebar
                isOpen={sidebarOpen}
                activeItem={screen}
                onSelectItem={setScreen}
                patients={patients}
                selectedPatient={selectedPatient}
                onSelectPatient={setSelectedPatientId}
            />
            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                }}
            >
                {/* Top bar */}
                <Header
                    sidebarOpen={sidebarOpen}
                    onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    onNotificationsClick={() => console.log("Abrir notificações")}
                />

                {/* Screen content */}
                <main style={{ flex: 1, overflow: "auto", padding: 24 }}>
                    {screen === "dashboard" && (
                        <PainelDoDia patient={selectedPatient} onNavigate={setScreen} />
                    )}
                    {screen === "history" && <Historico patient={selectedPatient} />}
                    {screen === "daily-report" && (
                        <RelatorioDiario patient={selectedPatient} />
                    )}
                    {screen === "medical-file" && (
                        <FichaMedica patient={selectedPatient} />
                    )}
                </main>
            </div>
        </div>
    )
}
