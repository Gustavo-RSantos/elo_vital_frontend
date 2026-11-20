import {
  CheckCircle2,
  XCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react"
import { dailyReports, todayReminders } from "../../data/staticData.js"
import { useState } from "react"

export default function RelatorioDiario({ patient }) {
  const [selectedDate, setSelectedDate] = useState(dailyReports[0].date)

  const report =
    dailyReports.find((r) => r.date === selectedDate) || dailyReports[0]
  const isToday = selectedDate === dailyReports[0].date

  const currentIdx = dailyReports.findIndex((r) => r.date === selectedDate)

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#11134C" }}>
          Relatório Diário
        </h1>
        <p style={{ fontSize: 13, color: "#55507A", marginTop: 2 }}>
          {patient.name}
        </p>
      </div>

      {/* Date nav */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() =>
            currentIdx < dailyReports.length + 1 &&
            setSelectedDate(dailyReports[currentIdx - 1].date)
          }
          disabled={currentIdx >= dailyReports.length - 1}
          style={{
            width: 36,
            height: 36,
            borderRadius: 9,
            background: "#fff",
            border: "1.5px solid #E4DDF0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            opacity: currentIdx >= dailyReports.length - 1 ? 0.4 : 1,
          }}
        >
          <ChevronLeft size={16} color="#11134C" />
        </button>

        <div style={{ display: "flex", gap: 8 }}>
          {dailyReports.map((r, i) => (
            <button
              key={r.date}
              onClick={() => setSelectedDate(r.date)}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                border: `1.5px solid ${
                  selectedDate === r.date ? "#462D77" : "#E4DDF0"
                }`,
                background: selectedDate === r.date ? "#462D77" : "#fff",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: selectedDate === r.date ? "#fff" : "#11134C",
                }}
              >
                {i === 0
                  ? "Hoje"
                  : new Date(r.date).toLocaleDateString("pt-BR", {
                      day: "numeric",
                      month: "short",
                    })}
              </p>
              <div className="flex gap-1 mt-1 justify-center">
                {Array.from({ length: Math.min(r.done, 5) }).map((_, j) => (
                  <div
                    key={j}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background:
                        selectedDate === r.date
                          ? "rgba(255,255,255,0.7)"
                          : "#2E7D5B",
                    }}
                  />
                ))}
                {Array.from({ length: Math.min(r.missed, 3) }).map((_, j) => (
                  <div
                    key={j}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background:
                        selectedDate === r.date
                          ? "rgba(255,255,255,0.5)"
                          : "#8A4B0F",
                    }}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() =>
            currentIdx > 0 && setSelectedDate(dailyReports[currentIdx + 1].date)
          }
          disabled={currentIdx <= 0}
          style={{
            width: 36,
            height: 36,
            borderRadius: 9,
            background: "#fff",
            border: "1.5px solid #E4DDF0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            opacity: currentIdx <= 0 ? 0.4 : 1,
          }}
        >
          <ChevronRight size={16} color="#11134C" />
        </button>

        <button
          style={{
            marginLeft: "auto",
            padding: "8px 16px",
            background: "#C93851",
            borderRadius: 10,
            border: "none",
            color: "#fff",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <Download
            size={15}
            style={{
              display: "inline",
              marginRight: 7,
              verticalAlign: "middle",
            }}
          />
          Exportar este dia
        </button>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}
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
              <h2 style={{ fontSize: 15, fontWeight: 800, color: "#11134C" }}>
                {isToday
                  ? "Hoje"
                  : new Date(selectedDate).toLocaleDateString("pt-BR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    })}
              </h2>
              <p style={{ fontSize: 12, color: "#55507A", marginTop: 1 }}>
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
                  width: `${Math.round((report.done / report.total) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Reminders */}
          {todayReminders.map((r) => {
            const isActuallyDone = isToday
              ? r.status === "done"
              : selectedDate === "2026-09-27"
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
                  borderLeft: `5px solid ${typeColors[r.type]}`,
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
                    }}
                  >
                    {r.label}
                  </p>
                  <p style={{ fontSize: 12, color: "#55507A", marginTop: 2 }}>
                    {r.time} · {typeLabels[r.type]}
                    {isActuallyDone && !isToday && " · Realizado às " + r.time}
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
          })}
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
                marginBottom: 12,
              }}
            >
              Resumo do dia
            </h3>
            {[
              { label: "Remédios", done: 3, total: 4, color: "#462D77" },
              {
                label: "Água",
                done: isToday ? 2 : 4,
                total: 5,
                color: "#4F4694",
              },
              {
                label: "Medições",
                done: isToday ? 0 : 2,
                total: 2,
                color: "#C93851",
              },
            ].map((cat) => (
              <div key={cat.label} style={{ marginBottom: 10 }}>
                <div className="flex items-center justify-between mb-1">
                  <span
                    style={{ fontSize: 12, fontWeight: 700, color: "#55507A" }}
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
                  style={{ background: "#E4DDF0", borderRadius: 99, height: 6 }}
                >
                  <div
                    style={{
                      background: cat.color,
                      height: 6,
                      borderRadius: 99,
                      width: `${(cat.done / cat.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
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
                marginBottom: 12,
              }}
            >
              Semana: taxa de adesão
            </h3>
            {dailyReports.map((r, i) => {
              const pct = Math.round((r.done / r.total) * 100)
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
