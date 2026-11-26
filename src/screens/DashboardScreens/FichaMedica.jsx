import {
    Heart,
    AlertTriangle,
    Pill,
    Phone,
    User,
    Printer,
    Download,
    X,
} from "lucide-react"
import BrandLogo from "../../components/ui/BrandLogo.jsx"
import { useState } from "react"
import { Plus } from "lucide-react"
import { usePatientData } from "../../context/PatientContext.jsx"
import { exportMedicalFileDocument } from "../../utils/exportDocuments.js"

export default function FichaMedica({ patient, overview }) {
    const { addPatientAllergy, addPatientMedication } = usePatientData()
    const [newMed, setNewMed] = useState({ name: "", dosage: "", doctor: "", times: [""] })
    const [savingMed, setSavingMed] = useState(false)
    const [medError, setMedError] = useState("")
    const [newAllergy, setNewAllergy] = useState("")
    const [savingAllergy, setSavingAllergy] = useState(false)
    const [allergyError, setAllergyError] = useState("")
    const medications = overview?.medications ?? []
    const conditions = patient?.conditions ?? []
    const allergies = patient?.allergies ?? []
    const emergency = patient?.emergencyContact ?? {
        name: "Não informado",
        relation: "Contato",
        phone: "—",
    }

    const handleExportMedicalFile = () => {
        exportMedicalFileDocument({
            patient,
            medications,
        })
    }

    const medInputStyle = {
        height: 38,
        padding: "0 12px",
        borderRadius: 10,
        border: "1.5px solid #E4DDF0",
        background: "#FBF9FD",
        fontSize: 13,
        color: "#11134C",
    }

    return (
        <div style={{ maxWidth: 800 }}>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 20,
                    marginBottom: 24,
                }}
            >
                <div>
                    <h1
                        style={{
                            fontSize: 22,
                            fontWeight: 800,
                            color: "#11134C",
                            margin: 0,
                        }}
                    >
                        Ficha Médica
                    </h1>
                    <p style={{ fontSize: 13, color: "#55507A", margin: "4px 0 0" }}>
                        {patient?.name || "Paciente"} · Atualizado em{" "}
                        {new Date().toLocaleDateString("pt-BR")}
                    </p>
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 14,
                        flexShrink: 0,
                    }}
                >
                    <button
                        type="button"
                        onClick={handleExportMedicalFile}
                        style={{
                            padding: "10px 18px",
                            background: "#fff",
                            borderRadius: 10,
                            border: "1.5px solid #E4DDF0",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#11134C",
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                        }}
                    >
                        <Printer size={16} /> Imprimir
                    </button>

                    <button
                        type="button"
                        onClick={handleExportMedicalFile}
                        style={{
                            padding: "10px 18px",
                            background: "#C93851",
                            borderRadius: 10,
                            border: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#fff",
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                        }}
                    >
                        <Download size={16} /> Exportar PDF
                    </button>
                </div>
            </div>

            {/* Print/PDF preview frame */}
            <div
                style={{
                    background: "#fff",
                    borderRadius: 16,
                    border: "1.5px solid #E4DDF0",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                }}
            >
                <div
                    style={{
                        background: "#11134C",
                        padding: "20px 28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <div>
                        <div style={{ marginBottom: 8 }}>
                            <BrandLogo variant="lockup" size={34} inverse />
                        </div>
                        <h2
                            style={{
                                fontSize: 22,
                                fontWeight: 800,
                                color: "#fff",
                                margin: 0,
                            }}
                        >
                            Ficha Médica do Paciente
                        </h2>
                    </div>
                    <div style={{ textAlign: "right" }}>
                        <p
                            style={{
                                fontSize: 12,
                                color: "rgba(255,255,255,0.5)",
                                margin: 0,
                            }}
                        >
                            Data de emissão
                        </p>
                        <p
                            style={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: "#fff",
                                margin: "4px 0 0",
                            }}
                        >
                            {new Date().toLocaleDateString("pt-BR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </p>
                    </div>
                </div>

                <div style={{ padding: "28px" }}>
                    <Section icon={User} title="Dados do Paciente">
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                                gap: 16,
                            }}
                        >
                            {[
                                { label: "Nome completo", value: patient?.name || "—" },
                                { label: "Idade", value: `${patient?.age ?? 0} anos` },
                                { label: "Tipo sanguíneo", value: patient?.bloodType || "—" },
                            ].map(({ label, value }) => (
                                <div
                                    key={label}
                                    style={{
                                        background: "#FBF9FD",
                                        borderRadius: 10,
                                        padding: "12px 14px",
                                    }}
                                >
                                    <p
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 700,
                                            color: "#55507A",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.06em",
                                            margin: "0 0 4px",
                                        }}
                                    >
                                        {label}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: 16,
                                            fontWeight: 700,
                                            color: "#11134C",
                                            margin: 0,
                                        }}
                                    >
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Section>

                    <Divider />

                    <Section icon={Heart} title="Condições de Saúde">
                        {conditions.length === 0 ? (
                            <p
                                style={{
                                    fontSize: 14,
                                    color: "#55507A",
                                    fontStyle: "italic",
                                    margin: 0,
                                }}
                            >
                                Nenhuma condição de saúde registrada
                            </p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                {conditions.map((c) => (
                                    <div
                                        key={c}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 10,
                                            padding: "10px 14px",
                                            background: "#F1EDF8",
                                            borderRadius: 10,
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 6,
                                                height: 6,
                                                borderRadius: "50%",
                                                background: "#462D77",
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
                                            style={{
                                                fontSize: 15,
                                                fontWeight: 600,
                                                color: "#462D77",
                                            }}
                                        >
                      {c}
                    </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Section>

                    <Divider />

                    <Section icon={AlertTriangle} title="Alergias">
                        {allergies.length > 0 ? (
                            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                                {allergies.map((a) => (
                                    <div
                                        key={a}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 7,
                                            padding: "10px 16px",
                                            background: "#FFF3E8",
                                            borderRadius: 10,
                                            border: "1.5px solid #F4C4B7",
                                        }}
                                    >
                                        <AlertTriangle size={14} color="#C93851" />
                                        <span
                                            style={{
                                                fontSize: 15,
                                                fontWeight: 700,
                                                color: "#8B3A20",
                                            }}
                                        >
                      {a}
                    </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p
                                style={{
                                    fontSize: 14,
                                    color: "#55507A",
                                    fontStyle: "italic",
                                    margin: "0 0 12px",
                                }}
                            >
                                Nenhuma alergia registrada
                            </p>
                        )}

                        {patient?.id && (
                            <form
                                onSubmit={async (e) => {
                                    e.preventDefault()
                                    const trimmed = newAllergy.trim()
                                    if (!trimmed) return
                                    try {
                                        setSavingAllergy(true)
                                        setAllergyError("")
                                        await addPatientAllergy(patient.id, trimmed)
                                        setNewAllergy("")
                                    } catch (err) {
                                        setAllergyError(err?.message || "Erro ao salvar alergia.")
                                    } finally {
                                        setSavingAllergy(false)
                                    }
                                }}
                                style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}
                            >
                                <input
                                    type="text"
                                    placeholder="Adicionar nova alergia (ex.: Dipirona)"
                                    value={newAllergy}
                                    onChange={(e) => setNewAllergy(e.target.value)}
                                    style={{
                                        flex: 1,
                                        minWidth: 220,
                                        height: 38,
                                        padding: "0 12px",
                                        borderRadius: 10,
                                        border: "1.5px solid #E4DDF0",
                                        background: "#FBF9FD",
                                        fontSize: 13,
                                        color: "#11134C",
                                    }}
                                />
                                <button
                                    type="submit"
                                    disabled={savingAllergy || !newAllergy.trim()}
                                    style={{
                                        height: 38,
                                        padding: "0 14px",
                                        borderRadius: 10,
                                        border: "none",
                                        background: "#462D77",
                                        color: "#fff",
                                        fontSize: 13,
                                        fontWeight: 700,
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 6,
                                        cursor: savingAllergy ? "not-allowed" : "pointer",
                                        opacity: savingAllergy || !newAllergy.trim() ? 0.65 : 1,
                                    }}
                                >
                                    <Plus size={15} />
                                    {savingAllergy ? "Salvando..." : "Adicionar alergia"}
                                </button>
                                {allergyError && (
                                    <span style={{ width: "100%", fontSize: 12, color: "#B3261E", fontWeight: 700 }}>
                                        {allergyError}
                                    </span>
                                )}
                            </form>
                        )}
                    </Section>

                    <Divider />

                    <Section icon={Pill} title="Medicamentos em Uso">
                        {medications.length === 0 ? (
                            <p
                                style={{
                                    fontSize: 14,
                                    color: "#55507A",
                                    fontStyle: "italic",
                                    margin: 0,
                                }}
                            >
                                Nenhum medicamento em uso cadastrado
                            </p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                {medications.map((m) => (
                                    <div
                                        key={m.id}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 12,
                                            padding: "12px 14px",
                                            background: "#FBF9FD",
                                            borderRadius: 10,
                                            border: "1px solid #E4DDF0",
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 10,
                                                height: 10,
                                                borderRadius: "50%",
                                                background: m.color,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <div style={{ flex: 1 }}>
                      <span
                          style={{
                              fontSize: 15,
                              fontWeight: 700,
                              color: "#11134C",
                          }}
                      >
                        {m.name}
                      </span>
                                            <span
                                                style={{
                                                    fontSize: 14,
                                                    color: "#55507A",
                                                    marginLeft: 8,
                                                }}
                                            >
                        {m.dosage}
                      </span>
                                        </div>
                                        <span
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: "#55507A",
                                            }}
                                        >
                      {m.frequency}
                    </span>
                                        <div style={{ display: "flex", gap: 4 }}>
                                            {(m.times ?? []).map((t) => (
                                                <span
                                                    key={t}
                                                    style={{
                                                        fontSize: 12,
                                                        fontWeight: 700,
                                                        padding: "2px 8px",
                                                        borderRadius: 99,
                                                        background: "#fff",
                                                        border: "1px solid #E4DDF0",
                                                        color: "#11134C",
                                                        fontFamily: "'DM Mono', monospace",
                                                    }}
                                                >
                          {t}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {patient?.id && (
                            <form
                                onSubmit={async (e) => {
                                    e.preventDefault()
                                    try {
                                        setSavingMed(true)
                                        setMedError("")
                                        await addPatientMedication(patient.id, newMed)
                                        setNewMed({ name: "", dosage: "", doctor: "", times: [""] })
                                    } catch (err) {
                                        setMedError(err?.message || "Erro ao salvar medicamento.")
                                    } finally {
                                        setSavingMed(false)
                                    }
                                }}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 10,
                                    marginTop: 14,
                                    padding: 14,
                                    borderRadius: 12,
                                    border: "1.5px dashed #E4DDF0",
                                    background: "#fff",
                                }}
                            >
                                <span style={{ fontSize: 13, fontWeight: 800, color: "#11134C" }}>
                                    Adicionar medicamento
                                </span>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    <input
                                        type="text"
                                        placeholder="Nome (ex.: Losartana) *"
                                        value={newMed.name}
                                        maxLength={150}
                                        onChange={(e) => setNewMed((m) => ({ ...m, name: e.target.value }))}
                                        style={{ ...medInputStyle, flex: 2, minWidth: 180 }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Dosagem (ex.: 50mg)"
                                        value={newMed.dosage}
                                        maxLength={100}
                                        onChange={(e) => setNewMed((m) => ({ ...m, dosage: e.target.value }))}
                                        style={{ ...medInputStyle, flex: 1, minWidth: 130 }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Médico (opcional)"
                                        value={newMed.doctor}
                                        maxLength={150}
                                        onChange={(e) => setNewMed((m) => ({ ...m, doctor: e.target.value }))}
                                        style={{ ...medInputStyle, flex: 1, minWidth: 150 }}
                                    />
                                </div>

                                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                                    <span style={{ fontSize: 12, fontWeight: 700, color: "#55507A" }}>
                                        Horários *
                                    </span>
                                    {newMed.times.map((t, idx) => (
                                        <span key={idx} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                            <input
                                                type="time"
                                                value={t}
                                                onChange={(e) =>
                                                    setNewMed((m) => ({
                                                        ...m,
                                                        times: m.times.map((x, i) => (i === idx ? e.target.value : x)),
                                                    }))
                                                }
                                                style={{ ...medInputStyle, width: 110 }}
                                            />
                                            {newMed.times.length > 1 && (
                                                <button
                                                    type="button"
                                                    aria-label="Remover horário"
                                                    onClick={() =>
                                                        setNewMed((m) => ({
                                                            ...m,
                                                            times: m.times.filter((_, i) => i !== idx),
                                                        }))
                                                    }
                                                    style={{
                                                        width: 28,
                                                        height: 28,
                                                        borderRadius: 8,
                                                        border: "1px solid #E4DDF0",
                                                        background: "#fff",
                                                        color: "#55507A",
                                                        cursor: "pointer",
                                                        display: "inline-flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                    }}
                                                >
                                                    <X size={14} />
                                                </button>
                                            )}
                                        </span>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setNewMed((m) => ({ ...m, times: [...m.times, ""] }))}
                                        style={{
                                            height: 38,
                                            padding: "0 12px",
                                            borderRadius: 10,
                                            border: "1.5px solid #E4DDF0",
                                            background: "#fff",
                                            color: "#462D77",
                                            fontSize: 12,
                                            fontWeight: 700,
                                            cursor: "pointer",
                                        }}
                                    >
                                        + Horário
                                    </button>
                                </div>

                                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                                    <button
                                        type="submit"
                                        disabled={savingMed || !newMed.name.trim() || newMed.times.every((t) => !t)}
                                        style={{
                                            height: 38,
                                            padding: "0 14px",
                                            borderRadius: 10,
                                            border: "none",
                                            background: "#462D77",
                                            color: "#fff",
                                            fontSize: 13,
                                            fontWeight: 700,
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 6,
                                            cursor: savingMed ? "not-allowed" : "pointer",
                                            opacity:
                                                savingMed || !newMed.name.trim() || newMed.times.every((t) => !t)
                                                    ? 0.65
                                                    : 1,
                                        }}
                                    >
                                        <Plus size={15} />
                                        {savingMed ? "Salvando..." : "Adicionar medicamento"}
                                    </button>
                                    <span style={{ fontSize: 12, color: "#55507A" }}>
                                        Cada horário vira um lembrete no aplicativo do idoso.
                                    </span>
                                </div>
                                {medError && (
                                    <span style={{ fontSize: 12, color: "#B3261E", fontWeight: 700 }}>{medError}</span>
                                )}
                            </form>
                        )}
                    </Section>

                    <Divider />

                    <Section icon={Phone} title="Contato de Emergência">
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 14,
                                padding: "14px 16px",
                                background: "#FFF3E8",
                                borderRadius: 12,
                                border: "1.5px solid #F4C4B7",
                            }}
                        >
                            <div
                                style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: "50%",
                                    background: "#C93851",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                <Phone size={20} color="#fff" />
                            </div>
                            <div>
                                <p
                                    style={{
                                        fontSize: 16,
                                        fontWeight: 800,
                                        color: "#11134C",
                                        margin: 0,
                                    }}
                                >
                                    {emergency.name}
                                </p>
                                <p
                                    style={{
                                        fontSize: 13,
                                        color: "#55507A",
                                        margin: "2px 0 0",
                                    }}
                                >
                                    {emergency.relation}
                                </p>
                            </div>
                            <div style={{ marginLeft: "auto", textAlign: "right" }}>
                                <p
                                    style={{
                                        fontSize: 16,
                                        fontWeight: 800,
                                        color: "#C93851",
                                        fontFamily: "'DM Mono', monospace",
                                        margin: 0,
                                    }}
                                >
                                    {emergency.phone}
                                </p>
                            </div>
                        </div>
                    </Section>

                    <div
                        style={{
                            marginTop: 24,
                            paddingTop: 16,
                            borderTop: "1px dashed #E4DDF0",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <p style={{ fontSize: 11, color: "#55507A", margin: 0 }}>
                            Documento gerado pelo Elo Vital · Para uso médico e de cuidadores
                        </p>
                        <p style={{ fontSize: 11, color: "#55507A", margin: 0 }}>
                            Página 1/1
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Section({ icon: Icon, title, children }) {
    return (
        <div style={{ marginBottom: 4 }}>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 12,
                }}
            >
                <Icon size={16} color="#462D77" />
                <h3
                    style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: "#11134C",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        margin: 0,
                    }}
                >
                    {title}
                </h3>
            </div>
            {children}
        </div>
    )
}

function Divider() {
    return <div style={{ height: 1, background: "#E4DDF0", margin: "20px 0" }} />
}