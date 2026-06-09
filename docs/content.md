# Editing content

All copy and links live in one file: **[`lib/site.ts`](../lib/site.ts)**. Edit there — no need to
touch component JSX.

What's in it:

| Export | Controls |
| --- | --- |
| `site` | Name, role, tagline, availability, email, social links, hero rotating roles, metrics |
| `about` | About paragraphs + the `~/about` quick-facts panel |
| `skills` | The three skill-category cards |
| `techStack` | The auto-scrolling tech logo carousel |
| `projects` | Experience & project cards (work + personal) |
| `learning` | "Currently Learning" items |
| `timezones` | The Costa Rica timezone-advantage clocks |
| `navLinks` | Navbar links |

## Things to fill in

- `links.github` — your GitHub profile URL.
- `links.resume` — drop a PDF in [`public/`](../public) and point here to show a "Résumé" button
  (leave `""` to hide it).
- `email` — currently `contactme@josecamacho.dev`.

## Design system

Colors, fonts, spacing, and component patterns are documented in
[`claude/STYLE.md`](../claude/STYLE.md). The live tokens are defined in
[`app/globals.css`](../app/globals.css) (`:root`) and mirrored in
[`tailwind.config.ts`](../tailwind.config.ts).

Current theme: **green-black, terminal-inspired**, fully **Geist Mono** typography.
