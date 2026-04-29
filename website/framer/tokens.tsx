// tokens.tsx — Académie Festin design tokens
// Drop this into Framer as a code file; other components import from it.

export const colors = {
    teal: "#1D6B78",
    tealDark: "#0F3C44",
    tealDeep: "#0A2D33",
    tealTint: "#E8F1F2",
    tealTint2: "#C9DDE0",
    gold: "#E8A825",
    goldLight: "#F5C84A",
    goldPale: "#FBF1D9",
    cream: "#F7F3EC",
    offWhite: "#FEFCF8",
    white: "#FFFFFF",
    ink: "#0D2B30",
    inkMid: "#3D5E63",
    inkSoft: "#6B8489",
    line: "rgba(13, 43, 48, 0.08)",
    lineStrong: "rgba(13, 43, 48, 0.16)",
}

export const font = {
    family: "'KoHo', system-ui, -apple-system, sans-serif",
}

export const radius = {
    sm: 6,
    md: 10,
    lg: 14,
    pill: 999,
}

export const shadow = {
    sm: "0 1px 2px rgba(13, 43, 48, 0.04), 0 2px 8px rgba(13, 43, 48, 0.06)",
    md: "0 4px 16px rgba(13, 43, 48, 0.08), 0 8px 32px rgba(13, 43, 48, 0.06)",
    cardHover: "0 8px 24px rgba(13, 43, 48, 0.10)",
}

// Renders a string that may contain <em>...</em> for the italic gold accent.
export function richTitle(text: string): React.ReactNode {
    if (!text.includes("<em>")) return text
    const parts: React.ReactNode[] = []
    let rest = text
    let i = 0
    while (rest.length) {
        const start = rest.indexOf("<em>")
        if (start === -1) {
            parts.push(rest)
            break
        }
        if (start > 0) parts.push(rest.slice(0, start))
        const end = rest.indexOf("</em>", start)
        const inner = rest.slice(start + 4, end)
        parts.push(
            <em
                key={i++}
                style={{
                    fontStyle: "italic",
                    color: colors.gold,
                    fontWeight: "inherit",
                }}
            >
                {inner}
            </em>
        )
        rest = rest.slice(end + 5)
    }
    return parts
}
