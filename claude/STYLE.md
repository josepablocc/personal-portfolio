# STYLE.md — josecamacho.dev portfolio

Design system for the personal portfolio of **Jose Pablo Camacho** (Platform / Backend / Cloud &
DevOps Engineer). **Dark, green, terminal-inspired**: a deep green-black field with an emerald + mint
accent system and a fully **monospace** typeface — reads like a modern cloud-native / SRE tool.

> **For Claude Code:** this file is the source of truth for visual style. The live tokens live in
> [`app/globals.css`](../app/globals.css) (`:root`) and are mirrored into Tailwind in
> [`tailwind.config.ts`](../tailwind.config.ts). Keep the background near-black-green and dominant,
> **emerald** as the primary accent, **mint** for labels/highlights, everything in **Geist Mono**.
> **No orange/gold/blue** — green only.

---

## 1. Fonts

The whole site is **Geist** (Vercel's typeface), self-hosted via the [`geist`](https://www.npmjs.com/package/geist)
npm package — no Google Fonts / network request. Loaded in [`app/layout.tsx`](../app/layout.tsx) as CSS
variables on `<html>`.

- **Geist Mono** (`--font-geist-mono`) — **everything**: headings, body, labels, nav, buttons. This is
  the "techy/terminal" signal. Both Tailwind `font-sans` and `font-mono` map to it.
- **Geist Sans** (`--font-geist-sans`) — kept available as `font-sansAlt` if a non-mono fallback is
  ever wanted for long body copy. Currently unused.

```ts
// app/layout.tsx
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// <html className={`${GeistSans.variable} ${GeistMono.variable}`}>
```

---

## 2. Color tokens

```css
:root {
  /* backgrounds — intense green over near-black (degraded gradient base) */
  --bg-base:  #04160A;  /* near-black green — page background */
  --panel:    #0A2712;  /* cards / panels */
  --panel-2:  #0F3318;  /* alternate panels / neutral chip */
  --border:   #1B4527;  /* subtle green card border */

  /* green accent system */
  --emerald:  #4CB587;  /* PRIMARY accent — CTAs, links, chips, prompt >, name, work icons */
  --mint:     #82D9AD;  /* lighter green — eyebrows, mono labels, clocks, highlights */
  --sage:     #8FA06B;  /* olive green — occasional accent (one win-dot) */

  /* text */
  --cream:    #F3E9DB;  /* headings + light text */
  --muted:    #A8B0A2;  /* body / secondary text — neutral green-gray */

  /* legacy warm tokens still defined in code but RETIRED — do not use */
  --terra: #D2643E;  --coral: #E0613F;  --amber: #E8AE5A;
}
```

**Hierarchy / dominance:** green-black background dominates → **emerald** is the main interactive
accent → **mint** for eyebrows, mono labels & highlights → sage for the odd touch → cream/muted for
text. Ambient glows are all green.

**Contrast notes:** `--cream` and `--muted` both pass on the dark backgrounds. Avoid `--muted` for
anything critical under ~14px (use `--cream`). Accents (`--emerald`, `--mint`) are for highlights and
large/mono text, not long body copy.

---

## 3. Tokens: radius, shadow, glow

```css
:root {
  --radius-card: 14px;
  --radius-chip: 16px;
  --radius-logo: 28px;

  --shadow-card: 0 6px 22px rgba(0, 0, 0, 0.42);
  --glow-green:  0 0 24px rgba(76, 181, 135, 0.34); /* green glow on chips / primary buttons */
}
```

Mirrored in Tailwind as `rounded-card`/`rounded-chip`, `shadow-card`, `shadow-glow-green`.

---

## 4. Typography

Everything is Geist Mono. Headings included — that's the look.

```css
body { font-family: var(--font-geist-mono), ui-monospace, monospace; color: var(--cream); line-height: 1.6; }

/* hero name      */  font-weight: 800; ~2.75–4.25rem; "Jose Pablo" in --emerald, rest --cream
/* big role line  */  Geist Mono; ~1.9rem; --emerald; a "> " prompt + blinking cursor (RoleTicker)
/* section title  */  font-mono; font-bold; ~1.75–2.1rem; --cream
/* card title     */  font-mono; font-bold; ~1rem; --cream
/* body           */  ~1.0625rem; --muted

.eyebrow {
  font-family: var(--font-geist-mono), monospace;
  font-size: 0.8rem; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--mint);
}
```

Section eyebrows are numbered: `01 / ABOUT`, `02 / SKILLS`, `03 / EXPERIENCE & PROJECTS`, …

---

## 5. Signature effects

### Page background — degraded green gradient + emerald glows + dot grid

```css
body {
  background-color: var(--bg-base);
  background-image:
    radial-gradient(ellipse 85% 50% at 50% -14%, rgba(16,92,44,0.30), transparent 48%), /* top vignette */
    radial-gradient(circle at 90% 6%, rgba(76,181,135,0.16), transparent 42%),
    radial-gradient(circle at 4% 99%, rgba(34,140,74,0.12), transparent 40%),
    radial-gradient(rgba(243,233,219,0.03) 1.4px, transparent 1.4px);                   /* dot grid */
  background-size: auto, auto, auto, 46px 46px;
  background-attachment: fixed;
}
```

The hero adds its own contained corner glows (top-left + bottom-right) so the headline area stays dark:

```css
.hero {
  background-image:
    radial-gradient(circle at 14% 22%, rgba(40,160,86,0.22), transparent 42%),
    radial-gradient(circle at 92% 90%, rgba(76,181,135,0.15), transparent 40%);
}
```

### Mono prompt accent

```css
.prompt { font-family: var(--font-geist-mono), monospace; color: var(--mint); }
.prompt::before { content: "> "; color: var(--emerald); }
```

---

## 6. Components

### Card / panel

```css
.card {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  padding: 1.5rem;
}
/* hover: translateY(-3px) + green glow */
```

### Icon chip (squircle with green glow)

```css
.chip {
  width: 56px; height: 56px;
  border-radius: var(--radius-chip);
  background: var(--emerald);
  color: var(--cream);
  display: grid; place-items: center;
  box-shadow: var(--glow-green);
}
.chip svg { width: 28px; height: 28px; }
```

Icons: **Lucide** (`lucide-react`) for UI glyphs; **react-icons** (Simple Icons / Font Awesome /
VS Code) for the brand tech logos. Brand logos are rendered **monochrome** (cream → emerald on hover)
so they stay on-palette.

### Tech chip (pill tag)

```css
border: 1px solid var(--border); background: var(--panel-2);
border-radius: var(--radius-chip); color: var(--muted);
font-family: var(--font-geist-mono); font-size: 0.78rem; padding: 0.25rem 0.75rem;
```

### Brand / favicon

Nav brand is text: `josecamacho` in `--cream` + `.dev` in `--emerald`, Geist Mono bold. Favicon
([`app/icon.svg`](../app/icon.svg)) is a rounded emerald tile with "JP" in a monospace font.

### Terminal panel (window dots + mono path)

Used for the `~/about`, `~/timezone`, `~/contact` blocks.

```css
.win-dots i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
.win-dots i:nth-child(1) { background: var(--emerald); }
.win-dots i:nth-child(2) { background: var(--mint); }
.win-dots i:nth-child(3) { background: var(--sage); }
```

### Buttons

```css
.btn { font-family: var(--font-geist-mono); font-weight: 600; font-size: 0.875rem;
       padding: 0.75rem 1.25rem; border-radius: 10px; }
.btn-primary { background: var(--emerald); color: var(--cream); box-shadow: var(--glow-green); }
.btn-primary:hover { transform: translateY(-2px); }
.btn-ghost { background: transparent; color: var(--cream); border: 1px solid var(--border); }
.btn-ghost:hover { border-color: var(--emerald); color: var(--emerald); }
```

### Links & focus

```css
a { color: var(--emerald); text-decoration: none; }
a:hover { color: var(--mint); }
:focus-visible { outline: 2px solid var(--emerald); outline-offset: 2px; }
```

---

## 7. Motion

Powered by **Framer Motion**:

- **Scroll reveals** — fade + slide-up via `whileInView` (`once: true, margin: "-80px"`).
- **Hero** — staggered entrance; the role line rotates through roles with a blinking cursor.
- **Hover** — cards/chips lift (`-3px`) and intensify the green glow.
- **Background** — slow drifting glow on the hero (`animate-glow-drift`).
- **Tech carousel** — JS `useAnimationFrame` marquee (so it keeps moving even under OS "reduce motion").

A global `@media (prefers-reduced-motion: reduce)` block calms CSS animations and transitions.

---

## 8. Do / Don't

- **Do** keep the background near-black-green and let glows + dot grid carry the texture.
- **Do** use **Geist Mono everywhere**, including section and card titles.
- **Do** repeat the chip + green-glow motif for all icons so the page feels cohesive.
- **Do** render brand logos monochrome (cream → emerald), never their native brand colors.
- **Don't** introduce **orange/gold (retired) or blue/cyan** — the whole point is green.
- **Don't** put body text in accent colors, or in `--muted` under ~14px.
- **Don't** add edge accent stripes/bars on cards; use the subtle border + shadow + green glow.

---

## 9. Reference content (this portfolio)

- **Owner:** Jose Pablo Camacho — Platform / Backend / Cloud & DevOps Engineer.
- **Sections:** Hero · About · Skills (tech carousel) · Experience & Projects · Currently Learning ·
  Costa Rica Timezone · Contact.
- **Hero prompt line:** `> Platform Engineer` (rotates: Backend / Cloud Platform / DevOps).
- **Contact:** `contactme@josecamacho.dev`, `/in/josepablocamacho`, `github.com/josepablocc`.
- **All copy & links** live in [`lib/site.ts`](../lib/site.ts); see [`docs/content.md`](../docs/content.md).

---

## 10. Quick start for Claude Code

1. Tokens live in [`app/globals.css`](../app/globals.css) (`:root`) and [`tailwind.config.ts`](../tailwind.config.ts) — read both; they must stay in sync.
2. Fonts are the `geist` package (Geist Mono + Sans) wired in [`app/layout.tsx`](../app/layout.tsx). Don't add Google Fonts.
3. Build new UI from the documented components (card, chip, tech chip, terminal panel, buttons). Stay green, stay mono, keep the dark field dominant.
