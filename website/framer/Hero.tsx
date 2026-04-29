// Hero.tsx — top-of-page hero with photo, gold pill, italic accent, stats
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors, richTitle } from "./tokens"

interface StatItem {
    value: string
    unit: string
    label: string
}

interface Props {
    pill: string
    title: string
    lede: string
    primaryCta: string
    secondaryCta: string
    photo: { src: string }
    stats: StatItem[]
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Hero({
    pill = "Certifié Qualiopi",
    title = "Se former, évoluer, <em>accéder à l'emploi</em> dans la restauration",
    lede = "L'Académie Festin forme les professionnel·les de la restauration et accompagne les publics éloignés de l'emploi vers des parcours exigeants, humains et certifiants.",
    primaryCta = "Découvrir nos formations",
    secondaryCta = "Nous contacter",
    photo,
    stats = [
        { value: "35", unit: "ans", label: "d'expérience terrain" },
        { value: "1000", unit: "+", label: "personnes formées" },
        { value: "96", unit: "%", label: "satisfaction stagiaires" },
        { value: "130", unit: "/an", label: "capacité actuelle" },
    ],
}: Props) {
    return (
        <section
            style={{
                position: "relative",
                background: colors.tealDeep,
                color: "#fff",
                padding: "180px 32px 96px",
                overflow: "hidden",
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            {/* grid bg */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                    pointerEvents: "none",
                }}
            />
            {/* photo */}
            {photo?.src && (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: `url(${photo.src}) center/cover no-repeat`,
                        opacity: 0.18,
                    }}
                />
            )}
            <div
                style={{
                    position: "relative",
                    zIndex: 2,
                    maxWidth: 1200,
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "1.4fr 1fr",
                    gap: 72,
                    alignItems: "center",
                }}
            >
                <div>
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            background: "rgba(232,168,37,0.16)",
                            border: "1px solid rgba(232,168,37,0.4)",
                            color: colors.goldLight,
                            padding: "6px 14px",
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 24,
                        }}
                    >
                        ✦ {pill}
                    </span>
                    <h1
                        style={{
                            fontSize: 64,
                            lineHeight: 1.08,
                            letterSpacing: "-0.015em",
                            fontWeight: 700,
                            margin: "0 0 24px",
                            maxWidth: 720,
                        }}
                    >
                        {richTitle(title)}
                    </h1>
                    <p
                        style={{
                            fontSize: 18,
                            lineHeight: 1.7,
                            color: "rgba(255,255,255,0.82)",
                            margin: "0 0 36px",
                            maxWidth: 580,
                        }}
                    >
                        {lede}
                    </p>
                    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                        <button
                            style={{
                                padding: "14px 26px",
                                borderRadius: 6,
                                background: colors.gold,
                                color: colors.ink,
                                border: "none",
                                fontSize: 15,
                                fontWeight: 700,
                                fontFamily: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            {primaryCta} →
                        </button>
                        <button
                            style={{
                                padding: "12px 24px",
                                borderRadius: 6,
                                background: "transparent",
                                color: "#fff",
                                border: "2px solid rgba(255,255,255,0.6)",
                                fontSize: 15,
                                fontWeight: 700,
                                fontFamily: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            {secondaryCta}
                        </button>
                    </div>
                </div>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 12,
                    }}
                >
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.10)",
                                borderRadius: 14,
                                padding: 18,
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
                                {s.value}
                                <span style={{ fontSize: 18 }}>{s.unit}</span>
                            </div>
                            <div
                                style={{
                                    fontSize: 12,
                                    color: "rgba(255,255,255,0.7)",
                                    marginTop: 6,
                                    lineHeight: 1.4,
                                }}
                            >
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(Hero, {
    pill: { type: ControlType.String, defaultValue: "Certifié Qualiopi" },
    title: {
        type: ControlType.String,
        defaultValue:
            "Se former, évoluer, <em>accéder à l'emploi</em> dans la restauration",
        displayTextArea: true,
        description: "Wrap words in <em>...</em> for the gold italic accent.",
    },
    lede: {
        type: ControlType.String,
        defaultValue:
            "L'Académie Festin forme les professionnel·les de la restauration et accompagne les publics éloignés de l'emploi vers des parcours exigeants, humains et certifiants.",
        displayTextArea: true,
    },
    primaryCta: {
        type: ControlType.String,
        defaultValue: "Découvrir nos formations",
    },
    secondaryCta: {
        type: ControlType.String,
        defaultValue: "Nous contacter",
    },
    photo: { type: ControlType.ResponsiveImage },
    stats: {
        type: ControlType.Array,
        control: {
            type: ControlType.Object,
            controls: {
                value: { type: ControlType.String, defaultValue: "1000" },
                unit: { type: ControlType.String, defaultValue: "+" },
                label: {
                    type: ControlType.String,
                    defaultValue: "personnes formées",
                },
            },
        },
        defaultValue: [
            { value: "35", unit: "ans", label: "d'expérience terrain" },
            { value: "1000", unit: "+", label: "personnes formées" },
            { value: "96", unit: "%", label: "satisfaction stagiaires" },
            { value: "130", unit: "/an", label: "capacité actuelle" },
        ],
        maxCount: 6,
    },
})
