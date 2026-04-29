// ContactForm.tsx — contact form with success state
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Props {
    title: string
    subtitle: string
    successMessage: string
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function ContactForm({
    title = "Écrivez-nous",
    subtitle = "Nous revenons vers vous rapidement avec une proposition adaptée à votre besoin.",
    successMessage = "Merci, votre message a été envoyé. Nous vous répondrons sous 48h.",
}: Props) {
    const [sent, setSent] = React.useState(false)

    const fieldStyle: React.CSSProperties = {
        width: "100%",
        fontFamily: "inherit",
        fontSize: 15,
        padding: "12px 14px",
        border: `2px solid ${colors.line}`,
        borderRadius: 8,
        background: "#fff",
        color: colors.ink,
        outline: "none",
        boxSizing: "border-box",
    }
    const labelStyle: React.CSSProperties = {
        display: "block",
        fontSize: 12,
        fontWeight: 700,
        color: colors.inkMid,
        letterSpacing: "0.04em",
        marginBottom: 6,
    }

    return (
        <div
            style={{
                background: "#fff",
                borderRadius: 14,
                padding: 36,
                boxShadow: "0 1px 2px rgba(13, 43, 48, 0.04), 0 2px 8px rgba(13, 43, 48, 0.06)",
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            <h3
                style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: colors.ink,
                    margin: "0 0 6px",
                }}
            >
                {title}
            </h3>
            <p
                style={{
                    fontSize: 16,
                    color: colors.inkMid,
                    lineHeight: 1.55,
                    margin: "0 0 24px",
                }}
            >
                {subtitle}
            </p>
            {sent ? (
                <div
                    style={{
                        background: colors.tealTint,
                        borderLeft: `3px solid ${colors.teal}`,
                        borderRadius: "0 8px 8px 0",
                        padding: "16px 18px",
                        color: colors.tealDark,
                        fontSize: 14,
                    }}
                >
                    <b>{successMessage}</b>
                </div>
            ) : (
                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        setSent(true)
                    }}
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 12,
                            marginBottom: 16,
                        }}
                    >
                        <div>
                            <label style={labelStyle}>Prénom</label>
                            <input style={fieldStyle} required />
                        </div>
                        <div>
                            <label style={labelStyle}>Nom</label>
                            <input style={fieldStyle} required />
                        </div>
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={labelStyle}>Email</label>
                        <input
                            type="email"
                            style={fieldStyle}
                            required
                            placeholder="vous@exemple.fr"
                        />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={labelStyle}>Organisation</label>
                        <input
                            style={fieldStyle}
                            placeholder="Restaurant, OPCO, collectivité…"
                        />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={labelStyle}>Message</label>
                        <textarea
                            style={{ ...fieldStyle, minHeight: 100, resize: "vertical" }}
                            placeholder="Votre besoin, votre contexte…"
                        />
                    </div>
                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "14px 26px",
                            borderRadius: 6,
                            background: colors.teal,
                            color: "#fff",
                            border: "none",
                            fontSize: 15,
                            fontWeight: 700,
                            fontFamily: "inherit",
                            cursor: "pointer",
                        }}
                    >
                        Envoyer le message
                    </button>
                </form>
            )}
        </div>
    )
}

addPropertyControls(ContactForm, {
    title: { type: ControlType.String, defaultValue: "Écrivez-nous" },
    subtitle: {
        type: ControlType.String,
        defaultValue:
            "Nous revenons vers vous rapidement avec une proposition adaptée à votre besoin.",
        displayTextArea: true,
    },
    successMessage: {
        type: ControlType.String,
        defaultValue:
            "Merci, votre message a été envoyé. Nous vous répondrons sous 48h.",
        displayTextArea: true,
    },
})
