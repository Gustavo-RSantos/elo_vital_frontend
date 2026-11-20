import logoUrl from "../../assets/elo-vital-logo.png"

export default function BrandLogo({
                                      variant = "lockup",
                                      size = 44,
                                      inverse = false,
                                      className,
                                  }) {
    if (variant === "complete") {
        return (
            <img
                src={logoUrl}
                alt="Elo Vital — Conectando vidas, fortalecendo cuidados."
                className={className}
                style={{ display: "block", width: "100%", height: "auto" }}
            />
        )
    }

    return (
        <div
            className={className}
            style={{
                display: "flex",
                alignItems: "center",
                gap: Math.max(8, size * 0.2),
            }}
        >
            <div
                aria-hidden="true"
                style={{
                    width: size,
                    height: size,
                    position: "relative",
                    overflow: "hidden",
                    flexShrink: 0,
                }}
            >
                <img
                    src={logoUrl}
                    alt=""
                    style={{
                        position: "absolute",
                        width: "190%",
                        maxWidth: "none",
                        left: "-45%",
                        top: "-15%",
                    }}
                />
            </div>
            {variant === "lockup" && (
                <div style={{ lineHeight: 1, whiteSpace: "nowrap" }}>
                    <div
                        style={{
                            fontSize: size * 0.46,
                            fontWeight: 800,
                            letterSpacing: "-0.035em",
                        }}
                    >
                        <span style={{ color: inverse ? "#FFFFFF" : "#11134C" }}>Elo</span>{" "}
                        <span style={{ color: inverse ? "#FC866B" : "#F46473" }}>
              Vital
            </span>
                    </div>
                    {size >= 44 && (
                        <div
                            style={{
                                marginTop: 5,
                                color: inverse ? "rgba(255,255,255,.68)" : "#55507A",
                                fontSize: Math.max(8, size * 0.16),
                                fontWeight: 700,
                                letterSpacing: ".08em",
                                textTransform: "uppercase",
                            }}
                        >
                            Cuidado que conecta
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
