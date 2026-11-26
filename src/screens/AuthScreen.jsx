import { useState } from "react"
import {
    Mail,
    Lock,
    User,
    Users,
    Eye,
    EyeOff,
    Sparkles,
    ArrowRight,
    ShieldCheck,
    HeartHandshake,
    Activity,
} from "lucide-react"
import BrandLogo from "../components/ui/BrandLogo.jsx"
import { authService } from "../services/authService.js"

const INITIAL_LOGIN = {
    email: "",
    password: "",
}

const INITIAL_REGISTER = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Familiar",
    relation: "",
}

export default function AuthScreen({ onAuthenticated }) {
    const [mode, setMode] = useState("login") // "login" | "register"
    const [loginForm, setLoginForm] = useState(INITIAL_LOGIN)
    const [registerForm, setRegisterForm] = useState(INITIAL_REGISTER)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [demoLoading, setDemoLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")
    const [infoMessage, setInfoMessage] = useState("")

    const switchMode = (nextMode) => {
        setMode(nextMode)
        setErrorMessage("")
        setInfoMessage("")
        setShowPassword(false)
        setShowConfirmPassword(false)
    }

    const handleLoginSubmit = async (e) => {
        e.preventDefault()
        setErrorMessage("")
        setInfoMessage("")

        if (!loginForm.email.trim() || !loginForm.password.trim()) {
            setErrorMessage("Preencha seu e-mail e sua senha para continuar.")
            return
        }

        try {
            setLoading(true)
            const session = await authService.login({
                email: loginForm.email.trim(),
                password: loginForm.password,
            })
            onAuthenticated?.(session)
        } catch (err) {
            setErrorMessage(
                err?.message || "Não foi possível entrar. Verifique seus dados.",
            )
        } finally {
            setLoading(false)
        }
    }

    const handleRegisterSubmit = async (e) => {
        e.preventDefault()
        setErrorMessage("")
        setInfoMessage("")

        if (
            !registerForm.name.trim() ||
            !registerForm.email.trim() ||
            !registerForm.password.trim()
        ) {
            setErrorMessage("Preencha nome, e-mail e senha para criar sua conta.")
            return
        }

        if (registerForm.password.length < 8) {
            setErrorMessage("A senha deve ter pelo menos 8 caracteres.")
            return
        }

        if (registerForm.password !== registerForm.confirmPassword) {
            setErrorMessage("As senhas não coincidem.")
            return
        }

        try {
            setLoading(true)
            const session = await authService.register({
                name: registerForm.name.trim(),
                email: registerForm.email.trim(),
                password: registerForm.password,
                role: registerForm.role,
                relation: registerForm.relation.trim(),
            })
            onAuthenticated?.(session)
        } catch (err) {
            setErrorMessage(
                err?.message || "Não foi possível concluir o cadastro.",
            )
        } finally {
            setLoading(false)
        }
    }

    const handleDemoAccess = async () => {
        setErrorMessage("")
        setInfoMessage("")

        try {
            setDemoLoading(true)
            const users = await authService.listUsers()
            if (users.length > 0) {
                const firstUser = users[0]
                const session = await authService.login({
                    email: firstUser.email,
                    password: firstUser.senha || "demo-password",
                })
                onAuthenticated?.(session)
                return
            }

            const session = await authService.register({
                name: "Ana Silva",
                email: "ana.silva@demo.elovital.com",
                password: "demo-password",
                role: "Familiar",
                relation: "Filha",
            })
            onAuthenticated?.(session)
        } catch (err) {
            setErrorMessage(
                err?.message || "Erro ao iniciar o acesso de demonstração.",
            )
        } finally {
            setDemoLoading(false)
        }
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                background:
                    "radial-gradient(circle at 12% 14%, rgba(70, 45, 119, 0.08), transparent 28rem), radial-gradient(circle at 88% 82%, rgba(244, 100, 115, 0.08), transparent 28rem), #FBF9FD",
                fontFamily: "'Nunito', system-ui, sans-serif",
                display: "grid",
                gridTemplateColumns: "minmax(360px, 1.05fr) minmax(380px, 0.95fr)",
            }}
        >
            {/* Coluna esquerda — Identidade e proposta de valor */}
            <div
                style={{
                    background: "#11134C",
                    color: "#fff",
                    padding: "44px 48px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        top: -120,
                        right: -120,
                        width: 340,
                        height: 340,
                        borderRadius: "50%",
                        background:
                            "radial-gradient(circle, rgba(244, 100, 115, 0.22), transparent 70%)",
                        pointerEvents: "none",
                    }}
                />
                <div
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        bottom: -140,
                        left: -90,
                        width: 360,
                        height: 360,
                        borderRadius: "50%",
                        background:
                            "radial-gradient(circle, rgba(70, 45, 119, 0.55), transparent 70%)",
                        pointerEvents: "none",
                    }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>
                    <BrandLogo variant="lockup" size={46} inverse />
                    <p
                        style={{
                            marginTop: 14,
                            fontSize: 13,
                            color: "rgba(255,255,255,0.65)",
                        }}
                    >
                        Conectando vidas, fortalecendo cuidados.
                    </p>

                    <div style={{ marginTop: 48, maxWidth: 460 }}>
            <span
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 12px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#FDA065",
                }}
            >
              Acompanhamento de cuidado contínuo
            </span>

                        <h1
                            style={{
                                margin: "16px 0 14px",
                                fontSize: 36,
                                lineHeight: 1.12,
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                color: "#fff",
                            }}
                        >
                            Cuidado organizado para quem você ama, em um só lugar.
                        </h1>

                        <p
                            style={{
                                margin: 0,
                                fontSize: 15,
                                lineHeight: 1.6,
                                color: "rgba(255,255,255,0.72)",
                            }}
                        >
                            Acompanhe medicações, sinais vitais, rotina diária e ficha médica
                            com clareza para familiares, cuidadores e profissionais de saúde.
                        </p>
                    </div>

                    <div
                        style={{
                            marginTop: 32,
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            maxWidth: 440,
                        }}
                    >
                        {[
                            {
                                icon: Activity,
                                title: "Histórico clínico e medições",
                                desc: "Pressão arterial, glicemia e adesão às doses prontos para consulta.",
                            },
                            {
                                icon: HeartHandshake,
                                title: "Rotina e relatórios diários",
                                desc: "Visão clara do que foi feito, pendente ou precisa de atenção.",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Acesso seguro e estruturado",
                                desc: "Dados centralizados e preparados para integração com a API.",
                            },
                        ].map(({ icon: Icon, title, desc }) => (
                            <div
                                key={title}
                                style={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 12,
                                    padding: "12px 14px",
                                    borderRadius: 14,
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                }}
                            >
                                <div
                                    style={{
                                        width: 34,
                                        height: 34,
                                        borderRadius: 10,
                                        background: "rgba(70, 45, 119, 0.75)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        marginTop: 1,
                                    }}
                                >
                                    <Icon size={17} color="#fff" />
                                </div>
                                <div>
                                    <p
                                        style={{
                                            margin: 0,
                                            fontSize: 13,
                                            fontWeight: 800,
                                            color: "#fff",
                                        }}
                                    >
                                        {title}
                                    </p>
                                    <p
                                        style={{
                                            margin: "2px 0 0",
                                            fontSize: 12,
                                            color: "rgba(255,255,255,0.6)",
                                            lineHeight: 1.45,
                                        }}
                                    >
                                        {desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p
                    style={{
                        position: "relative",
                        zIndex: 1,
                        margin: "32px 0 0",
                        fontSize: 12,
                        color: "rgba(255,255,255,0.45)",
                    }}
                >
                    Elo Vital · Ambiente MVP
                </p>
            </div>

            {/* Coluna direita — Card de Login / Cadastro + Demonstração */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "32px 28px",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        maxWidth: 440,
                        background: "#fff",
                        borderRadius: 20,
                        border: "1.5px solid #E4DDF0",
                        padding: "28px",
                        boxShadow: "0 10px 30px rgba(70, 45, 119, 0.08)",
                    }}
                >
                    {/* Seletor Login / Cadastro */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 4,
                            background: "#F1EDF8",
                            padding: 4,
                            borderRadius: 12,
                            marginBottom: 22,
                        }}
                    >
                        <button
                            type="button"
                            onClick={() => switchMode("login")}
                            style={{
                                padding: "9px 14px",
                                borderRadius: 9,
                                border: "none",
                                cursor: "pointer",
                                fontSize: 13,
                                fontWeight: 800,
                                background: mode === "login" ? "#462D77" : "transparent",
                                color: mode === "login" ? "#fff" : "#55507A",
                            }}
                        >
                            Entrar
                        </button>
                        <button
                            type="button"
                            onClick={() => switchMode("register")}
                            style={{
                                padding: "9px 14px",
                                borderRadius: 9,
                                border: "none",
                                cursor: "pointer",
                                fontSize: 13,
                                fontWeight: 800,
                                background: mode === "register" ? "#462D77" : "transparent",
                                color: mode === "register" ? "#fff" : "#55507A",
                            }}
                        >
                            Criar conta
                        </button>
                    </div>

                    {/* Cabeçalho do formulário */}
                    <div style={{ marginBottom: 20 }}>
                        <h2
                            style={{
                                margin: 0,
                                fontSize: 22,
                                fontWeight: 800,
                                color: "#11134C",
                            }}
                        >
                            {mode === "login" ? "Bem-vindo de volta" : "Crie sua conta"}
                        </h2>
                        <p
                            style={{
                                margin: "4px 0 0",
                                fontSize: 13,
                                color: "#55507A",
                            }}
                        >
                            {mode === "login"
                                ? "Acesse o painel para acompanhar a rotina e a saúde do paciente."
                                : "Cadastre-se para começar a acompanhar o cuidado diário."}
                        </p>
                    </div>

                    {/* Mensagens de erro ou aviso */}
                    {errorMessage && (
                        <div
                            role="alert"
                            style={{
                                marginBottom: 16,
                                padding: "10px 14px",
                                borderRadius: 12,
                                background: "#FDECEA",
                                border: "1px solid #F4C4B7",
                                color: "#B3261E",
                                fontSize: 13,
                                fontWeight: 700,
                            }}
                        >
                            {errorMessage}
                        </div>
                    )}

                    {infoMessage && (
                        <div
                            style={{
                                marginBottom: 16,
                                padding: "10px 14px",
                                borderRadius: 12,
                                background: "#EDF8F3",
                                border: "1px solid #C7E6D8",
                                color: "#2E7D5B",
                                fontSize: 13,
                                fontWeight: 700,
                            }}
                        >
                            {infoMessage}
                        </div>
                    )}

                    {/* Formulário de Login */}
                    {mode === "login" ? (
                        <form
                            onSubmit={handleLoginSubmit}
                            style={{ display: "flex", flexDirection: "column", gap: 14 }}
                        >
                            <FieldWrapper label="E-mail">
                                <div style={inputBoxStyle}>
                                    <Mail size={16} color="#55507A" />
                                    <input
                                        type="email"
                                        autoComplete="email"
                                        placeholder="seu.email@exemplo.com"
                                        value={loginForm.email}
                                        onChange={(e) =>
                                            setLoginForm((prev) => ({
                                                ...prev,
                                                email: e.target.value,
                                            }))
                                        }
                                        style={inputStyle}
                                    />
                                </div>
                            </FieldWrapper>

                            <FieldWrapper label="Senha">
                                <div style={inputBoxStyle}>
                                    <Lock size={16} color="#55507A" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="current-password"
                                        placeholder="Digite sua senha"
                                        value={loginForm.password}
                                        onChange={(e) =>
                                            setLoginForm((prev) => ({
                                                ...prev,
                                                password: e.target.value,
                                            }))
                                        }
                                        style={inputStyle}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={
                                            showPassword ? "Ocultar senha" : "Mostrar senha"
                                        }
                                        style={iconButtonStyle}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={16} color="#55507A" />
                                        ) : (
                                            <Eye size={16} color="#55507A" />
                                        )}
                                    </button>
                                </div>
                            </FieldWrapper>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-end",
                                    marginTop: -2,
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setInfoMessage(
                                            "Recuperação de senha será conectada ao endpoint de autenticação da API.",
                                        )
                                    }
                                    style={{
                                        background: "none",
                                        border: "none",
                                        padding: 0,
                                        cursor: "pointer",
                                        fontSize: 12,
                                        fontWeight: 700,
                                        color: "#462D77",
                                    }}
                                >
                                    Esqueci minha senha
                                </button>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || demoLoading}
                                style={{
                                    ...primaryButtonStyle,
                                    opacity: loading ? 0.75 : 1,
                                    cursor: loading ? "not-allowed" : "pointer",
                                }}
                            >
                                <span>{loading ? "Entrando..." : "Entrar no painel"}</span>
                                <ArrowRight size={17} />
                            </button>
                        </form>
                    ) : (
                        /* Formulário de Cadastro */
                        <form
                            onSubmit={handleRegisterSubmit}
                            style={{ display: "flex", flexDirection: "column", gap: 13 }}
                        >
                            <FieldWrapper label="Nome completo">
                                <div style={inputBoxStyle}>
                                    <User size={16} color="#55507A" />
                                    <input
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Ex.: Ana Silva"
                                        value={registerForm.name}
                                        onChange={(e) =>
                                            setRegisterForm((prev) => ({
                                                ...prev,
                                                name: e.target.value,
                                            }))
                                        }
                                        style={inputStyle}
                                    />
                                </div>
                            </FieldWrapper>

                            <FieldWrapper label="E-mail">
                                <div style={inputBoxStyle}>
                                    <Mail size={16} color="#55507A" />
                                    <input
                                        type="email"
                                        autoComplete="email"
                                        placeholder="seu.email@exemplo.com"
                                        value={registerForm.email}
                                        onChange={(e) =>
                                            setRegisterForm((prev) => ({
                                                ...prev,
                                                email: e.target.value,
                                            }))
                                        }
                                        style={inputStyle}
                                    />
                                </div>
                            </FieldWrapper>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 10,
                                }}
                            >
                                <FieldWrapper label="Perfil">
                                    <div style={inputBoxStyle}>
                                        <Users size={15} color="#55507A" />
                                        <select
                                            value={registerForm.role}
                                            onChange={(e) =>
                                                setRegisterForm((prev) => ({
                                                    ...prev,
                                                    role: e.target.value,
                                                }))
                                            }
                                            style={{
                                                ...inputStyle,
                                                cursor: "pointer",
                                            }}
                                        >
                                            <option value="Familiar">Familiar</option>
                                            <option value="Cuidador">Cuidador(a)</option>
                                        </select>
                                    </div>
                                </FieldWrapper>

                                <FieldWrapper label="Vínculo / Parentesco">
                                    <div style={inputBoxStyle}>
                                        <input
                                            type="text"
                                            placeholder="Ex.: Filha"
                                            value={registerForm.relation}
                                            onChange={(e) =>
                                                setRegisterForm((prev) => ({
                                                    ...prev,
                                                    relation: e.target.value,
                                                }))
                                            }
                                            style={inputStyle}
                                        />
                                    </div>
                                </FieldWrapper>
                            </div>

                            <FieldWrapper label="Senha">
                                <div style={inputBoxStyle}>
                                    <Lock size={16} color="#55507A" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Mínimo de 8 caracteres"
                                        value={registerForm.password}
                                        onChange={(e) =>
                                            setRegisterForm((prev) => ({
                                                ...prev,
                                                password: e.target.value,
                                            }))
                                        }
                                        style={inputStyle}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={
                                            showPassword ? "Ocultar senha" : "Mostrar senha"
                                        }
                                        style={iconButtonStyle}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={16} color="#55507A" />
                                        ) : (
                                            <Eye size={16} color="#55507A" />
                                        )}
                                    </button>
                                </div>
                            </FieldWrapper>

                            <FieldWrapper label="Confirmar senha">
                                <div style={inputBoxStyle}>
                                    <Lock size={16} color="#55507A" />
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Repita a senha"
                                        value={registerForm.confirmPassword}
                                        onChange={(e) =>
                                            setRegisterForm((prev) => ({
                                                ...prev,
                                                confirmPassword: e.target.value,
                                            }))
                                        }
                                        style={inputStyle}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                                        aria-label={
                                            showConfirmPassword
                                                ? "Ocultar confirmação de senha"
                                                : "Mostrar confirmação de senha"
                                        }
                                        style={iconButtonStyle}
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={16} color="#55507A" />
                                        ) : (
                                            <Eye size={16} color="#55507A" />
                                        )}
                                    </button>
                                </div>
                            </FieldWrapper>

                            <button
                                type="submit"
                                disabled={loading || demoLoading}
                                style={{
                                    ...primaryButtonStyle,
                                    marginTop: 4,
                                    opacity: loading ? 0.75 : 1,
                                    cursor: loading ? "not-allowed" : "pointer",
                                }}
                            >
                                <span>{loading ? "Criando conta..." : "Criar conta e entrar"}</span>
                                <ArrowRight size={17} />
                            </button>
                        </form>
                    )}

                    {/* Bloco de Acesso de Demonstração */}
                    <div
                        style={{
                            marginTop: 22,
                            paddingTop: 18,
                            borderTop: "1px solid #E4DDF0",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: 8,
                            }}
                        >
              <span
                  style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#55507A",
                  }}
              >
                Ferramenta de desenvolvimento
              </span>
                            <span
                                style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: "#462D77",
                                    background: "#F1EDF8",
                                    padding: "2px 8px",
                                    borderRadius: 999,
                                }}
                            >
                MVP Demo
              </span>
                        </div>

                        <button
                            type="button"
                            onClick={handleDemoAccess}
                            disabled={loading || demoLoading}
                            style={{
                                width: "100%",
                                minHeight: 44,
                                padding: "0 16px",
                                borderRadius: 12,
                                border: "1.5px solid #E4DDF0",
                                background: "#FBF9FD",
                                color: "#11134C",
                                fontSize: 13,
                                fontWeight: 800,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                                cursor: demoLoading ? "not-allowed" : "pointer",
                                opacity: demoLoading ? 0.75 : 1,
                            }}
                        >
                            <Sparkles size={15} color="#C93851" />
                            <span>
                {demoLoading
                    ? "Acessando demonstração..."
                    : "Acesso de demonstração (Ana Silva)"}
              </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function FieldWrapper({ label, children }) {
    return (
        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span
          style={{
              fontSize: 12,
              fontWeight: 800,
              color: "#11134C",
          }}
      >
        {label}
      </span>
            {children}
        </label>
    )
}

const inputBoxStyle = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: 46,
    padding: "0 12px",
    borderRadius: 12,
    border: "1.5px solid #E4DDF0",
    background: "#FBF9FD",
}

const inputStyle = {
    flex: 1,
    minWidth: 0,
    border: "none",
    background: "transparent",
    outline: "none",
    fontSize: 14,
    color: "#11134C",
    fontFamily: "inherit",
}

const iconButtonStyle = {
    background: "none",
    border: "none",
    padding: 4,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0,
}

const primaryButtonStyle = {
    width: "100%",
    minHeight: 48,
    padding: "0 18px",
    borderRadius: 12,
    border: "none",
    background: "#462D77",
    color: "#fff",
    fontSize: 14,
    fontWeight: 800,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
}