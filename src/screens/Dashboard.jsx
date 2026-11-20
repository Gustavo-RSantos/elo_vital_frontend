import { useState } from "react"
import { RefreshCw, AlertCircle } from "lucide-react"
import { PatientProvider, usePatientData } from "../context/PatientContext.jsx"
import PainelDoDia from "./DashboardScreens/PainelDoDia.jsx"
import Historico from "./DashboardScreens/Historico.jsx"
import RelatorioDiario from "./DashboardScreens/RelatorioDiario.jsx"
import FichaMedica from "./DashboardScreens/FichaMedica.jsx"
import Sidebar from "../components/layout/Sidebar.jsx"
import Header from "../components/layout/Header.jsx"

export default function Dashboard({ session, onLogout }) {
    return (
        <PatientProvider>
            <DashboardContent session={session} onLogout={onLogout} />
        </PatientProvider>
    )
}

function DashboardContent({ session, onLogout }) {
    const [screen, setScreen] = useState("dashboard")
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")

    const {
        patients,
        selectedPatient,
        selectPatient,
        overview,
        loading,
        error,
        refresh,
    } = usePatientData()

    const currentUser = session?.user || {
        name: "Ana Silva",
        role: "Familiar · Acesso total",
        initials: "AS",
    }

    return (
        <div
            style={{
                display: "flex",
                width: "100%",
                height: "100vh",
                background: "#FBF9FD",
                fontFamily: "'Nunito', sans-serif",
                overflow: "hidden",
            }}
        >
            <Sidebar
                isOpen={sidebarOpen}
                activeItem={screen}
                onSelectItem={setScreen}
                patients={patients}
                selectedPatient={selectedPatient}
                onSelectPatient={selectPatient}
                currentUser={currentUser}
                onLogout={onLogout}
            />

            <div
                style={{
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                }}
            >
                <Header
                    sidebarOpen={sidebarOpen}
                    onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    syncText={loading ? "Sincronizando..." : "Sincronizado"}
                    syncDetail={loading ? "" : "· agora"}
                    onNotificationsClick={() => console.log("Abrir notificações")}
                />

                <main style={{ flex: 1, overflow: "auto", padding: 24 }}>
                    {error && (
                        <div
                            style={{
                                maxWidth: 960,
                                marginBottom: 16,
                                padding: "12px 16px",
                                borderRadius: 12,
                                background: "#FDECEA",
                                border: "1px solid #F4C4B7",
                                color: "#B3261E",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 12,
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <AlertCircle size={16} />
                                <span style={{ fontSize: 13, fontWeight: 700 }}>{error}</span>
                            </div>
                            <button
                                type="button"
                                onClick={refresh}
                                style={{
                                    padding: "6px 12px",
                                    borderRadius: 8,
                                    border: "none",
                                    background: "#B3261E",
                                    color: "#fff",
                                    fontSize: 12,
                                    fontWeight: 700,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    cursor: "pointer",
                                }}
                            >
                                <RefreshCw size={13} /> Tentar novamente
                            </button>
                        </div>
                    )}

                    {loading ? (
                        <div
                            style={{
                                padding: 40,
                                textAlign: "center",
                                color: "#55507A",
                                fontSize: 14,
                                fontWeight: 700,
                            }}
                        >
                            Carregando dados do paciente...
                        </div>
                    ) : (
                        <>
                            {screen === "dashboard" && (
                                <PainelDoDia
                                    patient={selectedPatient}
                                    overview={overview}
                                    onNavigate={setScreen}
                                />
                            )}
                            {screen === "history" && (
                                <Historico patient={selectedPatient} overview={overview} />
                            )}
                            {screen === "daily-report" && (
                                <RelatorioDiario
                                    patient={selectedPatient}
                                    overview={overview}
                                />
                            )}
                            {screen === "medical-file" && (
                                <FichaMedica patient={selectedPatient} overview={overview} />
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    )
}