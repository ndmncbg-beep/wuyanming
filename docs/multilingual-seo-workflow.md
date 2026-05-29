# Multilingual SEO Workflow

## Current Languages

- English: `/en`
- Spanish: `/es`
- Russian: `/ru`
- Arabic: `/ar`
- French: `/fr`
- Portuguese: `/pt`

English is the default language. The root path redirects to `/en`.

## Translation Source

The current source-of-truth translation dictionary is:

- `i18n/messages.ts`

Protected terminology is stored in:

- `i18n/glossary.ts`

Do not use browser temporary translation as SEO page content. Browser translation is not indexable as a dedicated multilingual page and does not provide stable hreflang content.

## Protected Terms

Keep these unchanged unless there is a strong local-market reason:

- NINGBO TARGET
- Ningbo Target Machinery Co., Ltd.
- OEM / ODM / CNC / RFQ
- Aluminum Die Casting Parts
- Die Casting Parts
- Metal Stamping Parts
- CNC Machining Parts
- Certification names such as ISO, CE, UL, RoHS

## API Translation Placeholders

The project includes environment placeholders for future translation workflows:

```env
DEEPL_API_KEY=
GOOGLE_CLOUD_TRANSLATE_API_KEY=
```

Suggested workflow:

1. Export new English copy from `i18n/messages.ts`.
2. Send copy to DeepL or Google Cloud Translation API.
3. Preserve protected terms from `i18n/glossary.ts`.
4. Review translations with a human checker for each target market.
5. Commit updated translations back into `i18n/messages.ts`.

## SEO Requirements Per Locale

Each localized page should have:

- Localized SEO title
- Localized meta description
- Localized H1
- Localized body copy
- Localized image ALT text
- hreflang alternates
- Sitemap entry

## Arabic RTL Checks

Arabic pages use `dir="rtl"` and additional CSS rules. Before launch, check:

- Navigation order and spacing
- Language switcher alignment
- CTA button spacing
- Form field alignment
- Image/text split layout

## Human Review Still Recommended

The current translations are production-oriented drafts. Before paid traffic or serious SEO launch, review:

- Spanish terminology for target country, especially Spain vs Latin America
- Russian industrial procurement tone
- Arabic regional tone, especially GCC vs broader MENA
- French business phrasing for Europe vs Francophone Africa
- Portuguese phrasing for Brazil vs Portugal

## Publishing Priority

1. `/en` and `/es` first for broad B2B demand.
2. `/fr` and `/pt` next for Europe, Africa, and South America reach.
3. `/ru` and `/ar` after terminology review and market validation.
