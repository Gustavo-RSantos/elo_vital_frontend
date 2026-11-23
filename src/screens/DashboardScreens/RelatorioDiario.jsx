import { useEffect, useState } from "react"
import {
    CheckCircle2,
    XCircle,
    Clock,
    ChevronLeft,
    ChevronRight,
    Download,
    ClipboardList,
} from "lucide-react"

import { exportDailyReportDocument } from "../../utils/exportDocuments.js";

export default function RelatorioDiario({ patient, overview }) {
    const dailyReports = overview?.dailyReports ?? []
    const todayReminders = overview?.reminders ?? []

    const [selectedDate, setSelectedDate] = useState(
        dailyReports[0]?.date ?? "",
    )

    useEffect(() => {
        if (
            dailyReports.length > 0 &&
            !dailyReports.some((r) => r.date === selectedDate)
        ) {
            setSelectedDate(dailyReports[0].date)
        }
    }, [dailyReports, selectedDate])

    if (dailyReports.length === 0) {
        return (
            <div style={{ maxWidth: 960 }}>
                <div style={{ marginBottom: 20 }}>
                    <h1
                        style={{
                            fontSize: 22,
                            fontWeight: 800,
                            color: "#11134C",
                            margin: 0,
                        }}
                    >
                        Relatório Diário
                    </h1>
                    <p style={{ fontSize: 13, color: "#55507A", margin: "4px 0 0" }}>
                        {patient?.name || "Paciente"}
                    </p>
                </div>

                <div
                    style={{
                        background: "#fff",
                        borderRadius: 16,
                        border: "1.5px solid #E4DDF0",
                        padding: "48px 24px",
                        textAlign: "center",
                    }}
                >
                    <ClipboardList
                        size={32}
                        color="#998DC4"
                        style={{ margin: "0 auto 12px" }}
                    />
                    <h2
                        style={{
                            fontSize: 16,
                            fontWeight: 800,
                            color: "#11134C",
                            margin: 0,
                        }}
                    >
                        Nenhum relatório diário encontrado
                    </h2>
                    <p style={{ fontSize: 13, color: "#55507A", margin: "6px 0 0" }}>
                        Os registros diários de adesão e atividades aparecerão aqui assim
                        que estiverem disponíveis na API.
                    </p>
                </div>
            </div>
        )
    }

    const report =
        dailyReports.find((r) => r.date === selectedDate) || dailyReports[0]
    const isToday = report.date === dailyReports[0].date
    const currentIdx = Math.max(
        0,
        dailyReports.findIndex((r) => r.date === report.date),
    )

    const progressPct =
        report.total > 0 ? Math.round((report.done / report.total) * 100) : 0

    return (
        <div style={{ maxWidth: 960 }}>
            <div style={{ marginBottom: 20 }}>
                <h1
                    style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: "#11134C",
                        margin: 0,
                    }}
                >
                    Relatório Diário
                </h1>
                <p style={{ fontSize: 13, color: "#55507A", margin: "4px 0 0" }}>
                    {patient?.name || "Paciente"}
                </p>
            </div>

            {/* Date nav - linha única */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                    marginBottom: 24,
                    flexWrap: "nowrap",
                    overflowX: "auto",
                    paddingBottom: 4,
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexShrink: 0,
                    }}
                >
                    <button
                        type="button"
                        onClick={() =>
                            currentIdx > 0 &&
                            setSelectedDate(dailyReports[currentIdx - 1].date)
                        }
                        disabled={currentIdx <= 0}
                        aria-label="Dia seguinte"
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 9,
                            background: "#fff",
                            border: "1.5px solid #E4DDF0",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: currentIdx <= 0 ? "not-allowed" : "pointer",
                            opacity: currentIdx <= 0 ? 0.4 : 1,
                            flexShrink: 0,
                        }}
                    >
                        <ChevronLeft size={16} color="#11134C" />
                    </button>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 8,
                            flexWrap: "nowrap",
                        }}
                    >
                        {dailyReports.map((r, i) => {
                            const isSelected = report.date === r.date
                            return (
                                <button
                                    type="button"
                                    key={r.date}
                                    onClick={() => setSelectedDate(r.date)}
                                    style={{
                                        padding: "8px 14px",
                                        borderRadius: 10,
                                        border: `1.5px solid ${
                                            isSelected ? "#462D77" : "#E4DDF0"
                                        }`,
                                        background: isSelected ? "#462D77" : "#fff",
                                        cursor: "pointer",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 4,
                                        whiteSpace: "nowrap",
                                        flexShrink: 0,
                                        transition: "all 0.15s",
                                    }}
                                >
                  <span
                      style={{
                          fontSize: 12,
                          fontWeight: 800,
                          lineHeight: 1.2,
                          color: isSelected ? "#fff" : "#11134C",
                      }}
                  >
                    {i === 0
                        ? "Hoje"
                        : new Date(r.date).toLocaleDateString("pt-BR", {
                            day: "numeric",
                            month: "short",
                        })}
                  </span>

                                    <div
                                        style={{
                                            display: "flex",
                                            flexDirection: "row",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 4,
                                        }}
                                    >
                                        {Array.from({ length: Math.min(r.done, 5) }).map((_, j) => (
                                            <span
                                                key={`done-${j}`}
                                                style={{
                                                    width: 5,
                                                    height: 5,
                                                    borderRadius: "50%",
                                                    display: "inline-block",
                                                    background: isSelected
                                                        ? "rgba(255,255,255,0.75)"
                                                        : "#2E7D5B",
                                                }}
                                            />
                                        ))}
                                        {Array.from({ length: Math.min(r.missed, 3) }).map((_, j) => (
                                            <span
                                                key={`missed-${j}`}
                                                style={{
                                                    width: 5,
                                                    height: 5,
                                                    borderRadius: "50%",
                                                    display: "inline-block",
                                                    background: isSelected
                                                        ? "rgba(255,255,255,0.5)"
                                                        : "#8A4B0F",
                                                }}
                                            />
                                        ))}
                                    </div>
                                </button>
                            )
                        })}
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            currentIdx < dailyReports.length - 1 &&
                            setSelectedDate(dailyReports[currentIdx + 1].date)
                        }
                        disabled={currentIdx >= dailyReports.length - 1}
                        aria-label="Dia anterior"
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 9,
                            background: "#fff",
                            border: "1.5px solid #E4DDF0",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor:
                                currentIdx >= dailyReports.length - 1
                                    ? "not-allowed"
                                    : "pointer",
                            opacity: currentIdx >= dailyReports.length - 1 ? 0.4 : 1,
                            flexShrink: 0,
                        }}
                    >
                        <ChevronRight size={16} color="#11134C" />
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() =>
                        exportDailyReportDocument({
                            patient,
                            report,
                            activities: todayReminders,
                            isToday,
                        })
                    }
                    style={{
                        marginLeft: 20,
                        padding: "9px 18px",
                        background: "#C93851",
                        borderRadius: 10,
                        border: "none",
                        color: "#fff",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                    }}
                >
                    <Download size={15} />
                    Exportar este dia
                </button>
            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1fr) 280px",
                    gap: 20,
                }}
            >
                {/* Main list */}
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
                            gap: 10,
                        }}
                    >
                        <div>
                            <h2
                                style={{
                                    fontSize: 15,
                                    fontWeight: 800,
                                    color: "#11134C",
                                    margin: 0,
                                }}
                            >
                                {isToday
                                    ? "Hoje"
                                    : new Date(report.date).toLocaleDateString("pt-BR", {
                                        weekday: "long",
                                        day: "numeric",
                                        month: "long",
                                    })}
                            </h2>
                            <p style={{ fontSize: 12, color: "#55507A", margin: "2px 0 0" }}>
                                {report.done} de {report.total} concluídos
                                {report.missed > 0 && ` · ${report.missed} não realizados`}
                            </p>
                        </div>
                        <div
                            style={{
                                marginLeft: "auto",
                                padding: "6px 14px",
                                borderRadius: 99,
                                background: report.missed === 0 ? "#F1EDF8" : "#FFF3E8",
                                color: report.missed === 0 ? "#2E7D5B" : "#8A4B0F",
                                fontSize: 13,
                                fontWeight: 800,
                            }}
                        >
                            {report.missed === 0
                                ? "Dia completo ✓"
                                : `${report.missed} pendências`}
                        </div>
                    </div>

                    {/* Progress bar */}
                    <div
                        style={{ padding: "12px 20px", borderBottom: "1px solid #FBF9FD" }}
                    >
                        <div style={{ background: "#E4DDF0", borderRadius: 99, height: 8 }}>
                            <div
                                style={{
                                    background: report.missed === 0 ? "#2E7D5B" : "#462D77",
                                    height: 8,
                                    borderRadius: 99,
                                    width: `${progressPct}%`,
                                }}
                            />
                        </div>
                    </div>

                    {/* Reminders */}
                    {todayReminders.length === 0 ? (
                        <div
                            style={{
                                padding: "32px 20px",
                                textAlign: "center",
                                color: "#55507A",
                                fontSize: 13,
                            }}
                        >
                            Nenhuma atividade detalhada para esta data.
                        </div>
                    ) : (
                        todayReminders.map((r) => {
                            const isActuallyDone = isToday
                                ? r.status === "done"
                                : report.missed === 0
                                    ? true
                                    : r.status === "done"
                            const isMissed = !isActuallyDone && !isToday

                            const typeLabels = {
                                medication: "Remédio",
                                water: "Água",
                                measurement: "Medição",
                                exercise: "Exercício",
                            }
                            const typeColors = {
                                medication: "#462D77",
                                water: "#998DC4",
                                measurement: "#F46473",
                                exercise: "#FDA065",
                            }

                            return (
                                <div
                                    key={r.id}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 14,
                                        padding: "14px 20px",
                                        borderBottom: "1px solid #FBF9FD",
                                        borderLeft: `5px solid ${typeColors[r.type] || "#462D77"}`,
                                        background: isActuallyDone
                                            ? "#FBF9FD"
                                            : isMissed
                                                ? "#FFF3E8"
                                                : "#fff",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: 9,
                                            background: isActuallyDone
                                                ? "#F1EDF8"
                                                : isMissed
                                                    ? "#FFF3E8"
                                                    : "#FBF9FD",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        {isActuallyDone ? (
                                            <CheckCircle2 size={18} color="#2E7D5B" />
                                        ) : isMissed ? (
                                            <XCircle size={18} color="#C93851" />
                                        ) : (
                                            <Clock size={18} color="#55507A" />
                                        )}
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <p
                                            style={{
                                                fontSize: 14,
                                                fontWeight: 700,
                                                color: isActuallyDone
                                                    ? "#462D77"
                                                    : isMissed
                                                        ? "#C93851"
                                                        : "#11134C",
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
                                            {isActuallyDone &&
                                                !isToday &&
                                                " · Realizado às " + r.time}
                                        </p>
                                    </div>

                                    <span
                                        style={{
                                            fontSize: 12,
                                            fontWeight: 700,
                                            padding: "4px 12px",
                                            borderRadius: 99,
                                            background: isActuallyDone
                                                ? "#F1EDF8"
                                                : isMissed
                                                    ? "#FFF3E8"
                                                    : "#FBF9FD",
                                            color: isActuallyDone
                                                ? "#2E7D5B"
                                                : isMissed
                                                    ? "#C93851"
                                                    : "#55507A",
                                        }}
                                    >
                    {isActuallyDone
                        ? "Realizado"
                        : isMissed
                            ? "Não feito"
                            : "Pendente"}
                  </span>
                                </div>
                            )
                        })
                    )}
                </div>

                {/* Side stats */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {/* Summary */}
                    <div
                        style={{
                            background: "#fff",
                            borderRadius: 16,
                            border: "1.5px solid #E4DDF0",
                            padding: "16px",
                        }}
                    >
                        <h3
                            style={{
                                fontSize: 13,
                                fontWeight: 800,
                                color: "#11134C",
                                margin: "0 0 12px",
                            }}
                        >
                            Resumo do dia
                        </h3>
                        {[
                            { label: "Concluídos", done: report.done, total: report.total, color: "#2E7D5B" },
                            { label: "Pendentes", done: report.pending, total: report.total, color: "#462D77" },
                            { label: "Não realizados", done: report.missed, total: report.total, color: "#C93851" },
                        ].map((cat) => {
                            const catPct =
                                cat.total > 0 ? Math.round((cat.done / cat.total) * 100) : 0
                            return (
                                <div key={cat.label} style={{ marginBottom: 10 }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            marginBottom: 4,
                                        }}
                                    >
                    <span
                        style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#55507A",
                        }}
                    >
                      {cat.label}
                    </span>
                                        <span
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 800,
                                                color: "#11134C",
                                                fontFamily: "'DM Mono', monospace",
                                            }}
                                        >
                      {cat.done}/{cat.total}
                    </span>
                                    </div>
                                    <div
                                        style={{
                                            background: "#E4DDF0",
                                            borderRadius: 99,
                                            height: 6,
                                        }}
                                    >
                                        <div
                                            style={{
                                                background: cat.color,
                                                height: 6,
                                                borderRadius: 99,
                                                width: `${catPct}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Weekly */}
                    <div
                        style={{ background: "#11134C", borderRadius: 16, padding: "16px" }}
                    >
                        <h3
                            style={{
                                fontSize: 13,
                                fontWeight: 700,
                                color: "rgba(255,255,255,0.7)",
                                margin: "0 0 12px",
                            }}
                        >
                            Semana: taxa de adesão
                        </h3>
                        {dailyReports.map((r, i) => {
                            const pct =
                                r.total > 0 ? Math.round((r.done / r.total) * 100) : 0
                            return (
                                <div
                                    key={r.date}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        marginBottom: 6,
                                    }}
                                >
                  <span
                      style={{
                          fontSize: 11,
                          color: "rgba(255,255,255,0.5)",
                          width: 42,
                          flexShrink: 0,
                      }}
                  >
                    {i === 0
                        ? "Hoje"
                        : new Date(r.date).toLocaleDateString("pt-BR", {
                            day: "numeric",
                            month: "short",
                        })}
                  </span>
                                    <div
                                        style={{
                                            flex: 1,
                                            background: "rgba(255,255,255,0.1)",
                                            borderRadius: 99,
                                            height: 8,
                                        }}
                                    >
                                        <div
                                            style={{
                                                background:
                                                    pct === 100
                                                        ? "#462D77"
                                                        : pct >= 70
                                                            ? "#C7E6D8"
                                                            : "#C93851",
                                                height: 8,
                                                borderRadius: 99,
                                                width: `${pct}%`,
                                            }}
                                        />
                                    </div>
                                    <span
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 800,
                                            color: "#fff",
                                            width: 32,
                                            textAlign: "right",
                                            fontFamily: "'DM Mono', monospace",
                                        }}
                                    >
                    {pct}%
                  </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}