import { Bell, Search, Menu, X } from "lucide-react"

export default function Header({
                                   sidebarOpen = true,
                                   onToggleSidebar,
                                   searchValue = "",
                                   onSearchChange,
                                   searchPlaceholder = "Buscar...",
                                   syncText = "Sincronizado",
                                   syncDetail = "· há 2 min",
                                   hasUnreadNotifications = true,
                                   onNotificationsClick,
                               }) {
    return (
        <header
            style={{
                background: "#fff",
                borderBottom: "1px solid #E4DDF0",
                padding: "0 24px",
                height: 60,
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexShrink: 0,
            }}
        >
            {onToggleSidebar && (
                <button
                    type="button"
                    onClick={onToggleSidebar}
                    aria-label={sidebarOpen ? "Fechar menu lateral" : "Abrir menu lateral"}
                    style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 4,
                        display: "flex",
                    }}
                >
                    {sidebarOpen ? (
                        <X size={20} color="#55507A" />
                    ) : (
                        <Menu size={20} color="#55507A" />
                    )}
                </button>
            )}

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    background: "#FBF9FD",
                    borderRadius: 10,
                    padding: "8px 14px",
                    maxWidth: 320,
                }}
            >
                <Search size={16} color="#55507A" />
                <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder={searchPlaceholder}
                    style={{
                        width: "100%",
                        border: "none",
                        background: "transparent",
                        outline: "none",
                        fontSize: 14,
                        color: "#20184D",
                        fontFamily: "inherit",
                    }}
                />
            </div>

            <div style={{ flex: 1 }} />

            <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                <div
                    style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#2E7D5B",
                        marginRight: 6,
                    }}
                />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#2E7D5B" }}>
          {syncText}
        </span>
                {syncDetail && (
                    <span style={{ fontSize: 13, color: "#55507A", marginLeft: 4 }}>
            {syncDetail}
          </span>
                )}
            </div>

            <button
                type="button"
                onClick={onNotificationsClick}
                aria-label="Notificações"
                style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 8,
                    borderRadius: 8,
                    position: "relative",
                }}
            >
                <Bell size={20} color="#55507A" />
                {hasUnreadNotifications && (
                    <div
                        style={{
                            position: "absolute",
                            top: 6,
                            right: 6,
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#C93851",
                        }}
                    />
                )}
            </button>
        </header>
    )
}