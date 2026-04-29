// Eyebrow.tsx — branded uppercase tag label
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Props {
    text: string
    tone: "teal" | "gold"
}

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function Eyebrow({ text = "Eyebrow", tone = "teal" }: Props) {
    return (
        <span
            style={{
                display: "inline-block",
                fontFamily: "'KoHo', system-ui, sans-serif",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: tone === "gold" ? colors.gold : colors.teal,
            }}
        >
            {text}
        </span>
    )
}

addPropertyControls(Eyebrow, {
    text: { type: ControlType.String, defaultValue: "Eyebrow" },
    tone: {
        type: ControlType.Enum,
        defaultValue: "teal",
        options: ["teal", "gold"],
        optionTitles: ["Teal", "Gold"],
        displaySegmentedControl: true,
    },
})
