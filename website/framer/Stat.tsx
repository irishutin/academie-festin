// Stat.tsx — single hero/metric stat block
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Props {
    value: string
    unit: string
    label: string
    onDark: boolean
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Stat({
    value = "1000",
    unit = "+",
    label = "personnes formées",
    onDark = true,
}: Props) {
    return (
        <div
            style={{
                background: onDark
                    ? "rgba(255,255,255,0.05)"
                    : colors.cream,
                border: onDark
                    ? "1px solid rgba(255,255,255,0.10)"
                    : `1px solid ${colors.line}`,
                borderRadius: 14,
                padding: 18,
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            <div
                style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: colors.gold,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                }}
            >
                {value}
                <span style={{ fontSize: 18 }}>{unit}</span>
            </div>
            <div
                style={{
                    fontSize: 12,
                    color: onDark ? "rgba(255,255,255,0.7)" : colors.inkMid,
                    marginTop: 6,
                    lineHeight: 1.4,
                }}
            >
                {label}
            </div>
        </div>
    )
}

addPropertyControls(Stat, {
    value: { type: ControlType.String, defaultValue: "1000" },
    unit: { type: ControlType.String, defaultValue: "+" },
    label: {
        type: ControlType.String,
        defaultValue: "personnes formées",
        displayTextArea: true,
    },
    onDark: {
        type: ControlType.Boolean,
        defaultValue: true,
        enabledTitle: "Dark BG",
        disabledTitle: "Light BG",
    },
})
