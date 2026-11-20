import { useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  BarChart,
  Bar,
} from "recharts"
import { measurementHistory } from "../../data/staticData.js"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Activity,
  Droplets,
  Download,
} from "lucide-react"

export default function Historico({ patient }) {
  const [period, setPeriod] = useState("30d")
  const [view, setView] = useState("both")

  const data = measurementHistory.map((m) => ({
    ...m,
    dateLabel: new Date(m.date).toLocaleDateString("pt-BR", {
      day: "numeric",
      month: "short",
    }),
  }))

  const filtered =
    period === "7d" ? data.slice(-7) : period === "30d" ? data.slice(-13) : data

  const latest = measurementHistory[measurementHistory.length - 1]
  const prev = measurementHistory[measurementHistory.length - 2]
  const avgSystolic = Math.round(
    filtered.reduce((a, b) => a + (b.systolic || 0), 0) / filtered.length,
  )
  const avgGlucose = Math.round(
    filtered.reduce((a, b) => a + (b.glucose || 0), 0) / filtered.length,
  )

  const sysDiff = latest.systolic - prev.systolic
  const glucDiff = latest.glucose - prev.glucose

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#11134C" }}>
          Histórico de saúde
        </h1>
        <p style={{ fontSize: 13, color: "#55507A", marginTop: 2 }}>
          {patient.name} · gráficos prontos para consulta médica
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div
          style={{
            display: "flex",
            background: "#fff",
            borderRadius: 10,
            border: "1.5px solid #E4DDF0",
            padding: 3,
          }}
        >
          {["7d", "30d", "all"].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: "8px 16px",
                borderRadius: 7,
                border: "none",
                background: period === p ? "#462D77" : "transparent",
                color: period === p ? "#fff" : "#55507A",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {p === "7d"
                ? "Últimos 7 dias"
                : p === "30d"
                  ? "Últimos 30 dias"
                  : "Todo o período"}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            background: "#fff",
            borderRadius: 10,
            border: "1.5px solid #E4DDF0",
            padding: 3,
          }}
        >
          {[
            { id: "both", label: "Ambos" },
            { id: "pressure", label: "Pressão" },
            { id: "glucose", label: "Glicemia" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              style={{
                padding: "8px 16px",
                borderRadius: 7,
                border: "none",
                background: view === id ? "#11134C" : "transparent",
                color: view === id ? "#fff" : "#55507A",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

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
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Download size={15} />
          Exportar PDF
        </button>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          {
            label: "Pressão média",
            value: `${avgSystolic} mmHg`,
            icon: Activity,
            color: "#462D77",
            diff: sysDiff,
            sub: "sistólica",
          },
          {
            label: "Glicemia média",
            value: `${avgGlucose} mg/dL`,
            icon: Droplets,
            color: "#C93851",
            diff: glucDiff,
            sub: "no período",
          },
          {
            label: "Medições registradas",
            value: String(filtered.length),
            icon: Activity,
            color: "#AC6ABA",
            diff: 0,
            sub: "no período",
          },
          {
            label: "Dias acima do limite",
            value: String(filtered.filter((m) => m.systolic > 139).length),
            icon: Activity,
            color: "#8A4B0F",
            diff: 0,
            sub: "sistólica > 140",
          },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: "#fff",
              borderRadius: 12,
              border: "1.5px solid #E4DDF0",
              padding: "14px",
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#55507A",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: 6,
              }}
            >
              {s.label}
            </p>
            <p
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#11134C",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              {s.value}
            </p>
            <div className="flex items-center gap-1 mt-1">
              {s.diff !== 0 ? (
                s.diff > 0 ? (
                  <TrendingUp size={12} color="#8A4B0F" />
                ) : (
                  <TrendingDown size={12} color="#2E7D5B" />
                )
              ) : (
                <Minus size={12} color="#55507A" />
              )}
              <span style={{ fontSize: 11, color: "#55507A" }}>{s.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pressure chart */}
      {(view === "pressure" || view === "both") && (
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            border: "1.5px solid #E4DDF0",
            padding: 20,
            marginBottom: 16,
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity size={16} color="#462D77" />
            <h2 style={{ fontSize: 15, fontWeight: 800, color: "#11134C" }}>
              Pressão Arterial
            </h2>
            <span
              style={{ marginLeft: "auto", fontSize: 12, color: "#55507A" }}
            >
              Normal: &lt; 120/80 · Controlada: &lt; 140/90
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={filtered}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E4DDF0" />
              <XAxis
                dataKey="dateLabel"
                tick={{ fontSize: 11, fill: "#55507A" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[60, 180]}
                tick={{
                  fontSize: 11,
                  fill: "#55507A",
                  fontFamily: "'DM Mono', monospace",
                }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#11134C",
                  border: "none",
                  borderRadius: 10,
                  color: "#fff",
                  fontSize: 12,
                  fontFamily: "'Nunito', sans-serif",
                }}
                labelStyle={{ color: "rgba(255,255,255,0.7)" }}
              />
              <Legend wrapperStyle={{ fontSize: 12, color: "#55507A" }} />
              <ReferenceLine
                y={140}
                stroke="#8A4B0F"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={{ value: "Limite 140", fill: "#8A4B0F", fontSize: 10 }}
              />
              <ReferenceLine
                y={90}
                stroke="#F4C4B7"
                strokeDasharray="4 4"
                strokeWidth={1}
              />
              <Line
                type="monotone"
                dataKey="systolic"
                name="Sistólica"
                stroke="#462D77"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#462D77" }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                name="Diastólica"
                stroke="#C7E6D8"
                strokeWidth={2}
                dot={{ r: 3, fill: "#C7E6D8" }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Glucose chart */}
      {(view === "glucose" || view === "both") && (
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            border: "1.5px solid #E4DDF0",
            padding: 20,
            marginBottom: 16,
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Droplets size={16} color="#C93851" />
            <h2 style={{ fontSize: 15, fontWeight: 800, color: "#11134C" }}>
              Glicemia
            </h2>
            <span
              style={{ marginLeft: "auto", fontSize: 12, color: "#55507A" }}
            >
              Em jejum: 70–99 · Após refeição: &lt; 140
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={filtered}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E4DDF0" />
              <XAxis
                dataKey="dateLabel"
                tick={{ fontSize: 11, fill: "#55507A" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[60, 200]}
                tick={{
                  fontSize: 11,
                  fill: "#55507A",
                  fontFamily: "'DM Mono', monospace",
                }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#11134C",
                  border: "none",
                  borderRadius: 10,
                  color: "#fff",
                  fontSize: 12,
                  fontFamily: "'Nunito', sans-serif",
                }}
                labelStyle={{ color: "rgba(255,255,255,0.7)" }}
              />
              <ReferenceLine
                y={140}
                stroke="#8A4B0F"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={{ value: "Limite 140", fill: "#8A4B0F", fontSize: 10 }}
              />
              <ReferenceLine
                y={99}
                stroke="#C7E6D8"
                strokeDasharray="4 4"
                strokeWidth={1}
              />
              <Bar
                dataKey="glucose"
                name="Glicemia"
                fill="#C93851"
                radius={[4, 4, 0, 0]}
                opacity={0.85}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Table */}
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          border: "1.5px solid #E4DDF0",
          overflow: "hidden",
        }}
      >
        <div
          style={{ padding: "14px 20px", borderBottom: "1px solid #E4DDF0" }}
        >
          <h2 style={{ fontSize: 14, fontWeight: 800, color: "#11134C" }}>
            Registros detalhados
          </h2>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#FBF9FD" }}>
                {[
                  "Data",
                  "Sistólica",
                  "Diastólica",
                  "Pressão",
                  "Glicemia",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 20px",
                      textAlign: "left",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#55507A",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      borderBottom: "1px solid #E4DDF0",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...filtered].reverse().map((m) => {
                const bpOk = m.systolic < 140 && m.diastolic < 90
                const glucOk = m.glucose < 140
                return (
                  <tr
                    key={m.date}
                    style={{ borderBottom: "1px solid #FBF9FD" }}
                  >
                    <td
                      style={{
                        padding: "10px 20px",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#11134C",
                      }}
                    >
                      {new Date(m.date).toLocaleDateString("pt-BR")}
                    </td>
                    <td
                      style={{
                        padding: "10px 20px",
                        fontSize: 14,
                        fontWeight: 800,
                        color: "#11134C",
                        fontFamily: "'DM Mono', monospace",
                      }}
                    >
                      {m.systolic}
                    </td>
                    <td
                      style={{
                        padding: "10px 20px",
                        fontSize: 14,
                        fontWeight: 800,
                        color: "#11134C",
                        fontFamily: "'DM Mono', monospace",
                      }}
                    >
                      {m.diastolic}
                    </td>
                    <td
                      style={{
                        padding: "10px 20px",
                        fontSize: 13,
                        fontWeight: 700,
                        color: bpOk ? "#2E7D5B" : "#8A4B0F",
                      }}
                    >
                      {m.systolic}/{m.diastolic} {!bpOk && "⚠"}
                    </td>
                    <td
                      style={{
                        padding: "10px 20px",
                        fontSize: 13,
                        fontWeight: 700,
                        color: glucOk ? "#2E7D5B" : "#8A4B0F",
                        fontFamily: "'DM Mono', monospace",
                      }}
                    >
                      {m.glucose} mg/dL {!glucOk && "⚠"}
                    </td>
                    <td style={{ padding: "10px 20px" }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: "3px 10px",
                          borderRadius: 99,
                          background: bpOk && glucOk ? "#F1EDF8" : "#FFF3E8",
                          color: bpOk && glucOk ? "#2E7D5B" : "#8A4B0F",
                        }}
                      >
                        {bpOk && glucOk ? "Normal" : "Atenção"}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
