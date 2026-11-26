import { useState } from "react"
import { RefreshCw, AlertCircle, UserPlus, X } from "lucide-react"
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
    const [newPatientModalOpen, setNewPatientModalOpen] = useState(false)
    const [newPatientForm, setNewPatientForm] = useState({
        name: "",
        birthDate: "",
        bloodType: "",
        emergencyName: "",
        emergencyPhone: "",
        emergencyRelation: "",
    })
    const [creatingPatient, setCreatingPatient] = useState(false)
    const [createPatientError, setCreatePatientError] = useState("")

    const {
        patients,
        selectedPatient,
        selectPatient,
        overview,
        loading,
        error,
        refresh,
        createPatient,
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
                onOpenNewPatient={() => {
                    setCreatePatientError("")
                    setNewPatientModalOpen(true)
                }}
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
                        !selectedPatient ? (
                            <div
                                style={{
                                    maxWidth: 520,
                                    margin: "48px auto",
                                    background: "#fff",
                                    borderRadius: 16,
                                    border: "1.5px solid #E4DDF0",
                                    padding: "32px 28px",
                                    textAlign: "center",
                                }}
                            >
                                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#11134C" }}>
                                    Nenhum paciente cadastrado na API
                                </h2>
                                <p style={{ margin: "8px 0 20px", fontSize: 13, color: "#55507A" }}>
                                    Cadastre o primeiro idoso para visualizar o painel, alergias e ficha médica diretamente da API.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setNewPatientModalOpen(true)}
                                    style={{
                                        padding: "10px 18px",
                                        borderRadius: 10,
                                        border: "none",
                                        background: "#462D77",
                                        color: "#fff",
                                        fontSize: 14,
                                        fontWeight: 700,
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 8,
                                        cursor: "pointer",
                                    }}
                                >
                                    <UserPlus size={16} /> Cadastrar primeiro paciente
                                </button>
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
                        )
                    )}
                </main>
            </div>
            {newPatientModalOpen && (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(17, 19, 76, 0.55)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: 20,
                        zIndex: 100,
                    }}
                >
                    <div
                        style={{
                            width: "100%",
                            maxWidth: 460,
                            background: "#fff",
                            borderRadius: 18,
                            border: "1.5px solid #E4DDF0",
                            padding: 24,
                            boxShadow: "0 20px 45px rgba(17, 19, 76, 0.22)",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#11134C" }}>
                                Cadastrar Paciente
                            </h2>
                            <button
                                type="button"
                                onClick={() => setNewPatientModalOpen(false)}
                                style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
                            >
                                <X size={18} color="#55507A" />
                            </button>
                        </div>

                        {createPatientError && (
                            <div
                                style={{
                                    marginBottom: 12,
                                    padding: "10px 12px",
                                    borderRadius: 10,
                                    background: "#FDECEA",
                                    color: "#B3261E",
                                    fontSize: 12,
                                    fontWeight: 700,
                                }}
                            >
                                {createPatientError}
                            </div>
                        )}

                        <form
                            onSubmit={async (e) => {
                                e.preventDefault()
                                if (!newPatientForm.name.trim()) {
                                    setCreatePatientError("Informe o nome completo do paciente.")
                                    return
                                }
                                if (!newPatientForm.birthDate) {
                                    setCreatePatientError("Informe a data de nascimento do paciente.")
                                    return
                                }
                                try {
                                    setCreatingPatient(true)
                                    setCreatePatientError("")
                                    await createPatient({
                                        name: newPatientForm.name.trim(),
                                        birthDate: newPatientForm.birthDate || null,
                                        bloodType: newPatientForm.bloodType.trim() || null,
                                        emergencyContact: {
                                            name: newPatientForm.emergencyName.trim(),
                                            phone: newPatientForm.emergencyPhone.trim(),
                                            relation: newPatientForm.emergencyRelation.trim(),
                                        },
                                    })
                                    setNewPatientForm({
                                        name: "",
                                        birthDate: "",
                                        bloodType: "",
                                        emergencyName: "",
                                        emergencyPhone: "",
                                        emergencyRelation: "",
                                    })
                                    setNewPatientModalOpen(false)
                                } catch (err) {
                                    setCreatePatientError(err?.message || "Erro ao cadastrar paciente.")
                                } finally {
                                    setCreatingPatient(false)
                                }
                            }}
                            style={{ display: "flex", flexDirection: "column", gap: 12 }}
                        >
                            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 800, color: "#11134C" }}>
                                Nome completo *
                                <input
                                    type="text"
                                    required
                                    placeholder="Ex.: Maria Silva"
                                    value={newPatientForm.name}
                                    onChange={(e) => setNewPatientForm((p) => ({ ...p, name: e.target.value }))}
                                    style={{ height: 42, padding: "0 12px", borderRadius: 10, border: "1.5px solid #E4DDF0", background: "#FBF9FD" }}
                                />
                            </label>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                                <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 800, color: "#11134C" }}>
                                    Data de nascimento *
                                    <input
                                        type="date"
                                        required
                                        max={(() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString("sv-SE") })()}
                                        value={newPatientForm.birthDate}
                                        onChange={(e) => setNewPatientForm((p) => ({ ...p, birthDate: e.target.value }))}
                                        style={{ height: 42, padding: "0 12px", borderRadius: 10, border: "1.5px solid #E4DDF0", background: "#FBF9FD" }}
                                    />
                                </label>

                                <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 800, color: "#11134C" }}>
                                    Tipo sanguíneo
                                    <input
                                        type="text"
                                        placeholder="Ex.: A+"
                                        value={newPatientForm.bloodType}
                                        onChange={(e) => setNewPatientForm((p) => ({ ...p, bloodType: e.target.value }))}
                                        style={{ height: 42, padding: "0 12px", borderRadius: 10, border: "1.5px solid #E4DDF0", background: "#FBF9FD" }}
                                    />
                                </label>
                            </div>

                            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 800, color: "#11134C" }}>
                                Contato de emergência
                                <input
                                    type="text"
                                    placeholder="Nome do contato"
                                    value={newPatientForm.emergencyName}
                                    onChange={(e) => setNewPatientForm((p) => ({ ...p, emergencyName: e.target.value }))}
                                    style={{ height: 42, padding: "0 12px", borderRadius: 10, border: "1.5px solid #E4DDF0", background: "#FBF9FD" }}
                                />
                            </label>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                                <input
                                    type="text"
                                    placeholder="Telefone"
                                    value={newPatientForm.emergencyPhone}
                                    onChange={(e) => setNewPatientForm((p) => ({ ...p, emergencyPhone: e.target.value }))}
                                    style={{ height: 42, padding: "0 12px", borderRadius: 10, border: "1.5px solid #E4DDF0", background: "#FBF9FD" }}
                                />
                                <input
                                    type="text"
                                    placeholder="Parentesco"
                                    value={newPatientForm.emergencyRelation}
                                    onChange={(e) => setNewPatientForm((p) => ({ ...p, emergencyRelation: e.target.value }))}
                                    style={{ height: 42, padding: "0 12px", borderRadius: 10, border: "1.5px solid #E4DDF0", background: "#FBF9FD" }}
                                />
                            </div>

                            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 }}>
                                <button
                                    type="button"
                                    onClick={() => setNewPatientModalOpen(false)}
                                    style={{
                                        padding: "10px 16px",
                                        borderRadius: 10,
                                        border: "1.5px solid #E4DDF0",
                                        background: "#fff",
                                        color: "#55507A",
                                        fontSize: 13,
                                        fontWeight: 700,
                                        cursor: "pointer",
                                    }}
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={creatingPatient}
                                    style={{
                                        padding: "10px 18px",
                                        borderRadius: 10,
                                        border: "none",
                                        background: "#462D77",
                                        color: "#fff",
                                        fontSize: 13,
                                        fontWeight: 700,
                                        cursor: creatingPatient ? "not-allowed" : "pointer",
                                    }}
                                >
                                    {creatingPatient ? "Salvando..." : "Salvar paciente"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}