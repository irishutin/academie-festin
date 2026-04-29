// Pillars.tsx — 3-column "what we do" grid
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Pillar {
    title: string
    desc: string
    icon: string
}

interface Props {
    pillars: Pillar[]
}

const ICONS: Record<string, React.ReactNode> = {
    compass: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
    ),
    heart: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
    ),
    award: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="8" r="7" />
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
    ),
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Pillars({
    pillars = [
        {
            icon: "compass",
            title: "Pédagogie active & terrain",
            desc:
                "Mises en situation réelles, pratique intensive en cuisine, stages en restaurant. On apprend en faisant.",
        },
        {
            icon: "heart",
            title: "Accompagnement global",
            desc:
                "Suivi social, mobilité, garde d'enfants, logement. Nous ne formons pas un métier, nous accompagnons une personne.",
        },
        {
            icon: "award",
            title: "Expertise sectorielle",
            desc:
                "Programmes conçus avec des chef·fes et restaurateur·rices, ancrés dans la réalité du métier.",
        },
    ],
}: Props) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            {pillars.map((p, i) => (
                <div
                    key={i}
                    style={{
                        display: "flex",
                        gap: 18,
                        padding: 20,
                        background: colors.cream,
                        borderRadius: 12,
                        borderLeft: "3px solid transparent",
                    }}
                >
                    <div
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 10,
                            background: "#fff",
                            color: colors.teal,
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0,
                        }}
                    >
                        {ICONS[p.icon] || ICONS.award}
                    </div>
                    <div>
                        <h4
                            style={{
                                fontSize: 16,
                                fontWeight: 700,
                                margin: "0 0 4px",
                                color: colors.ink,
                            }}
                        >
                            {p.title}
                        </h4>
                        <p
                            style={{
                                fontSize: 14,
                                color: colors.inkMid,
                                lineHeight: 1.5,
                                margin: 0,
                            }}
                        >
                            {p.desc}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}

addPropertyControls(Pillars, {
    pillars: {
        type: ControlType.Array,
        control: {
            type: ControlType.Object,
            controls: {
                icon: {
                    type: ControlType.Enum,
                    defaultValue: "award",
                    options: ["compass", "heart", "award"],
                },
                title: {
                    type: ControlType.String,
                    defaultValue: "Pillar title",
                },
                desc: {
                    type: ControlType.String,
                    defaultValue: "Pillar description",
                    displayTextArea: true,
                },
            },
        },
        defaultValue: [
            {
                icon: "compass",
                title: "Pédagogie active & terrain",
                desc:
                    "Mises en situation réelles, pratique intensive en cuisine, stages en restaurant.",
            },
            {
                icon: "heart",
                title: "Accompagnement global",
                desc:
                    "Suivi social, mobilité, garde d'enfants, logement. Nous accompagnons une personne.",
            },
            {
                icon: "award",
                title: "Expertise sectorielle",
                desc:
                    "Programmes conçus avec des chef·fes et restaurateur·rices.",
            },
        ],
    },
})
