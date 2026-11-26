import { useState } from "react"
import {
    LayoutDashboard,
    TrendingUp,
    ClipboardList,
    FileText,
    ChevronDown,
    User,
    UserPlus,
    LogOut,
} from "lucide-react"
import BrandLogo from "../ui/BrandLogo.jsx"

const DEFAULT_NAV_ITEMS = [
    { id: "dashboard", label: "Painel do Dia", icon: LayoutDashboard },
    { id: "history", label: "Histórico", icon: TrendingUp },
    { id: "daily-report", label: "Relatório Diário", icon: ClipboardList },
    { id: "medical-file", label: "Ficha Médica", icon: FileText },
]

export default function Sidebar({
                                    isOpen = true,
                                    navItems = DEFAULT_NAV_ITEMS,
                                    activeItem,
                                    onSelectItem,
                                    patients = [],
                                    selectedPatient,
                                    onSelectPatient,
                                    onOpenNewPatient,
                                    currentUser = {
                                        name: "Ana Silva",
                                        role: "Familiar · Acesso total",
                                        initials: "AS",
                                    },
                                    onLogout,
                                }) {
    const [patientDropdown, setPatientDropdown] = useState(false)

    const formatShortName = (fullName = "") => {
        const parts = fullName.trim().split(/\s+/)
        if (parts.length <= 1) return fullName
        return `${parts[0]} ${parts[parts.length - 1]}`
    }

    return (
        <aside
            style={{
                width: isOpen ? 240 : 0,
                height: "100%",
                minHeight: "100vh",
                flexShrink: 0,
                background: "#11134C",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "width 0.3s ease",
                overflow: "hidden",
            }}
        >
            {/* Topo: Logo + Seletor de Paciente + Navegação */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    minHeight: 0,
                }}
            >
                {/* Logo */}
                <div
                    style={{
                        padding: "24px 20px 20px",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        flexShrink: 0,
                    }}
                >
                    <BrandLogo variant="lockup" size={42} inverse />
                    <p
                        style={{
                            fontSize: 11,
                            color: "rgba(255,255,255,0.55)",
                            marginTop: 8,
                            marginBottom: 0,
                            whiteSpace: "nowrap",
                        }}
                    >
                        Conectando vidas, fortalecendo cuidados.
                    </p>
                </div>

                {/* Patient selector */}
                <div
                    style={{
                        padding: "16px 12px",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        flexShrink: 0,
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            margin: "0 0 6px",
                            paddingLeft: 8,
                            paddingRight: 4,
                        }}
                    >
                        <p
                            style={{
                                fontSize: 10,
                                fontWeight: 700,
                                color: "rgba(255,255,255,0.35)",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                margin: 0,
                            }}
                        >
                            Paciente
                        </p>
                        {onOpenNewPatient && (
                            <button
                                type="button"
                                onClick={onOpenNewPatient}
                                title="Cadastrar novo paciente"
                                style={{
                                    background: "rgba(255,255,255,0.1)",
                                    border: "none",
                                    borderRadius: 6,
                                    padding: "3px 7px",
                                    color: "#fff",
                                    fontSize: 10,
                                    fontWeight: 700,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 4,
                                    cursor: "pointer",
                                }}
                            >
                                <UserPlus size={11} /> Novo
                            </button>
                        )}
                    </div>

                    {!selectedPatient ? (
                        <button
                            type="button"
                            onClick={onOpenNewPatient}
                            style={{
                                width: "100%",
                                background: "rgba(255,255,255,0.08)",
                                border: "1px dashed rgba(255,255,255,0.25)",
                                borderRadius: 10,
                                padding: "10px 12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                                color: "#fff",
                                fontSize: 12,
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            <UserPlus size={14} /> Cadastrar paciente
                        </button>
                    ) : (
                        <div style={{ position: "relative" }}>
                            <button
                                type="button"
                                onClick={() => setPatientDropdown((prev) => !prev)}
                                style={{
                                    width: "100%",
                                    background: "rgba(255,255,255,0.08)",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                    borderRadius: 10,
                                    padding: "10px 12px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    cursor: "pointer",
                                }}
                            >
                                <div
                                    style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: "50%",
                                        background: "#462D77",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <User size={14} color="#fff" />
                                </div>

                                <div style={{ flex: 1, textAlign: "left", minWidth: 0 }}>
                                    <p
                                        style={{
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: "#fff",
                                            margin: 0,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        {formatShortName(selectedPatient.name)}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: "rgba(255,255,255,0.45)",
                                            margin: "2px 0 0",
                                        }}
                                    >
                                        {selectedPatient.age} anos
                                    </p>
                                </div>

                                <ChevronDown size={14} color="rgba(255,255,255,0.4)" />
                            </button>

                            {patientDropdown && patients.length > 0 && (
                                <div
                                    style={{
                                        position: "absolute",
                                        top: "100%",
                                        left: 0,
                                        right: 0,
                                        marginTop: 4,
                                        background: "#20184D",
                                        border: "1px solid rgba(255,255,255,0.12)",
                                        borderRadius: 10,
                                        overflow: "hidden",
                                        zIndex: 50,
                                        boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                                    }}
                                >
                                    {patients.map((p) => {
                                        const isSelected = selectedPatient.id === p.id
                                        return (
                                            <button
                                                type="button"
                                                key={p.id}
                                                onClick={() => {
                                                    onSelectPatient?.(p.id)
                                                    setPatientDropdown(false)
                                                }}
                                                style={{
                                                    width: "100%",
                                                    padding: "10px 12px",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 8,
                                                    background: isSelected
                                                        ? "rgba(153,141,196,0.22)"
                                                        : "transparent",
                                                    border: "none",
                                                    cursor: "pointer",
                                                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        width: 28,
                                                        height: 28,
                                                        borderRadius: "50%",
                                                        background: isSelected
                                                            ? "#462D77"
                                                            : "rgba(255,255,255,0.1)",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <User size={13} color="#fff" />
                                                </div>
                                                <div style={{ textAlign: "left" }}>
                                                    <p
                                                        style={{
                                                            fontSize: 13,
                                                            fontWeight: 700,
                                                            color: "#fff",
                                                            margin: 0,
                                                        }}
                                                    >
                                                        {p.name}
                                                    </p>
                                                    <p
                                                        style={{
                                                            fontSize: 11,
                                                            color: "rgba(255,255,255,0.4)",
                                                            margin: "2px 0 0",
                                                        }}
                                                    >
                                                        {p.age} anos
                                                    </p>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Nav */}
                <nav style={{ flex: 1, padding: "12px 12px", overflowY: "auto" }}>
                    {navItems.map(({ id, label, icon: Icon }) => {
                        const isActive = activeItem === id
                        return (
                            <button
                                type="button"
                                key={id}
                                onClick={() => onSelectItem?.(id)}
                                style={{
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    padding: "10px 12px",
                                    borderRadius: 10,
                                    background: isActive ? "#462D77" : "transparent",
                                    border: "none",
                                    cursor: "pointer",
                                    marginBottom: 4,
                                    transition: "background 0.15s",
                                }}
                            >
                                <Icon
                                    size={18}
                                    color={isActive ? "#fff" : "rgba(255,255,255,0.45)"}
                                />
                                <span
                                    style={{
                                        fontSize: 14,
                                        fontWeight: isActive ? 700 : 500,
                                        color: isActive ? "#fff" : "rgba(255,255,255,0.55)",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                  {label}
                </span>
                            </button>
                        )
                    })}
                </nav>
            </div>

            {/* Rodapé fixo no final da Sidebar: Usuário + Sair */}
            <div
                style={{
                    padding: "14px 12px 16px",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    flexShrink: 0,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                        style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: "#C93851",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
            <span style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>
              {currentUser.initials}
            </span>
                    </div>
                    <div style={{ minWidth: 0 }}>
                        <p
                            style={{
                                fontSize: 13,
                                fontWeight: 700,
                                color: "#fff",
                                margin: 0,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                            }}
                        >
                            {currentUser.name}
                        </p>
                        <p
                            style={{
                                fontSize: 11,
                                color: "rgba(255,255,255,0.4)",
                                margin: "2px 0 0",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                            }}
                        >
                            {currentUser.role}
                        </p>
                    </div>
                </div>

                {onLogout && (
                    <button
                        type="button"
                        onClick={onLogout}
                        style={{
                            width: "100%",
                            padding: "8px 12px",
                            borderRadius: 10,
                            border: "1px solid rgba(255,255,255,0.12)",
                            background: "rgba(255,255,255,0.06)",
                            color: "rgba(255,255,255,0.78)",
                            fontSize: 12,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                        }}
                    >
                        <LogOut size={14} />
                        Sair da conta
                    </button>
                )}
            </div>
        </aside>
    )
}