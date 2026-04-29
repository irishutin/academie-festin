// FormationDetail.tsx — full detail layout for one formation
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors, richTitle } from "./tokens"

interface Props {
    category: string
    title: string
    subtitle: string
    duration: string
    format: string
    price: string
    publicLabel: string
    image: { src: string }
    objectives: string[]
    programme: string[]
    tariff: string
    primaryCta: string
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function FormationDetail({
    category = "Professionnels",
    title = "Prévention des <em>VSS</em>",
    subtitle = "Identifier, prévenir et agir contre les violences sexistes et sexuelles en milieu professionnel.",
    duration = "1 jour (7h)",
    format = "Présentiel — intra ou inter",
    price = "180 €/pers (inter) — 1 500 €/jour (intra)",
    publicLabel = "Tout·e professionnel·le de la restauration",
    image,
    objectives = [
        "Identifier les situations de VSS sur le lieu de travail",
        "Comprendre le cadre légal et les obligations de l'employeur",
        "Mettre en place un protocole de prévention adapté",
        "Réagir avec justesse face à un signalement",
    ],
    programme = [
        "Définitions, cadre légal, statistiques sectorielles",
        "Cas pratiques issus de situations réelles en cuisine et en salle",
        "Construction d'un protocole de signalement",
        "Atelier de mise en situation : posture du référent",
    ],
    tariff = "180 € net / personne en inter — 1 500 € net / jour pour un groupe en intra (jusqu'à 12 personnes). Prise en charge OPCO possible.",
    primaryCta = "Demander un devis",
}: Props) {
    return (
        <div
            style={{
                fontFamily: "'KoHo', system-ui, sans-serif",
                color: colors.ink,
            }}
        >
            {/* Header */}
            <section
                style={{
                    background: colors.tealDeep,
                    color: "#fff",
                    padding: "120px 32px 64px",
                }}
            >
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <span
                        style={{
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: colors.gold,
                        }}
                    >
                        {category}
                    </span>
                    <h1
                        style={{
                            fontSize: 56,
                            fontWeight: 700,
                            lineHeight: 1.1,
                            margin: "12px 0 18px",
                            maxWidth: 880,
                        }}
                    >
                        {richTitle(title)}
                    </h1>
                    <p
                        style={{
                            fontSize: 18,
                            lineHeight: 1.7,
                            color: "rgba(255,255,255,0.78)",
                            maxWidth: 680,
                            margin: 0,
                        }}
                    >
                        {subtitle}
                    </p>
                </div>
            </section>
            {/* Body */}
            <section
                style={{ padding: "72px 32px", background: colors.offWhite }}
            >
                <div
                    style={{
                        maxWidth: 1200,
                        margin: "0 auto",
                        display: "grid",
                        gridTemplateColumns: "1fr 360px",
                        gap: 56,
                        alignItems: "flex-start",
                    }}
                >
                    <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
                        {image?.src && (
                            <div
                                style={{
                                    borderRadius: 14,
                                    overflow: "hidden",
                                    aspectRatio: "16/9",
                                    background: colors.cream,
                                }}
                            >
                                <img
                                    src={image.src}
                                    alt=""
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>
                        )}
                        <div>
                            <span
                                style={{
                                    fontSize: 12,
                                    fontWeight: 700,
                                    letterSpacing: "0.14em",
                                    textTransform: "uppercase",
                                    color: colors.teal,
                                }}
                            >
                                Objectifs pédagogiques
                            </span>
                            <h2
                                style={{
                                    fontSize: 24,
                                    fontWeight: 700,
                                    margin: "8px 0 18px",
                                }}
                            >
                                Ce que vous apprendrez
                            </h2>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: "14px 28px",
                                }}
                            >
                                {objectives.map((o, i) => (
                                    <li
                                        key={i}
                                        style={{
                                            position: "relative",
                                            paddingLeft: 28,
                                            fontSize: 15,
                                            lineHeight: 1.55,
                                            color: colors.inkMid,
                                        }}
                                    >
                                        <span
                                            style={{
                                                position: "absolute",
                                                left: 0,
                                                top: 8,
                                                width: 14,
                                                height: 14,
                                                borderRadius: "50%",
                                                background: colors.gold,
                                                boxShadow:
                                                    "0 0 0 4px rgba(232,168,37,0.18)",
                                            }}
                                        />
                                        {o}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <span
                                style={{
                                    fontSize: 12,
                                    fontWeight: 700,
                                    letterSpacing: "0.14em",
                                    textTransform: "uppercase",
                                    color: colors.teal,
                                }}
                            >
                                Programme
                            </span>
                            <h2
                                style={{
                                    fontSize: 24,
                                    fontWeight: 700,
                                    margin: "8px 0 18px",
                                }}
                            >
                                Le déroulé pas à pas
                            </h2>
                            <ol
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    counterReset: "prog",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 14,
                                }}
                            >
                                {programme.map((p, i) => (
                                    <li
                                        key={i}
                                        style={{
                                            position: "relative",
                                            padding: "18px 22px 18px 64px",
                                            background: colors.cream,
                                            borderRadius: 10,
                                            borderLeft: `3px solid ${colors.teal}`,
                                            fontSize: 15,
                                            lineHeight: 1.55,
                                        }}
                                    >
                                        <span
                                            style={{
                                                position: "absolute",
                                                left: 22,
                                                top: 18,
                                                fontWeight: 700,
                                                color: colors.teal,
                                                fontSize: 14,
                                                letterSpacing: "0.04em",
                                            }}
                                        >
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        {p}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div>
                            <span
                                style={{
                                    fontSize: 12,
                                    fontWeight: 700,
                                    letterSpacing: "0.14em",
                                    textTransform: "uppercase",
                                    color: colors.gold,
                                }}
                            >
                                Tarifs &amp; financement
                            </span>
                            <h2
                                style={{
                                    fontSize: 24,
                                    fontWeight: 700,
                                    margin: "8px 0 18px",
                                }}
                            >
                                Comment financer cette formation
                            </h2>
                            <div
                                style={{
                                    padding: "24px 28px",
                                    background:
                                        "linear-gradient(135deg, rgba(232,168,37,0.10) 0%, rgba(232,168,37,0.04) 100%)",
                                    border:
                                        "1px solid rgba(232,168,37,0.30)",
                                    borderRadius: 12,
                                    fontSize: 15,
                                    lineHeight: 1.7,
                                }}
                            >
                                {tariff}
                            </div>
                        </div>
                    </div>
                    {/* Sidebar */}
                    <aside
                        style={{
                            position: "sticky",
                            top: 100,
                            display: "flex",
                            flexDirection: "column",
                            gap: 16,
                        }}
                    >
                        <div
                            style={{
                                background: "#fff",
                                border: `1px solid ${colors.line}`,
                                borderRadius: 14,
                                padding: 28,
                            }}
                        >
                            <h4
                                style={{
                                    fontSize: 18,
                                    fontWeight: 700,
                                    margin: "0 0 18px",
                                }}
                            >
                                L'essentiel
                            </h4>
                            {[
                                ["Durée", duration],
                                ["Format", format],
                                ["Tarif", price],
                                ["Public", publicLabel],
                            ].map(([lbl, v], i) => (
                                <div
                                    key={i}
                                    style={{ marginBottom: 16 }}
                                >
                                    <div
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 700,
                                            letterSpacing: "0.10em",
                                            textTransform: "uppercase",
                                            color: colors.inkSoft,
                                            marginBottom: 4,
                                        }}
                                    >
                                        {lbl}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: 15,
                                            fontWeight: 600,
                                            color: colors.ink,
                                            lineHeight: 1.4,
                                        }}
                                    >
                                        {v}
                                    </div>
                                </div>
                            ))}
                            <button
                                style={{
                                    width: "100%",
                                    padding: "14px 26px",
                                    borderRadius: 6,
                                    background: colors.gold,
                                    color: colors.ink,
                                    border: "none",
                                    fontSize: 15,
                                    fontWeight: 700,
                                    fontFamily: "inherit",
                                    cursor: "pointer",
                                    marginTop: 8,
                                }}
                            >
                                {primaryCta} →
                            </button>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    )
}

addPropertyControls(FormationDetail, {
    category: { type: ControlType.String, defaultValue: "Professionnels" },
    title: {
        type: ControlType.String,
        defaultValue: "Prévention des <em>VSS</em>",
        displayTextArea: true,
    },
    subtitle: {
        type: ControlType.String,
        defaultValue:
            "Identifier, prévenir et agir contre les violences sexistes et sexuelles en milieu professionnel.",
        displayTextArea: true,
    },
    image: { type: ControlType.ResponsiveImage },
    duration: { type: ControlType.String, defaultValue: "1 jour (7h)" },
    format: {
        type: ControlType.String,
        defaultValue: "Présentiel — intra ou inter",
    },
    price: {
        type: ControlType.String,
        defaultValue: "180 €/pers (inter) — 1 500 €/jour (intra)",
    },
    publicLabel: {
        type: ControlType.String,
        defaultValue: "Tout·e professionnel·le de la restauration",
    },
    objectives: {
        type: ControlType.Array,
        control: { type: ControlType.String },
        defaultValue: [
            "Identifier les situations de VSS sur le lieu de travail",
            "Comprendre le cadre légal et les obligations de l'employeur",
            "Mettre en place un protocole de prévention adapté",
            "Réagir avec justesse face à un signalement",
        ],
    },
    programme: {
        type: ControlType.Array,
        control: { type: ControlType.String },
        defaultValue: [
            "Définitions, cadre légal, statistiques sectorielles",
            "Cas pratiques issus de situations réelles",
            "Construction d'un protocole de signalement",
            "Atelier de mise en situation : posture du référent",
        ],
    },
    tariff: {
        type: ControlType.String,
        defaultValue:
            "180 € net / personne en inter — 1 500 € net / jour pour un groupe en intra. Prise en charge OPCO possible.",
        displayTextArea: true,
    },
    primaryCta: {
        type: ControlType.String,
        defaultValue: "Demander un devis",
    },
})
