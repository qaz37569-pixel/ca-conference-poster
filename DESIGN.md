# Design Brief

## Direction

Conference Professional — Elegant tool for generating formal ICAI conference posters with deep maroon branding, cream accents, and refined minimalism.

## Tone

Refined luxury meeting professional formality — bold conference branding (deep red/maroon) with no unnecessary decoration. Pure functional elegance.

## Differentiation

Asymmetric two-column layout: compact left control panel recedes against large right poster preview, letting the poster dominate the visual hierarchy.

## Color Palette

| Token      | OKLCH           | Role                          |
| ---------- | --------------- | ----------------------------- |
| background | 0.14 0.02 270   | Dark charcoal surface         |
| foreground | 0.92 0.01 260   | Near-white text               |
| card       | 0.20 0.02 270   | Elevated surface              |
| primary    | 0.35 0.22 30    | Deep maroon conference brand  |
| accent     | 0.88 0.1 65     | Cream/gold elegant highlights |
| muted      | 0.22 0.02 270   | Subtle UI elements            |

## Typography

- Display: Lora — elegant serif for headings, matches formal conference aesthetic
- Body: DM Sans — clean professional sans-serif for UI labels and body text
- Scale: hero `text-4xl font-bold`, labels `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Minimal shadow hierarchy; the poster preview is the focal point. Control panel uses white surface for maximum contrast and usability. No decorative depth.

## Structural Zones

| Zone      | Background           | Border        | Notes                                 |
| --------- | -------------------- | ------------- | ------------------------------------- |
| Header    | `card` with top pad  | `border-b primary` | Title + subtitle, elegant serif    |
| Left Panel| `card` elevated      | `border-r muted` | White surface for control readability|
| Poster    | transparent          | subtle shadow | Large 9:16 portrait preview, centered |
| Footer    | `background`         | `border-t muted` | If needed, minimal                   |

## Spacing & Rhythm

Spacious density; sections separated by 2rem gaps, micro-spacing 0.5rem to 1rem within controls. Poster preview dominates right column with breathing room.

## Component Patterns

- Buttons: Primary (maroon), secondary (outline), ghost (text only). Rounded 6px, 12px padding.
- Input Fields: White background with dark text, 8px border-radius, subtle focus ring (primary).
- Cards: 0.20 0.02 270 surface with subtle 1px border, 12px padding.

## Motion

- Entrance: Fade + subtle scale on load (150ms).
- Hover: Button states with opacity change, no lift. Input focus ring animates (100ms).
- Upload/Crop: Modal entrance with fade, content fade-in (200ms).

## Constraints

- Poster frame (9:16 aspect ratio) must always be centered and visible.
- No animations on poster preview itself — static, stable reference.
- Input fields always white for accessibility contrast.
- Accent color used sparingly: buttons, focus states, badges only.

## Signature Detail

White control panel on dark background creates a clean functional "control deck" metaphor, elevating the tool's professionalism while the maroon-branded poster preview commands the visual stage.
