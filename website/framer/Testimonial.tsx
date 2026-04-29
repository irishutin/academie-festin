// Testimonial.tsx — light or dark testimonial card
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Props {
    quote: string
    author: string
    role: string
    tone: "light" | "dark"
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Testimonial({
    quote = "Cette formation a transformé notre manière de manager. Concrète, exigeante, humaine — et utile dès le lundi suivant.",
    author = "Claire M.",
    role = "Cheffe d'équipe, Les Bords de Mer",
    tone = "light",
}: Props) {
    const dark = tone === "dark"
    return (
        <div
            style={{
                background: dark ? colors.tealDeep : "#fff",
                color: dark ? "#fff" : colors.ink,
                borderRadius: 14,
                padding: dark ? 36 : 28,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            <div
                style={{
                    fontSize: 48,
                    color: dark ? colors.goldLight : colors.gold,
                    lineHeight: 0.6,
                    fontWeight: 700,
                }}
            >
                "
            </div>
            <p
                style={{
                    fontStyle: "italic",
                    fontSize: dark ? 18 : 16,
                    lineHeight: 1.6,
                    color: dark ? "rgba(255,255,255,0.92)" : colors.ink,
                    margin: 0,
                }}
            >
                {quote}
            </p>
            <div>
                <div
                    style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: dark ? colors.goldLight : colors.teal,
                        letterSpacing: "0.04em",
                    }}
                >
                    — {author}
                </div>
                <div
                    style={{
                        fontSize: 12,
                        color: dark ? "rgba(255,255,255,0.6)" : colors.inkSoft,
                        marginTop: 2,
                    }}
                >
                    {role}
                </div>
            </div>
        </div>
    )
}

addPropertyControls(Testimonial, {
    quote: {
        type: ControlType.String,
        defaultValue:
            "Cette formation a transformé notre manière de manager. Concrète, exigeante, humaine.",
        displayTextArea: true,
    },
    author: { type: ControlType.String, defaultValue: "Claire M." },
    role: {
        type: ControlType.String,
        defaultValue: "Cheffe d'équipe, Les Bords de Mer",
    },
    tone: {
        type: ControlType.Enum,
        defaultValue: "light",
        options: ["light", "dark"],
        optionTitles: ["Light", "Dark"],
        displaySegmentedControl: true,
    },
})
