import {
    CheckCircle2,
    Clock,
    AlertCircle,
    Droplets,
    Activity,
    Pill,
    TrendingUp,
    User,
    ExternalLink,
} from "lucide-react"
import { usePatientData } from "../../context/PatientContext.jsx"

export default function PainelDoDia({ patient, overview, onNavigate }) {
    const { toggleReminderStatus } = usePatientData()

    const reminders = overview?.reminders ?? []
    const measurements = overview?.measurements ?? []

    const done = reminders.filter((r) => r.status === "done").length
    const pending = reminders.filter((r) => r.status === "pending").length
    const total = reminders.length
    const progress = total > 0 ? Math.round((done / total) * 100) : 0

    const latest =
        measurements.length > 0 ? measurements[measurements.length - 1] : null
    const prev =
        measurements.length > 1 ? measurements[measurements.length - 2] : null

    const bpTrend = latest && prev ? latest.systolic - prev.systolic : null
    const glucTrend = latest && prev ? latest.glucose - prev.glucose : null

    return (
        <div style={{ maxWidth: 1100 }}>
            {/* Page header */}
            <div style={{ marginBottom: 24 }}>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 4,
                    }}
                >
                    <div
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            background: "#462D77",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <User size={20} color="#fff" />
                    </div>
                    <div>
                        <h1
                            style={{
                                fontSize: 22,
                                fontWeight: 800,
                                color: "#11134C",
                                margin: 0,
                            }}
                        >
                            {patient?.name || "Paciente"}
                        </h1>
                        <p style={{ fontSize: 13, color: "#55507A", margin: "2px 0 0" }}>
                            {patient?.age ?? 0} anos · Painel de hoje —{" "}
                            {new Date().toLocaleDateString("pt-BR", {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                            })}
                        </p>
                    </div>
                </div>
            </div>

            {/* KPI row */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: 14,
                    marginBottom: 24,
                }}
            >
                <KpiCard
                    label="Atividades concluídas"
                    value={`${done}/${total}`}
                    sub={total > 0 ? `${progress}% do dia` : "Sem atividades hoje"}
                    color="#462D77"
                    bg="#F1EDF8"
                    icon={Pill}
                    progress={progress}
                />
                <KpiCard
                    label="Pendentes hoje"
                    value={String(pending)}
                    sub="lembretes restantes"
                    color={pending > 2 ? "#8A4B0F" : "#2E7D5B"}
                    bg={pending > 2 ? "#FFF3E8" : "#F1EDF8"}
                    icon={Clock}
                />
                <KpiCard
                    label="Pressão arterial"
                    value={latest ? `${latest.systolic}/${latest.diastolic}` : "—"}
                    sub={
                        latest
                            ? `mmHg${bpTrend !== null ? ` · ${bpTrend >= 0 ? "+" : ""}${bpTrend} vs anterior` : ""}`
                            : "Sem medições"
                    }
                    color={latest && latest.systolic > 139 ? "#8A4B0F" : "#2E7D5B"}
                    bg={latest && latest.systolic > 139 ? "#FFF3E8" : "#F1EDF8"}
                    icon={Activity}
                />
                <KpiCard
                    label="Glicemia"
                    value={latest ? String(latest.glucose) : "—"}
                    sub={
                        latest
                            ? `mg/dL${glucTrend !== null ? ` · ${glucTrend >= 0 ? "+" : ""}${glucTrend} vs anterior` : ""}`
                            : "Sem medições"
                    }
                    color={latest && latest.glucose > 139 ? "#8A4B0F" : "#2E7D5B"}
                    bg={latest && latest.glucose > 139 ? "#FFF3E8" : "#F1EDF8"}
                    icon={Droplets}
                />
            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1fr) 360px",
                    gap: 20,
                }}
            >
                {/* Reminders list */}
                <div
                    style={{
                        background: "#fff",
                        borderRadius: 16,
                        border: "1.5px solid #E4DDF0",
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            padding: "16px 20px",
                            borderBottom: "1px solid #E4DDF0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: 15,
                                fontWeight: 800,
                                color: "#11134C",
                                margin: 0,
                            }}
                        >
                            Rotina de hoje
                        </h2>
                        <button
                            type="button"
                            onClick={() => onNavigate("daily-report")}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                fontSize: 13,
                                fontWeight: 600,
                                color: "#462D77",
                            }}
                        >
                            Ver relatório <ExternalLink size={13} />
                        </button>
                    </div>

                    {/* Progress bar */}
                    <div
                        style={{
                            padding: "14px 20px",
                            borderBottom: "1px solid #E4DDF0",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 12,
                                marginBottom: 8,
                            }}
                        >
              <span
                  style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#55507A",
                      letterSpacing: "0.02em",
                  }}
              >
                Progresso
              </span>
                            <span
                                style={{
                                    fontSize: 13,
                                    fontWeight: 800,
                                    color: "#462D77",
                                    fontFamily: "'DM Mono', monospace",
                                }}
                            >
                {progress}%
              </span>
                        </div>
                        <div style={{ background: "#E4DDF0", borderRadius: 99, height: 6 }}>
                            <div
                                style={{
                                    background: "#462D77",
                                    height: 6,
                                    borderRadius: 99,
                                    width: `${progress}%`,
                                    transition: "width 0.5s",
                                }}
                            />
                        </div>
                    </div>

                    {reminders.length === 0 ? (
                        <div
                            style={{
                                padding: "40px 24px",
                                textAlign: "center",
                                color: "#55507A",
                            }}
                        >
                            <Clock
                                size={28}
                                color="#998DC4"
                                style={{ margin: "0 auto 10px" }}
                            />
                            <p
                                style={{
                                    fontSize: 14,
                                    fontWeight: 700,
                                    color: "#11134C",
                                    margin: 0,
                                }}
                            >
                                Nenhum lembrete agendado para hoje
                            </p>
                            <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                                Quando houver medicações ou medições cadastradas, elas
                                aparecerão aqui.
                            </p>
                        </div>
                    ) : (
                        <div style={{ maxHeight: 400, overflowY: "auto" }}>
                            {reminders.map((r) => {
                                const isDone = r.status === "done"
                                const typeColors = {
                                    medication: "#462D77",
                                    water: "#998DC4",
                                    measurement: "#F46473",
                                    exercise: "#FDA065",
                                }
                                const typeLabels = {
                                    medication: "Remédio",
                                    water: "Água",
                                    measurement: "Medição",
                                    exercise: "Exercício",
                                }
                                const color = typeColors[r.type] || "#462D77"

                                return (
                                    <div
                                        key={r.id}
                                        onClick={() => toggleReminderStatus?.(r.id)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault()
                                                toggleReminderStatus?.(r.id)
                                            }
                                        }}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 12,
                                            padding: "12px 20px",
                                            borderBottom: "1px solid #FBF9FD",
                                            borderLeft: `5px solid ${color}`,
                                            background: isDone ? "#FBF9FD" : "#fff",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                background: isDone ? "#F1EDF8" : `${color}18`,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            {isDone ? (
                                                <CheckCircle2 size={16} color="#2E7D5B" />
                                            ) : (
                                                <Clock size={16} color={color} />
                                            )}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p
                                                style={{
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                    color: isDone ? "#55507A" : "#11134C",
                                                    textDecoration: isDone ? "line-through" : "none",
                                                    margin: 0,
                                                }}
                                            >
                                                {r.label}
                                            </p>
                                            <p
                                                style={{
                                                    fontSize: 12,
                                                    color: "#55507A",
                                                    margin: "2px 0 0",
                                                }}
                                            >
                                                {r.time} · {typeLabels[r.type] || r.type}
                                            </p>
                                        </div>
                                        <span
                                            style={{
                                                fontSize: 11,
                                                fontWeight: 700,
                                                padding: "3px 10px",
                                                borderRadius: 99,
                                                background: isDone
                                                    ? "#F1EDF8"
                                                    : r.status === "missed"
                                                        ? "#FFF3E8"
                                                        : "#FBF9FD",
                                                color: isDone
                                                    ? "#2E7D5B"
                                                    : r.status === "missed"
                                                        ? "#C93851"
                                                        : "#55507A",
                                            }}
                                        >
                      {isDone
                          ? "Feito"
                          : r.status === "missed"
                              ? "Não fez"
                              : "Pendente"}
                    </span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Right column */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {/* Latest measurements */}
                    <div
                        style={{
                            background: "#fff",
                            borderRadius: 16,
                            border: "1.5px solid #E4DDF0",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            style={{
                                padding: "14px 16px",
                                borderBottom: "1px solid #E4DDF0",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                            }}
                        >
                            <h2
                                style={{
                                    fontSize: 14,
                                    fontWeight: 800,
                                    color: "#11134C",
                                    margin: 0,
                                }}
                            >
                                Últimas medições
                            </h2>
                            <button
                                type="button"
                                onClick={() => onNavigate("history")}
                                style={{
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    fontSize: 12,
                                    fontWeight: 600,
                                    color: "#462D77",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                Histórico <ExternalLink size={12} />
                            </button>
                        </div>

                        {!latest ? (
                            <div style={{ padding: "20px 16px", color: "#55507A", fontSize: 13 }}>
                                Nenhuma medição registrada até o momento.
                            </div>
                        ) : (
                            <div
                                style={{
                                    padding: "12px 16px",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 10,
                                }}
                            >
                                <MeasurementRow
                                    label="Pressão arterial"
                                    value={`${latest.systolic}/${latest.diastolic} mmHg`}
                                    status={latest.systolic > 139 ? "alert" : "ok"}
                                    date="Mais recente"
                                />
                                <MeasurementRow
                                    label="Glicemia"
                                    value={`${latest.glucose} mg/dL`}
                                    status={latest.glucose > 139 ? "alert" : "ok"}
                                    date="Mais recente"
                                />
                                {prev && (
                                    <MeasurementRow
                                        label="Pressão anterior"
                                        value={`${prev.systolic}/${prev.diastolic} mmHg`}
                                        status={prev.systolic > 139 ? "alert" : "ok"}
                                        date="Anterior"
                                    />
                                )}
                            </div>
                        )}
                    </div>

                    {/* Quick stats */}
                    <div
                        style={{ background: "#462D77", borderRadius: 16, padding: "16px" }}
                    >
                        <h3
                            style={{
                                fontSize: 13,
                                fontWeight: 700,
                                color: "rgba(255,255,255,0.7)",
                                margin: "0 0 12px",
                            }}
                        >
                            Resumo geral
                        </h3>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 10,
                            }}
                        >
                            {[
                                {
                                    label: "Relatórios na semana",
                                    value: String((overview?.dailyReports ?? []).length),
                                },
                                {
                                    label: "Medicamentos ativos",
                                    value: String((overview?.medications ?? []).length),
                                },
                                {
                                    label: "Medições registradas",
                                    value: String(measurements.length),
                                },
                                {
                                    label: "Equipe de cuidado",
                                    value: String((overview?.careTeam ?? []).length),
                                },
                            ].map((s) => (
                                <div
                                    key={s.label}
                                    style={{
                                        background: "rgba(255,255,255,0.1)",
                                        borderRadius: 10,
                                        padding: "10px 12px",
                                    }}
                                >
                                    <p
                                        style={{
                                            fontSize: 18,
                                            fontWeight: 800,
                                            color: "#fff",
                                            margin: 0,
                                        }}
                                    >
                                        {s.value}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: "rgba(255,255,255,0.65)",
                                            margin: "2px 0 0",
                                        }}
                                    >
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={() => onNavigate("history")}
                            style={{
                                width: "100%",
                                marginTop: 12,
                                background: "rgba(255,255,255,0.15)",
                                border: "none",
                                borderRadius: 10,
                                padding: "10px",
                                cursor: "pointer",
                                color: "#fff",
                                fontSize: 13,
                                fontWeight: 700,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 6,
                            }}
                        >
                            <TrendingUp size={14} /> Ver gráficos completos
                        </button>
                    </div>

                    {/* Alerts */}
                    {latest && (latest.systolic > 139 || latest.glucose > 139) && (
                        <div
                            style={{
                                background: "#FFF3E8",
                                borderRadius: 16,
                                border: "1.5px solid #F4C4B7",
                                padding: "14px 16px",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    marginBottom: 6,
                                }}
                            >
                                <AlertCircle size={16} color="#8A4B0F" />
                                <h3
                                    style={{
                                        fontSize: 13,
                                        fontWeight: 800,
                                        color: "#8A4B0F",
                                        margin: 0,
                                    }}
                                >
                                    Atenção
                                </h3>
                            </div>
                            <p
                                style={{
                                    fontSize: 13,
                                    color: "#8A4B0F",
                                    lineHeight: 1.5,
                                    margin: 0,
                                }}
                            >
                                Há medições recentes acima da faixa de referência. Monitore os
                                próximos registros.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

function KpiCard({ label, value, sub, color, bg, icon: Icon, progress }) {
    return (
        <div
            style={{
                background: "#fff",
                borderRadius: 14,
                border: "1.5px solid #E4DDF0",
                padding: "16px",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    marginBottom: 8,
                }}
            >
                <div
                    style={{
                        width: 36,
                        height: 36,
                        borderRadius: 9,
                        background: bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Icon size={18} color={color} />
                </div>
            </div>
            <p
                style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: "#11134C",
                    lineHeight: 1,
                    fontFamily: "'DM Mono', monospace",
                    margin: 0,
                }}
            >
                {value}
            </p>
            <p
                style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#11134C",
                    margin: "6px 0 0",
                }}
            >
                {label}
            </p>
            <p style={{ fontSize: 11, color: "#55507A", margin: "2px 0 0" }}>{sub}</p>
            {progress !== undefined && (
                <div
                    style={{
                        marginTop: 10,
                        background: "#E4DDF0",
                        borderRadius: 99,
                        height: 4,
                    }}
                >
                    <div
                        style={{
                            background: color,
                            height: 4,
                            borderRadius: 99,
                            width: `${progress}%`,
                        }}
                    />
                </div>
            )}
        </div>
    )
}

function MeasurementRow({ label, value, status, date }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
                style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: status === "ok" ? "#2E7D5B" : "#8A4B0F",
                    flexShrink: 0,
                }}
            />
            <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#55507A", margin: 0 }}>
                    {label}
                </p>
                <p
                    style={{
                        fontSize: 15,
                        fontWeight: 800,
                        color: "#11134C",
                        fontFamily: "'DM Mono', monospace",
                        margin: "2px 0 0",
                    }}
                >
                    {value}
                </p>
            </div>
            <span style={{ fontSize: 11, color: "#55507A" }}>{date}</span>
        </div>
    )
}