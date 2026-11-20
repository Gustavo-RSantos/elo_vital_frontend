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
import {
  todayReminders,
  measurementHistory,
} from "../../data/staticData.js"

export default function PainelDoDia({ patient, onNavigate }) {
  const done = todayReminders.filter((r) => r.status === "done").length
  const pending = todayReminders.filter((r) => r.status === "pending").length
  const total = todayReminders.length
  const progress = Math.round((done / total) * 100)

  const latest = measurementHistory[measurementHistory.length - 1]
  const prev = measurementHistory[measurementHistory.length - 2]

  const bpTrend = latest.systolic - prev.systolic
  const glucTrend = latest.glucose - prev.glucose

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Page header */}
      <div style={{ marginBottom: 24 }}>
        <div className="flex items-center gap-3 mb-1">
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "#462D77",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <User size={20} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#11134C" }}>
              {patient.name}
            </h1>
            <p style={{ fontSize: 13, color: "#55507A" }}>
              {patient.age} anos · Painel de hoje —{" "}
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
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 24,
        }}
      >
        <KpiCard
          label="Remédios tomados"
          value={`${done}/${total}`}
          sub={`${progress}% do dia`}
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
          value={`${latest.systolic}/${latest.diastolic}`}
          sub={`mmHg · ${bpTrend >= 0 ? "+" : ""}${bpTrend} vs ontem`}
          color={latest.systolic > 139 ? "#8A4B0F" : "#2E7D5B"}
          bg={latest.systolic > 139 ? "#FFF3E8" : "#F1EDF8"}
          icon={Activity}
        />
        <KpiCard
          label="Glicemia"
          value={String(latest.glucose)}
          sub={`mg/dL · ${glucTrend >= 0 ? "+" : ""}${glucTrend} vs ontem`}
          color={latest.glucose > 139 ? "#8A4B0F" : "#2E7D5B"}
          bg={latest.glucose > 139 ? "#FFF3E8" : "#F1EDF8"}
          icon={Droplets}
        />
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}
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
            <h2 style={{ fontSize: 15, fontWeight: 800, color: "#11134C" }}>
              Rotina de hoje
            </h2>
            <button
              onClick={() => onNavigate("daily-report")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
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
            style={{ padding: "12px 20px", borderBottom: "1px solid #E4DDF0" }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span style={{ fontSize: 12, fontWeight: 700, color: "#55507A" }}>
                Progresso
              </span>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#462D77" }}>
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

          <div style={{ maxHeight: 400, overflowY: "auto" }}>
            {todayReminders.map((r) => {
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
              const color = typeColors[r.type]

              return (
                <div
                  key={r.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 20px",
                    borderBottom: "1px solid #FBF9FD",
                    borderLeft: `5px solid ${color}`,
                    background: isDone ? "#FBF9FD" : "#fff",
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
                      }}
                    >
                      {r.label}
                    </p>
                    <p style={{ fontSize: 12, color: "#55507A" }}>
                      {r.time} · {typeLabels[r.type]}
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
              <h2 style={{ fontSize: 14, fontWeight: 800, color: "#11134C" }}>
                Últimas medições
              </h2>
              <button
                onClick={() => onNavigate("history")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#462D77",
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                Histórico <ExternalLink size={12} />
              </button>
            </div>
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
                date="Hoje"
              />
              <MeasurementRow
                label="Glicemia"
                value={`${latest.glucose} mg/dL`}
                status={latest.glucose > 139 ? "alert" : "ok"}
                date="Hoje"
              />
              <MeasurementRow
                label="Pressão ontem"
                value={`${prev.systolic}/${prev.diastolic} mmHg`}
                status={prev.systolic > 139 ? "alert" : "ok"}
                date="Ontem"
              />
            </div>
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
                marginBottom: 12,
              }}
            >
              Semana passada
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {[
                { label: "Dias completos", value: "5/7" },
                { label: "Doses tomadas", value: "41/49" },
                { label: "Medições feitas", value: "12/14" },
                { label: "Lembretes água", value: "28/35" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    padding: "10px 12px",
                  }}
                >
                  <p style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>
                    {s.value}
                  </p>
                  <p
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.65)",
                      marginTop: 2,
                    }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
            <button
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
          <div
            style={{
              background: "#FFF3E8",
              borderRadius: 16,
              border: "1.5px solid #F4C4B7",
              padding: "14px 16px",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle size={16} color="#8A4B0F" />
              <h3 style={{ fontSize: 13, fontWeight: 800, color: "#8A4B0F" }}>
                Atenção
              </h3>
            </div>
            <p style={{ fontSize: 13, color: "#8A4B0F", lineHeight: 1.5 }}>
              Pressão de 28/set estava acima de 140. Monitore os próximos
              registros.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function KpiCard({
  label,
  value,
  sub,
  color,
  bg,
  icon: Icon,
  progress,
}) {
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
      <div className="flex items-start justify-between mb-2">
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
        }}
      >
        {value}
      </p>
      <p
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: "#11134C",
          marginTop: 4,
        }}
      >
        {label}
      </p>
      <p style={{ fontSize: 11, color: "#55507A", marginTop: 2 }}>{sub}</p>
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

function MeasurementRow({
  label,
  value,
  status,
  date,
}) {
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
        <p style={{ fontSize: 12, fontWeight: 700, color: "#55507A" }}>
          {label}
        </p>
        <p
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: "#11134C",
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {value}
        </p>
      </div>
      <span style={{ fontSize: 11, color: "#55507A" }}>{date}</span>
    </div>
  )
}
