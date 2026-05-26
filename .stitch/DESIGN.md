---
name: MAEKr
colors:
  # — Surfaces (neutral, near-monochrome) —
  surface: '#ffffff'                       # --background (light) — page canvas
  surface-bright: '#ffffff'                # --card / --popover
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fafafa'         # --secondary-foreground tints / sidebar
  surface-container: '#f5f5f5'             # --muted / --secondary / --accent
  surface-container-high: '#f5f5f5'
  surface-container-highest: '#e5e5e5'
  surface-dim: '#f5f5f5'
  # — Text on surface —
  on-surface: '#0a0a0a'                    # --foreground — primary text
  on-surface-variant: '#6b6b6b'            # --muted-foreground — secondary text
  # — Inverse (the near-black solid button + dark sections) —
  inverse-surface: '#141414'               # --primary (light) — solid CTA fill / wordmark chip
  inverse-on-surface: '#fafafa'            # --primary-foreground — text on solid CTA
  # — Primary = the single brand accent (electric violet) —
  primary: '#7c3aed'                       # --brand — point color, links, ring, accents
  on-primary: '#fafafa'                    # --brand-foreground
  primary-container: '#f3ecfe'             # --brand-muted (≈8% violet tint on white)
  on-primary-container: '#5b21b6'
  inverse-primary: '#a78bfa'               # --brand (dark mode) — lighter violet
  # — Secondary / tertiary roles —
  secondary: '#f5f5f5'                     # --secondary
  on-secondary: '#171717'                  # --secondary-foreground
  secondary-container: '#f5f5f5'
  on-secondary-container: '#171717'
  tertiary: '#525252'                      # mid-grey (chart-3) — meta / mono labels
  on-tertiary: '#ffffff'
  # — Lines —
  outline: '#e5e5e5'                       # --border / --input — hairline dividers
  outline-variant: '#e5e5e5'
  surface-tint: '#7c3aed'
  # — Status —
  error: '#dc2626'                         # --destructive (light)
  on-error: '#ffffff'
  error-container: '#fee2e2'
  on-error-container: '#991b1b'
  # — Anchors —
  background: '#ffffff'
  on-background: '#0a0a0a'
  surface-variant: '#f5f5f5'
typography:
  display-hero:
    fontFamily: Geist Variable
    fontSize: 84px        # clamp(2.5rem, 7vw, 5.25rem) — fluid; 84px is the cap
    fontWeight: '600'
    lineHeight: 82px      # leading-[0.98]
    letterSpacing: -0.03em
  headline-section:
    fontFamily: Geist Variable
    fontSize: 48px        # text-5xl cap (3xl→5xl responsive)
    fontWeight: '600'
    lineHeight: 53px      # leading-[1.1]
    letterSpacing: -0.025em
  title-manifesto:
    fontFamily: Geist Variable
    fontSize: 24px        # text-xl→2xl
    fontWeight: '500'
    lineHeight: 32px      # leading-snug
    letterSpacing: -0.02em
  title-card:
    fontFamily: Geist Variable
    fontSize: 18px        # member name (text-lg) / 24px for project name
    fontWeight: '600'
    lineHeight: 22px      # leading-tight
    letterSpacing: -0.02em
  stat-value:
    fontFamily: Geist Variable
    fontSize: 48px        # text-4xl→5xl, tabular-nums
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  body-lead:
    fontFamily: Geist Variable
    fontSize: 18px        # hero sub / section description (text-base→lg)
    fontWeight: '400'
    lineHeight: 29px      # leading-relaxed (1.625)
    letterSpacing: -0.011em
  body-base:
    fontFamily: Geist Variable
    fontSize: 14px        # card copy, list text (text-sm)
    fontWeight: '400'
    lineHeight: 23px      # leading-relaxed
    letterSpacing: -0.011em
  label-mono:
    fontFamily: ui-monospace
    fontSize: 12px        # kickers, section index, eyebrows (text-xs)
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.2em  # uppercase tracking-[0.2em] / tracking-widest
  badge-mono:
    fontFamily: ui-monospace
    fontSize: 13px        # skill / tag chips (font-mono ~0.8rem)
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: '0'
rounded:
  sm: 0.375rem    # --radius-sm  (6px)
  DEFAULT: 0.5rem # --radius-md  (8px) — buttons, inputs
  md: 0.5rem
  lg: 0.625rem    # --radius-lg  (10px)
  xl: 0.875rem    # --radius-xl  (14px) — cards
  2xl: 1.125rem   # --radius-2xl (18px) — large panels (stats grid, form, contact)
  3xl: 1.375rem
  4xl: 1.625rem   # badges resolve to pill against their short height
  full: 9999px    # status dots, availability pill
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  section-y-mobile: 80px    # py-20
  section-y-desktop: 112px  # lg:py-28
  container-max: 1152px     # max-w-6xl
  margin-mobile: 20px       # px-5
  margin-desktop: 32px      # sm:px-8
  gutter: 20px              # grid gap-5
---

# Design System: MAEKr
**Project type:** Single-page team / studio portfolio (React 19 · Vite · Tailwind v4 · shadcn/ui `radix-nova`)

## 1. Visual Theme & Atmosphere

MAEKr is the portfolio of a six-person product-engineering team, and its visual
language reads exactly like the pitch: *quiet confidence, measured by results.*
The canvas is almost entirely monochrome — pure white surfaces over near-black
text in light mode, a deep `#0a0a0a` void in dark mode — so that a **single
electric-violet accent (`#7c3aed`)** does all the talking. Violet appears only
where it earns attention: the second line of the hero headline, section eyebrows,
the stat suffix, the live "available" pulse, link hovers, the focus ring, and the
text-selection highlight. Restraint is the whole strategy; the page never uses two
accent colors where one will do.

The mood is **editorial and engineered** rather than decorative. Geist — a
geometric, low-contrast grotesque — carries both display and body, while a
monospace face handles the "machine voice": section indices (`01`, `02`),
uppercase kicker labels, tech tags, and metrics. That sans/mono pairing gives the
page a developer-tooling honesty: numbers and tokens look like data, prose looks
human. Generous vertical rhythm (80–112px section padding), hairline `#e5e5e5`
dividers between every section, and a tight `max-w-6xl` (1152px) column keep the
composition airy and disciplined. Motion is perpetual but subtle — content fades
and lifts into view on scroll, a tech ticker marquees endlessly, soft violet glow
blobs bleed behind the hero and contact bands, and cards lift on hover into a
violet ring. Nothing bounces or shouts; everything settles. The result feels
premium, fast, and trustworthy — built by people who care about the system behind
the screen.

## 2. Color Palette & Roles

### Primary Foundation (Surfaces)
- **Pure White `#ffffff`** — page canvas, cards, popovers (`--background`, `--card`).
- **Whisper Grey `#fafafa`** — sidebar / lowest tints (`--secondary-foreground` base, `985`).
- **Mist Grey `#f5f5f5`** — muted/secondary/accent fills; the alternating section wash is this at ~20% (`bg-muted/20` on Team & Work) (`--muted`, `--secondary`, `--accent`).
- **Hairline Grey `#e5e5e5`** — every border, input outline, and divider (`--border`, `--input`). Used as a 1px gap to draw the stats grid (`gap-px` over a border-colored background).

### Accent & Interactive
- **Electric Violet `#7c3aed`** — *the* brand color (`--brand`). Eyebrows, accent headline fragment, links, focus ring, selection, stat suffix, hover states. Dark mode lightens it to **Soft Violet `#a78bfa`** (`oklch(0.7 0.19 293)`) for contrast on black.
- **Violet Wash `#f3ecfe`** — ~8% violet tint (`--brand-muted`) for subtle accent backgrounds; dark mode uses ~14%.
- **Ink `#141414`** — the high-contrast solid fill (`--primary`). This is the *neutral* call-to-action (filled buttons, the wordmark chip), deliberately near-black rather than violet so violet stays special. Pairs with **Off-White `#fafafa`** text (`--primary-foreground`).

### Typography & Text Hierarchy
- **Near-Black `#0a0a0a`** — primary text and headings (`--foreground`).
- **Slate Grey `#6b6b6b`** — secondary/body text, nav links at rest (`--muted-foreground`).
- **Steel Grey `#525252`** — tertiary meta accents.
- Dark mode inverts: foreground **`#fafafa`**, muted-foreground **`#a3a3a3`** over **`#0a0a0a`** / card **`#171717`**.

### Functional States
- **Alert Red `#dc2626`** (`--destructive`, light) / **Soft Red `#f87171`** (dark). Defined but rarely surfaced — this is a marketing page; reserved for form/aria-invalid states.

## 3. Typography Rules

### Hierarchy & Weights
The system is single-family for prose (**Geist Variable**, a clean geometric sans
with excellent Korean rendering) plus a **monospace** voice for data. Headings are
**semibold (600)**, never bolder, leaning on size and tight tracking for impact
rather than weight.

- **Hero display** — fluid `clamp(2.5rem, 7vw, 5.25rem)`, weight 600, leading `0.98`, tracking `-0.03em`. The headline splits across two lines so one fragment can carry violet.
- **Section headline (H2)** — responsive `1.875rem → 3rem` (3xl→5xl), 600, leading `1.1`, tracking `-0.025em`, `text-balance`.
- **Manifesto** — `1.25rem → 1.5rem`, weight 500, leading snug — large enough to read as a statement.
- **Card titles** — member name `1.125rem` / project name `1.5rem`, 600, leading tight.
- **Stat values** — `2.25rem → 3rem`, 600, `tabular-nums`, with a violet suffix.
- **Body lead** — `1rem → 1.125rem`, 400, leading relaxed (~1.6) for hero sub & section descriptions.
- **Body base** — `0.875rem`, 400, leading relaxed for card copy.
- **Mono label** — `0.75rem`, weight 500, **UPPERCASE**, tracking `0.2em` — eyebrows, section indices, tech tags, metrics, footer legal.

### Spacing Principles
Global body tracking is tightened to `-0.011em` for a crisp, modern feel; display
headings go further to `-0.03em`. Korean text uses `word-break: keep-all` with
`overflow-wrap: break-word` so words never split mid-syllable. `text-pretty` /
`text-balance` are applied to hero and headings to avoid orphans. Monospace labels
are the only place letter-spacing *opens up* (wide tracking), reinforcing their
role as machine-set metadata.

## 4. Component Stylings

### Buttons
Corner radius `0.5rem` (`--radius-md`, 8px) — professional, not playful. Variants:
- **Default (filled)** — Ink `#141414` fill, off-white text; hover lightens to `~80%`.
- **Outline** — transparent on white, hairline border, hover fills to mist grey.
- **Ghost** — transparent, hover to mist grey; used for icon-only social/menu actions.
Sizes run `xs → lg` plus square `icon` variants (`size-6` to `size-9`). Focus
shows a 3px violet ring (`ring-ring/50`). Inline icons sit at the end (`ArrowUpRight`)
and nudge on hover. Active state translates down 1px for a tactile press.

### Cards & Containers
Radius `0.75rem` (`rounded-xl`, ~12–14px) — slightly rounder than buttons. The
signature treatment is a **1px ring** (`ring-1 ring-foreground/10`) instead of a
shadow; cards are flat by default. On hover they **lift 4px and switch to a 2px
violet ring** (`ring-brand/40`) with a 300ms transition — the page's primary
interactive flourish. Card footers sit in a `bg-muted/50` band with a top border.
Large panels (stats grid, contact form, contact band) use `rounded-2xl` (~18px).
The **stats grid** is built from a `gap-px` over a border-colored background so the
hairline dividers are the gaps themselves — a clean tabular block with no visible
borders drawn.

### Navigation
Fixed top bar, `h-16`, transparent on load; on scroll past 8px it gains a
`bg-background/80` blur and a bottom hairline (`backdrop-blur-md`). Wordmark = a
small dark rounded chip (a violet dot on hover) + "MAEKr". Desktop nav links are
muted-grey, hovering to foreground; a filled "함께하기 (Work with us)" button anchors
the right. Mobile collapses to a hamburger that opens an animated `max-height`
sheet with blurred background and body-scroll lock.

### Inputs & Forms
Inputs and textareas share the button-family radius and the hairline border,
sitting on white inside a `rounded-2xl` card with a faint `ring-foreground/5`.
Labels sit above fields (`Field` / `FieldLabel` / `FieldGroup` primitives). Focus
raises the violet ring. The submit button spans full width and swaps to a
check + "메시지를 보냈어요 (Sent)" confirmation state.

### Domain-Specific Components
- **Section heading** — a reusable triplet: monospace index (`01`) → an 8px
  hairline rule → an uppercase violet kicker, above a large balanced title and an
  optional muted description. This rhythm opens every section.
- **Team member card** — avatar with initials fallback (mist fill → violet on
  card hover), Korean name + monospace romanization, violet role label, body bio,
  outline monospace skill badges, and a footer with index + ghost social icons.
- **Project card** — monospace category (violet) + year, an `ArrowUpRight` that
  drifts up-right on hover, large title, description, outline tag badges, and a
  monospace metric pinned to the corner.
- **Tech ticker** — an infinite marquee (`32s linear`) of monospace tech names
  separated by violet slashes, edge-masked to fade at both ends.

## 5. Layout Principles

### Grid & Structure
A single centered column at `max-w-6xl` (1152px) governs every section, with edge
padding `20px` (mobile) → `32px` (≥640px). Content grids: Team is 1→2→3 columns,
Work is 1→2, Skills is a `200px / 1fr` label-vs-tags split, About is a
`1.1fr / 0.9fr` manifesto-vs-values split, Contact is a 1→2 pitch-vs-form split,
and the stats block is a 2→4 grid.

### Whitespace Strategy
Built on Tailwind's 4px base. Sections breathe at `80px` vertical padding,
expanding to `112px` on large screens. Cards use `~28–32px` internal padding;
grid gutters are `20px`. The generosity is intentional — density stays low so the
single accent and the typography carry the page.

### Alignment & Visual Balance
Everything is **left-aligned** (no centered hero) for an editorial, confident
read; only the footer legal row and "back to top" center on mobile. Sections
alternate background (white ↔ `bg-muted/20`) and are separated by full-width
hairlines, creating a clear top-to-bottom rhythm. Decorative depth comes from
`.bg-dotgrid` (a radial dot pattern, radial-masked) and large blurred violet glow
blobs behind the hero and contact bands — never from heavy shadows.

### Responsive Behavior & Touch
Mobile-first. Grids collapse to single column, the nav becomes a sheet, and fluid
`clamp()` type scales the hero down smoothly. All motion honors
`prefers-reduced-motion`: the scroll-reveal, marquee, and smooth-scroll all
disable, and revealed content snaps to its final state so nothing is ever stuck
hidden.

## 6. Design System Notes for Stitch Generation

### Language to Use
Describe screens as **"premium, minimal, monochrome with a single electric-violet
accent."** Emphasize: near-black-on-white (or white-on-near-black) neutrals, a
geometric sans (Geist) for everything with a **monospace voice for labels,
indices, tags, and metrics**, left-aligned editorial layout, generous whitespace,
hairline dividers between sections, flat cards that lift into a violet ring on
hover, and subtle perpetual motion (scroll-reveal fades, an infinite tech
marquee, soft violet glow blobs). Keep violet rare — accent, never fill.

### Color References
- **Electric Violet `#7c3aed`** — sole accent: eyebrows, links, ring, stat suffix, hover ring (dark mode: `#a78bfa`).
- **Pure White `#ffffff`** / **Mist Grey `#f5f5f5`** — surfaces; alternate sections with the mist wash.
- **Near-Black `#0a0a0a`** — text; **Ink `#141414`** — solid neutral buttons & wordmark chip.
- **Slate Grey `#6b6b6b`** — secondary text; **Hairline Grey `#e5e5e5`** — all borders/dividers.

### Component Prompts
1. *"A team-member card on white with a 1px subtle ring: circular initials avatar
   (grey, turning violet on hover), Korean name with monospace romanization
   beneath, a violet role label, two lines of grey bio, a row of outline monospace
   skill chips, and a footer with a monospace index and two ghost social icons.
   On hover the whole card lifts 4px and the ring turns electric violet."*
2. *"A section header: small monospace index '02' → a short hairline rule → an
   uppercase violet eyebrow 'TEAM', then a large semibold near-black title with
   tight tracking and a muted grey one-line description below."*
3. *"A stats band: a 4-column block where the only borders are 1px hairline gaps
   between cells; each cell shows a large semibold tabular number with a violet
   suffix and a small grey label."*

### Incremental Iteration
Generate light mode first, then derive dark mode by inverting surfaces to
`#0a0a0a` / cards `#171717`, lifting text to `#fafafa`, and brightening the accent
to `#a78bfa`. When adding screens, reuse the section-heading triplet and the
flat-card-with-violet-hover-ring pattern for instant on-brand consistency. Resist
adding a second accent hue — extend with greys and the violet tint (`#f3ecfe`)
instead. Keep type to Geist + one monospace; keep radii at the 8px/12px/18px
steps; keep all motion subtle and reduced-motion-safe.
