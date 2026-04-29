// FormationCard.tsx — single formation card with image + meta + CTA
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Props {
    category: string
    title: string
    desc: string
    duration: string
    format: string
    price: string
    publicLabel: string
    image: { src: string }
    href: string
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function FormationCard({
    category = "Professionnels",
    title = "Prévention des VSS en restauration",
    desc = "Identifier, prévenir et agir contre les violences sexistes et sexuelles en milieu professionnel.",
    duration = "1 jour (7h)",
    format = "Présentiel",
    price = "180 €/pers",
    publicLabel = "Tout·e professionnel·le",
    image,
    href = "",
}: Props) {
    const Wrapper: any = href ? "a" : "div"
    return (
        <Wrapper
            href={href || undefined}
            style={{
                background: "#fff",
                border: `1px solid ${colors.line}`,
                borderRadius: 14,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                fontFamily: "'KoHo', system-ui, sans-serif",
                color: colors.ink,
                textDecoration: "none",
            }}
        >
            <div
                style={{
                    position: "relative",
                    aspectRatio: "16/9",
                    overflow: "hidden",
                    background: colors.cream,
                }}
            >
                {image?.src && (
                    <img
                        src={image.src}
                        alt=""
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                        }}
                    />
                )}
            </div>
            <div
                style={{
                    padding: 24,
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                }}
            >
                <span
                    style={{
                        display: "inline-block",
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: colors.teal,
                        marginBottom: 8,
                    }}
                >
                    {category}
                </span>
                <h3
                    style={{
                        fontSize: 20,
                        fontWeight: 700,
                        margin: "0 0 8px",
                        lineHeight: 1.3,
                    }}
                >
                    {title}
                </h3>
                <p
                    style={{
                        fontSize: 14,
                        color: colors.inkMid,
                        lineHeight: 1.5,
                        margin: "0 0 16px",
                        flex: 1,
                    }}
                >
                    {desc}
                </p>
                <div
                    style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginBottom: 18,
                    }}
                >
                    {[duration, format, price].filter(Boolean).map((c, i) => (
                        <span
                            key={i}
                            style={{
                                fontSize: 11,
                                fontWeight: 700,
                                padding: "4px 10px",
                                borderRadius: 999,
                                background: colors.tealTint,
                                color: colors.teal,
                            }}
                        >
                            {c}
                        </span>
                    ))}
                </div>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingTop: 16,
                        borderTop: `1px solid ${colors.line}`,
                    }}
                >
                    <span
                        style={{
                            color: colors.gold,
                            fontSize: 14,
                            fontWeight: 700,
                        }}
                    >
                        Voir le détail →
                    </span>
                    <span
                        style={{
                            fontSize: 11,
                            color: colors.inkSoft,
                            fontWeight: 600,
                            textAlign: "right",
                            maxWidth: 200,
                        }}
                    >
                        {publicLabel}
                    </span>
                </div>
            </div>
        </Wrapper>
    )
}

addPropertyControls(FormationCard, {
    category: {
        type: ControlType.Enum,
        defaultValue: "Professionnels",
        options: ["Professionnels", "Insertion"],
    },
    title: {
        type: ControlType.String,
        defaultValue: "Prévention des VSS en restauration",
        displayTextArea: true,
    },
    desc: {
        type: ControlType.String,
        defaultValue:
            "Identifier, prévenir et agir contre les violences sexistes et sexuelles en milieu professionnel.",
        displayTextArea: true,
    },
    image: { type: ControlType.ResponsiveImage },
    duration: { type: ControlType.String, defaultValue: "1 jour (7h)" },
    format: { type: ControlType.String, defaultValue: "Présentiel" },
    price: { type: ControlType.String, defaultValue: "180 €/pers" },
    publicLabel: {
        type: ControlType.String,
        defaultValue: "Tout·e professionnel·le",
    },
    href: {
        type: ControlType.Link,
        defaultValue: "",
    },
})
