# Framer Components — Académie Festin

This folder contains the website's React components rewritten as **Framer Code Components** (`.tsx`). You can import them directly into a Framer project, drop them on the canvas, and edit their props through Framer's right-side panel.

## How to import into Framer

1. Open your Framer project.
2. In the left sidebar, click **Assets → Code → +** (New Code File).
3. Copy the contents of one of the `.tsx` files in this folder into Framer's editor (one component = one Framer code file). Paste them with the same filename.
4. Repeat for every component you need. Start with `tokens.tsx` and `Hero.tsx`.
5. Drag the component from the **Insert panel** onto the canvas.
6. Edit text, colors, photos and layout props from the right-side **Properties panel**.

## File map

| File | What it is | Framer use |
|---|---|---|
| `tokens.tsx` | Color and font constants exported as JS values | Imported by every other component |
| `Hero.tsx` | Hero banner with title, lede, CTAs, stats grid | Drop on a page; edit copy + photo |
| `Pillars.tsx` | 3-column "what we do" pillar grid | Edit pillar titles/descriptions/icons |
| `PublicsSplit.tsx` | Two-audience split card | Edit each side's photo + copy |
| `FormationCard.tsx` | Single formation card (image + meta + CTA) | Drop multiple, one per formation |
| `FormationDetail.tsx` | Full detail page hero + objectives + programme | Use as a layout for individual formation pages |
| `Testimonial.tsx` | Single testimonial card (light or dark variant) | Drop multiple, switch tone via toggle |
| `ContactForm.tsx` | Contact form with success state | Drop on contact page |
| `Footer.tsx` | Brand + 3 link columns + legal | Drop at bottom of every page |
| `Stat.tsx` | Single stat block | Combine in a grid |
| `Eyebrow.tsx` | The branded uppercase eyebrow label | Reuse before any heading |

## Conventions used

- **TypeScript / React**. Framer expects `.tsx`.
- **`addPropertyControls`** declares which props the user can edit on the canvas.
- **Inline styles** — no external CSS file. Framer sandboxes each component, so all styling is in the component itself, referencing tokens from `tokens.tsx`.
- **`@framerSupportedLayoutWidth` / `@framerSupportedLayoutHeight`** — JSDoc directives that tell Framer the component is responsive (`any`) or fixed.
- **Image props** use `ControlType.ResponsiveImage`. The user can drag any image directly onto the slot in Framer.
- **Italic gold accent** — pass `<em>some words</em>` inside the title prop and Framer renders it with the gold italic style.

## Notes

- Brand fonts: I assume **KoHo** is loaded in the Framer project's site-wide settings (Project → Fonts → Add Custom). If not, components fall back to the system stack.
- Lucide icons are not directly available in Framer's runtime — I've replaced icon JSX with inline SVGs for portability.
- The hash router from the HTML version doesn't apply in Framer — use Framer's own page navigation between pages, and link CTAs via Framer's link panel rather than props.
