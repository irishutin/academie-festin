// PublicsSplit.tsx — two-audience side-by-side cards
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Side {
    tag: string
    title: string
    desc: string
    cta: string
    image: { src: string }
}

interface Props {
    left: Side
    right: Side
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function PublicsSplit({
    left = {
        tag: "Professionnels de la restauration",
        title: "Restaurateurs, managers & équipes",
        desc:
            "Formations continues courtes pour faire évoluer les pratiques en salle et en cuisine.",
        cta: "Voir les formations continues",
        image: { src: "" },
    },
    right = {
        tag: "Personnes en insertion",
        title: "Publics éloignés de l'emploi",
        desc:
            "Parcours métiers diplômants pour les femmes éloignées de l'emploi et les réfugié·es.",
        cta: "Voir les parcours d'insertion",
        image: { src: "" },
    },
}: Props) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            {[left, right].map((s, i) => (
                <div
                    key={i}
                    style={{
                        position: "relative",
                        borderRadius: 14,
                        overflow: "hidden",
                        minHeight: 480,
                        color: "#fff",
                        padding: 32,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: s.image?.src
                                ? `url(${s.image.src}) center/cover no-repeat`
                                : colors.tealDeep,
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(180deg, rgba(10,45,51,0) 30%, rgba(10,45,51,0.85) 100%)",
                        }}
                    />
                    <div style={{ position: "relative", zIndex: 2 }}>
                        <span
                            style={{
                                display: "inline-block",
                                background: colors.gold,
                                color: colors.ink,
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                padding: "5px 12px",
                                borderRadius: 999,
                                marginBottom: 14,
                            }}
                        >
                            {s.tag}
                        </span>
                        <h3
                            style={{
                                fontSize: 30,
                                fontWeight: 700,
                                margin: "0 0 10px",
                                lineHeight: 1.2,
                            }}
                        >
                            {s.title}
                        </h3>
                        <p
                            style={{
                                fontSize: 14,
                                color: "rgba(255,255,255,0.85)",
                                lineHeight: 1.55,
                                margin: "0 0 16px",
                                maxWidth: 460,
                            }}
                        >
                            {s.desc}
                        </p>
                        <span
                            style={{
                                color: colors.goldLight,
                                fontSize: 14,
                                fontWeight: 700,
                            }}
                        >
                            {s.cta} →
                        </span>
                    </div>
                </div>
            ))}
        </div>
    )
}

const sideControls = {
    type: ControlType.Object,
    controls: {
        tag: {
            type: ControlType.String,
            defaultValue: "Tag",
        },
        title: { type: ControlType.String, defaultValue: "Title" },
        desc: {
            type: ControlType.String,
            defaultValue: "Description",
            displayTextArea: true,
        },
        cta: {
            type: ControlType.String,
            defaultValue: "Voir plus",
        },
        image: { type: ControlType.ResponsiveImage },
    },
}

addPropertyControls(PublicsSplit, {
    left: sideControls as any,
    right: sideControls as any,
})
