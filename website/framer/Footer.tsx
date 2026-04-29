// Footer.tsx — brand + 3 link columns + legal
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { colors } from "./tokens"

interface Link {
    label: string
    href: string
}
interface Column {
    heading: string
    links: Link[]
}

interface Props {
    brandName: string
    brandDesc: string
    qualiopiPill: string
    columns: Column[]
    legal: string
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Footer({
    brandName = "Académie Festin",
    brandDesc = "L'Académie Festin est l'organisme de formation de l'association Festin, dédié à la formation des professionnel·les de la restauration et à l'insertion par la cuisine depuis 2015.",
    qualiopiPill = "Certifié Qualiopi",
    columns = [
        {
            heading: "Formations",
            links: [
                { label: "Prévention VSS", href: "" },
                { label: "Management juste", href: "" },
                { label: "Étoiles & Femmes — TFP", href: "" },
                { label: "Étoiles & Femmes — CAP", href: "" },
                { label: "Tournesol — Réfugié·es", href: "" },
            ],
        },
        {
            heading: "L'Académie",
            links: [
                { label: "Qui sommes-nous", href: "" },
                { label: "Notre pédagogie", href: "" },
                { label: "Partenaires", href: "" },
                { label: "Contact", href: "" },
            ],
        },
        {
            heading: "Documents",
            links: [
                { label: "Certificat Qualiopi (PDF)", href: "" },
                { label: "Règlement intérieur", href: "" },
                { label: "CGV", href: "" },
                { label: "Mentions légales", href: "" },
            ],
        },
    ],
    legal = "© 2026 Académie Festin · NDA 93132168513 · Siret 924 202 831 00013",
}: Props) {
    return (
        <footer
            style={{
                background: colors.tealDeep,
                color: "rgba(255,255,255,0.7)",
                padding: "64px 32px 24px",
                fontFamily: "'KoHo', system-ui, sans-serif",
            }}
        >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1.6fr 1fr 1fr 1fr",
                        gap: 48,
                    }}
                >
                    <div>
                        <div
                            style={{
                                fontSize: 22,
                                fontWeight: 700,
                                color: "#fff",
                                marginBottom: 14,
                            }}
                        >
                            {brandName}
                        </div>
                        <p
                            style={{
                                fontSize: 13,
                                lineHeight: 1.6,
                                maxWidth: 320,
                                margin: "0 0 16px",
                            }}
                        >
                            {brandDesc}
                        </p>
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                padding: "6px 12px",
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                borderRadius: 999,
                                fontSize: 12,
                                fontWeight: 700,
                                color: colors.goldLight,
                            }}
                        >
                            ✦ {qualiopiPill}
                        </span>
                    </div>
                    {columns.map((col, ci) => (
                        <div key={ci}>
                            <h5
                                style={{
                                    color: "#fff",
                                    fontSize: 13,
                                    fontWeight: 700,
                                    letterSpacing: "0.04em",
                                    textTransform: "uppercase",
                                    margin: "0 0 14px",
                                }}
                            >
                                {col.heading}
                            </h5>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                }}
                            >
                                {col.links.map((l, li) => (
                                    <li
                                        key={li}
                                        style={{
                                            marginBottom: 8,
                                            fontSize: 13,
                                        }}
                                    >
                                        <a
                                            href={l.href || "#"}
                                            style={{
                                                color: "inherit",
                                                textDecoration: "none",
                                            }}
                                        >
                                            {l.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div
                    style={{
                        marginTop: 48,
                        paddingTop: 20,
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        fontSize: 12,
                        color: "rgba(255,255,255,0.5)",
                    }}
                >
                    {legal}
                </div>
            </div>
        </footer>
    )
}

const linkControl = {
    type: ControlType.Object,
    controls: {
        label: { type: ControlType.String, defaultValue: "Link" },
        href: { type: ControlType.Link, defaultValue: "" },
    },
}

const columnControl = {
    type: ControlType.Object,
    controls: {
        heading: { type: ControlType.String, defaultValue: "Heading" },
        links: {
            type: ControlType.Array,
            control: linkControl,
            defaultValue: [],
        },
    },
}

addPropertyControls(Footer, {
    brandName: { type: ControlType.String, defaultValue: "Académie Festin" },
    brandDesc: {
        type: ControlType.String,
        defaultValue:
            "L'Académie Festin est l'organisme de formation de l'association Festin.",
        displayTextArea: true,
    },
    qualiopiPill: {
        type: ControlType.String,
        defaultValue: "Certifié Qualiopi",
    },
    columns: {
        type: ControlType.Array,
        control: columnControl as any,
        maxCount: 4,
    },
    legal: {
        type: ControlType.String,
        defaultValue:
            "© 2026 Académie Festin · NDA 93132168513 · Siret 924 202 831 00013",
        displayTextArea: true,
    },
})
