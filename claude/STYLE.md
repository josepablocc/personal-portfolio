# STYLE.md — JPlatform Services

Design system for the JPlatform Services website. **Tech but warm**: a dark, terminal-inspired aesthetic (à la Sysdig) built on a warm terracotta + amber palette instead of the usual blue/cyan.

> **For Claude Code:** treat this file as the source of truth for visual style. Use the CSS variables in `:root` for all colors, the two web fonts below, and reuse the documented component patterns (cards, chips, eyebrows, terminal panels). Keep the dark background dominant (~70% of the page), terracotta as the primary accent, amber for glows and mono details. Don't introduce blue.

---

## 1. Fonts

Use web fonts (the deck used Calibri / Courier New, which are PowerPoint-only — these are the web equivalents that give the same look):

- **Inter** — headings + body (clean, modern sans). Swap for **Carlito** if you want an exact Calibri match.
- **JetBrains Mono** — eyebrows, labels, terminal/code details (the "tech" signal).

```html
<!-- in <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
```

---

## 2. Color tokens

> **Portfolio variant (active):** this site is **green-forward** — a deep green-black base with an
> **emerald + mint** accent system. The original warm terracotta/amber/gold has been retired (kept
> as legacy tokens only). Cooler, "tech" mood. The values below are the live ones.

```css
:root {
  /* backgrounds — intense green over near-black, degraded gradient */
  --bg-base:  #04160A;  /* near-black green — page background (warm orig: #16100B) */
  --panel:    #0A2712;  /* cards / panels                    (warm orig: #23190F) */
  --panel-2:  #0F3318;  /* alternate panels / neutral chip   (warm orig: #2C2014) */
  --border:   #1B4527;  /* subtle green card border          (warm orig: #4A3829) */
  /* body: tight top vignette radial-gradient(ellipse 90% 55% at 50% -12%, rgba(16,92,44,.42), transparent 50%) + contained emerald glows over a mostly-black field */

  /* green accent system */
  --emerald:  #4CB587;  /* PRIMARY accent — CTAs, links, chips, prompt >, name, work icons */
  --mint:     #82D9AD;  /* lighter green — eyebrows, mono labels, clocks, highlights */
  --sage:     #8FA06B;  /* olive green — occasional accent (one win-dot) */

  /* legacy warm tokens — RETIRED, kept only for reference (do not use) */
  --terra:    #D2643E;
  --coral:    #E0613F;
  --amber:    #E8AE5A;

  /* text */
  --cream:    #F3E9DB;  /* headings + light text */
  --muted:    #A8B0A2;  /* body / secondary text — neutral green-gray (warm orig: #B49A82) */
}
```

**Hierarchy / dominance:** green-black background dominates → **emerald** is the main interactive
accent → **mint** for eyebrows, mono labels & highlights → sage for the odd touch → cream/muted for
text. Ambient glows are all green. **No orange/gold** — the warm palette is retired.

**Contrast notes:** `--cream` and `--muted` both pass on the dark backgrounds. Avoid `--muted` for anything smaller than ~14px or critical (use `--cream`). Accent colors (`--emerald`, `--mint`) are for highlights and large text, not body copy.

---

## 3. Tokens: radius, spacing, shadow

```css
:root {
  --radius-card: 14px;
  --radius-chip: 16px;
  --radius-logo: 28px;

  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2.5rem;
  --space-5: 4rem;

  --shadow-card: 0 6px 22px rgba(0, 0, 0, 0.38);
  --glow-amber:  0 0 24px rgba(232, 174, 90, 0.42); /* warm glow on chips/logo */
  --glow-strong: 0 0 40px rgba(210, 100, 62, 0.35);
}
```

---

## 4. Typography scale

```css
body { font-family: "Inter", system-ui, sans-serif; color: var(--cream); line-height: 1.6; }

.h-hero    { font-size: 3.25rem;  font-weight: 800; line-height: 1.1;  letter-spacing: -0.02em; } /* 52px */
.h-section { font-size: 2.125rem; font-weight: 700; line-height: 1.15; letter-spacing: -0.01em; } /* 34px */
.h-card    { font-size: 1.125rem; font-weight: 700; }                                              /* 18px */
.body      { font-size: 1.0625rem; font-weight: 400; color: var(--muted); }                        /* 17px */
.body-sm   { font-size: 0.875rem;  color: var(--muted); }                                          /* 14px */

.eyebrow {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--amber);
}
```

Section eyebrows mirror the deck: `01 / SOBRE MÍ`, `02 / EL PROBLEMA`, `05 / SERVICIOS`, etc.

---

## 5. Signature effects

These are what make the style read as "tech but warm." Don't skip them.

### Page background — warm glows + dot grid

```css
body {
  background-color: var(--bg-base);
  background-image:
    radial-gradient(circle at 88% 12%, rgba(210,100,62,0.20), transparent 55%),
    radial-gradient(circle at 6% 95%, rgba(232,174,90,0.10), transparent 40%),
    radial-gradient(rgba(243,233,219,0.045) 1.4px, transparent 1.4px); /* dot grid */
  background-size: auto, auto, 46px 46px;
  background-attachment: fixed;
}
```

For the hero section, use stronger, centered glows:

```css
.hero {
  background-image:
    radial-gradient(circle at 30% 42%, rgba(210,100,62,0.30), transparent 58%),
    radial-gradient(circle at 85% 85%, rgba(232,174,90,0.16), transparent 45%);
}
```

### Mono prompt accent

```css
.prompt { font-family: "JetBrains Mono", monospace; color: var(--amber); }
.prompt::before { content: "> "; color: var(--terra); }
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
  padding: var(--space-3);
}
```

### Icon chip (squircle with warm glow)

```css
.chip {
  width: 56px; height: 56px;
  border-radius: var(--radius-chip);
  background: var(--terra);
  color: var(--cream);
  display: grid; place-items: center;
  box-shadow: var(--glow-amber);
}
.chip svg { width: 28px; height: 28px; }
```

Icons: use **Lucide** (`lucide-react` / `lucide`) or Font Awesome. The deck used Font Awesome.

### Logo "JP"

A larger chip: ~120px square, `border-radius: var(--radius-logo)`, background `--terra`, optional `1px solid var(--amber)` border, same glow. "JP" in Inter 800, color `--cream`.

### Terminal panel (window dots + mono path)

Used for the "experience" and "contact" blocks.

```css
.win-dots { display: flex; gap: 8px; }
.win-dots i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
.win-dots i:nth-child(1) { background: var(--terra); }
.win-dots i:nth-child(2) { background: var(--amber); }
.win-dots i:nth-child(3) { background: var(--sage); }
```

```html
<div class="card">
  <div style="display:flex; align-items:center; gap:.9rem;">
    <span class="win-dots"><i></i><i></i><i></i></span>
    <span class="eyebrow" style="text-transform:none; letter-spacing:0;">~/experiencia</span>
  </div>
  <!-- panel content -->
</div>
```

### Buttons (suggested — consistent with the palette)

```css
.btn {
  font-family: "Inter", sans-serif; font-weight: 600; font-size: 1rem;
  padding: 0.75rem 1.5rem; border-radius: 10px; cursor: pointer;
  border: 1px solid transparent; transition: transform .12s ease, box-shadow .12s ease;
}
.btn-primary { background: var(--terra); color: var(--cream); box-shadow: var(--glow-amber); }
.btn-primary:hover { transform: translateY(-1px); }
.btn-ghost { background: transparent; color: var(--cream); border-color: var(--border); }
.btn-ghost:hover { border-color: var(--amber); color: var(--amber); }
```

### Links & focus (suggested)

```css
a { color: var(--terra); text-decoration: none; }
a:hover { color: var(--amber); }
:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }
```

---

## 7. Do / Don't

- **Do** keep the background dark and let glows + dot grid carry the texture.
- **Do** use mono (JetBrains Mono) for labels, eyebrows, prompts, terminal blocks, nav/buttons, **and section/card titles** (this portfolio leans techy and uses mono for headings). Keep body copy and the large hero name in Inter (sans) for readability.
- **Do** repeat the chip + glow motif for all icons so the page feels cohesive.
- **Don't** introduce blue/cyan — the whole point is warm.
- **Don't** put body text in accent colors or in sizes under ~14px in `--muted`.
- **Don't** add edge accent stripes/bars on cards; use the subtle border + shadow + glow instead.

---

## 8. Reference content (from the deck)

- **Brand:** JPlatform Services — *Sitios web y automatización para negocios que quieren crecer.*
- **Sections:** Quién soy · El problema · Cómo trabajo · En qué creo · Servicios (4 niveles) · Empecemos.
- **Tagline / prompt line:** `> tu presencia en línea, hecha simple`
- **Contact:** WhatsApp (pending number), josepablocc543@gmail.com, /in/josepablocamacho

---

## 9. Quick start for Claude Code

1. Drop this file in your repo root.
2. Prompt example: *"Build a one-page landing site for JPlatform Services. Follow STYLE.md exactly: use the CSS variables, the Inter + JetBrains Mono fonts, the dark warm background with dot grid and glows, and the card/chip/terminal-panel patterns. Spanish (CR), sections as listed in section 8."*
3. Put the `:root` blocks from sections 2 and 3 into a single `tokens.css` (or the top of your global stylesheet) so every component reads from the same variables.