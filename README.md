# Christo Razafimanga — Portfolio

Bilingual (EN / FR) portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** and **next-intl**.

## Getting started

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # production build
bun run lint
```

## URLs and languages

- English keeps the original URLs: `/`, `/about`, `/works/trimly`…
- French lives under `/fr`: `/fr`, `/fr/about`, `/fr/works/trimly`…
- Each page exposes `canonical`, `hreflang` (`en`, `fr`, `x-default`), a localized sitemap and JSON-LD.
- Texts live in `messages/en.json` and `messages/fr.json` (same keys in both files).

## Project structure

```
app/
  [locale]/            Pages (thin: metadata + composition of components)
    layout.tsx         <html lang>, providers, header/footer, skip link, JSON-LD
    page.tsx · about/ · works/ · works/[id]/ · experience/ · contact/ · cv/
  globals.css · robots.ts · sitemap.ts
messages/              en.json · fr.json
proxy.ts               next-intl routing (Next 16 "proxy")
src/
  components/
    layout/header/     Header, NavTab, Logo, LanguageSwitch, ThemeToggle
    layout/footer/     Footer, SocialLinks
    hero/              Hero, HeroContent, HeroVisual, Availability
    home/              AboutMe, FeaturedWorks (home sections)
    about/             Intro, PersonalInformation, StatsImpacts, SkillsExpertise, Education…
    works/             ProjectCard, HowIWork, WorksSummary, WorkLogo
    works/detail/      WorkHeader, WorkCover, WorkMeta, WorkOverview, WorkGallery, OtherWorks
    experience/        ExpertiseCard, ExperienceItem
    contact/           ContactCard
    cv/                CvCard
    shared/            Page, PageHeader, Section, MaskedIcon, AppLinks, LetsWork
    providers/         ThemeProvider, ThemeClassKeeper
    ui/                button, button-link, tag, pill
  data/                Non-translatable data (works, stacks, skills, contacts…)
  hooks/               use-navigation, use-reveal, use-active-path
  i18n/                routing, navigation, request, seo helpers
  lib/ · utils/        cn(), handleWait()
public/                images, icons, CV (PDF)
```

## Conventions

- Import with the `@/src/...` alias (no deep relative paths).
- One component per file, PascalCase file names; hooks and utilities use kebab-case.
- Visible text never lives in components or `data/`: add a key to **both** `messages/*.json`.
- Use `Link`, `useRouter`, `usePathname` from `@/src/i18n/navigation` (locale-aware), not from `next/*`.
- Works (`src/data/works.ts`) hold language-neutral codes only: `type` (web-app, saas, cli, website), `category` (productivity…), `subcategory` (time-management…), `status`, `scope`, `roles`, `origin`, and `technologies` (`framework: true` marks the main frameworks). Their labels are in `WorkTerms`, their texts in `WorkItems.<id>`; `gallery` lists extra screenshots.
- Semantics: one `<h1>` per page, heading levels never skipped, lists for lists, `aria-hidden` on decoration.
