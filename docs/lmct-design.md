# LMCT+ design reference

The website tokens below come from the 20 October 2026 desktop and responsive stylesheet audit. **Exact** identifies an observed value. **Adapted** identifies a reusable funnel default. The December update carries those styles forward and incorporates the 7 December internal brand guidance. The [South Australia Petrol design system](design.md) documents that campaign's layout and components.

## Brand by page type

| Page type | Fonts and colour direction |
|---|---|
| Giveaway funnel | Montserrat with the approved campaign palette, prize photography and offer components. |
| Website and other landing pages | Barlow Semi Condensed headings and Jost body text. Use the website tokens below for a light funnel. |
| Petrol | The QLD campaign brief uses light blue `#51BCF4` and navy `#05162A`. |
| Market | The QLD campaign brief pairs light blue and navy with lime `#A4E045`. The website audit also observed a separate Markets lime, `#A6E342`. |

Sources for the October audit are the [homepage (S1)](https://lmctplus.com/), [Petrol (S2)](https://lmctplus.com/fuel/), [Market (S3)](https://lmctplus.com/markets/) and [Membership (S4)](https://lmctplus.com/membership/). Campaign colours come from the [November QLD brief](../campaigns/petrol-v3/assets/QLD_Funnel_Brief_Updated_2026-11-25.md).

## Overview

The recurring identity uses heavy, condensed, italic uppercase headings; clear sans-serif supporting text; electric and deep blues; pale blue/white panels; rounded cards and pill actions. Some website heroes use navy backgrounds, imagery and gradients, while pricing and explanatory sections use light surfaces. Markets introduces lime green. Use the typography, logo and blue hierarchy consistently across light and dark surfaces.

Recommended funnel treatment: white or very pale blue canvas, navy headings, deep-blue primary buttons, bright-blue highlights, restrained card shadows, and one clear primary action. These are adapted defaults for light funnels.

## Colors

| Role | Exact observed value | Evidence and use |
|---|---|---|
| Bright blue | `#1D8FFF` | S2 `--fuel-blue`; S1 announcement bar and accents |
| Deep/action blue | `#1D5FB8` | S2 `--fuel-deep-blue`; S1 Saver CTA and Premium summary card |
| Sky blue | `#79C8FF` | S2 `--fuel-sky`; S1 headline accent and focus treatments |
| Ice blue | `#D9ECFF` | S2 `--fuel-ice`; light supporting accents |
| Soft section background | `#F7FBFF` | S2 live-pricing and journey sections |
| White | `#FFFFFF` | S1–S4 cards/light surfaces |
| Dark navy | `#07142D` | S2 `--fuel-navy`; S1 pricing headings |
| Ink | `#0B1220` | S2 `--fuel-ink`; generic page text |
| Supporting text | `#52647E` | S1 pricing and S2 body copy |
| Alternate navy | `#0C1831` | S1/S3 headings and dark backgrounds |
| Markets lime | `#A6E342` | S1 Markets announcement; S3 Save card |
| Membership-page blue | `#0D6FC4` | S4 billing toggle and accents; local variant |
| General-page blue | `#168DF4` | Generic `.lmct-page` custom property; not identical to fuel blue |
| Elite summary surface | `#DCEFFF` | S1 compact Elite pricing card |

ADAPTED: Use deep blue with white CTA text. Reserve vivid/sky blue for accents or pair with dark text as appropriate; assess contrast for the actual text size and state. Use lime with navy text for Markets-specific highlights. Do not silently replace every observed blue with one presumed official color.

## Typography

Ali confirmed on 7 December that giveaway funnels use Montserrat. Use Barlow Semi Condensed headings and Jost body copy on the website and other landing pages.

| Family | Observed role | Observed treatment |
|---|---|---|
| **Barlow Semi Condensed** | Primary headlines, plan names, navigation and several CTA styles | Headings commonly weight 800, italic, uppercase; selected offer headings 900 |
| **Jost** | General page/body text, descriptive paragraphs | Mostly 400–500; commonly 16–20px with 1.55–1.65 line height |
| **Inter** | Membership-page body/UI, live fuel-pricing section, some homepage descriptions and toggles | Mostly upright; several controls request 700–800 |
| **JetBrains Mono** | Eyebrows, category labels, billing notes and homepage hero actions | Uppercase, typically 700–800, tracked lettering |
| **Eurostile** | Selected brand-like labels and Markets actions | Custom bold italic face, weight mapping 700–900 |

EXACT font loading evidence: the site's Google Fonts link requests Barlow Semi Condensed normal/italic 400–900; Jost normal/italic variable 300–700; Inter 400/500/600; JetBrains Mono 700/800. Some CSS requests weights outside those loaded ranges, so the browser may synthesize or substitute a weight. When adding new controls, load the weights actually used rather than copying that mismatch.

EXACT Eurostile source: `https://lmctplus.com/fonts/Eurostile_BoldItalic.woff2`. The website maps the same italic file to both normal and italic declarations. Do not reproduce this unusual mapping as a general typography rule. The core starter below works without Eurostile; add an approved font asset only if that specific treatment is needed.

The [asset register](lmct-assets.md#lmct-logos) lists the website wordmarks and supplied light and dark variants.

Selected exact source typography:

| Component | Font-size rule | Other source properties |
|---|---|---|
| Homepage slide headline | `clamp(58px, 7vw, 104px)` | Barlow, 800 italic, line-height .9, tracking -2.6px |
| Homepage brand-slide override | `clamp(42px, 4.4vw, 68px)` | line-height 1, tracking -1.2px |
| Fuel hero | `clamp(66px, 8.2vw, 116px)` | Barlow, 800 italic, line-height .82, tracking -.03em |
| Fuel section heading | `clamp(52px, 6vw, 84px)` | line-height .9, tracking -.025em |
| Compact plan heading | `clamp(31px, 2.5vw, 38px)` | Barlow, 800 italic, line-height 1.06 |
| Fuel paragraph | `clamp(16px, 1.3vw, 18px)` | Jost, line-height 1.65, max-width 650px |

ADAPTED: For a compact non-giveaway landing page, reduce oversized homepage typography and loosen headline line-height to about 1–1.06. Use Jost body copy and Barlow headings as the default pairing; add mono labels sparingly. Giveaway funnels instead use Montserrat. Inter is a valid alternative for a membership comparison, not a requirement to load every family. Keep essential billing/eligibility text at readable sizes; the website's observed 9px notes should not become a funnel default.

## Layout

EXACT: Fuel hero inner width caps at 1360px; explanatory sections cap at 1240px. Desktop outer gutters are 24px, becoming 18px on small fuel layouts. Several content grids collapse at 820px. Navigation changes at 900px; many detailed adjustments occur at 640px. Compact homepage membership cards also have 880px/760px variants. The breakpoints apply to their respective components.

EXACT: Compact membership cards use `padding: clamp(24px, 2.4vw, 32px)`. Fuel journey section padding is `clamp(96px, 10vw, 150px) 24px`. Such large marketing-section spacing is useful for the main website but unnecessary for a short urgency funnel.

ADAPTED: Cap ordinary funnel sections at 1120px; use 720px for focused copy/checkout sections. Use 18–24px outer gutters and 48–88px vertical section spacing. Stack offer cards on mobile to keep each plan visible.

## Elevation & depth

EXACT light-card shadow: `0 8px 24px rgba(29,95,184,.07)` on the Saver panel. EXACT Saver button shadow: `0 10px 22px rgba(29,95,184,.18)`. Larger photographic cards use stronger blue-toned shadows and subtle inset highlights. Compact tier cards are flat at rest.

ADAPTED: Use the light-card shadow for selected panels; avoid applying glows, gradients and shadows to every nested element. Use a border or background change to distinguish plans before adding more depth.

## Shapes

EXACT: Compact tier cards use 16px corners, Saver panels 17px, membership-page cards 20px, and larger value cards 25px. Many CTAs use 999px pill corners; homepage hero actions change to 13px corners below 640px.

ADAPTED: Use 16px cards, 12px inputs and pill CTAs consistently within one funnel. Keep the price, billing frequency and CTA grouped; do not let an oversized badge cover price or terms.

## Components and interaction

- **Primary CTA:** S1 Saver uses deep-blue fill, white text, Barlow 800 italic uppercase, .08em tracking, 48px minimum height and full width. S2 actions use 54px minimum height. The starter adapts this to 54px, larger readable text and wrapping labels.
- **Motion:** Source actions frequently use 220ms and `cubic-bezier(.16,1,.3,1)`, a 2px upward hover shift, and a small press response. Keep reduced-motion support and scope hover effects to hover-capable devices.
- **Focus:** Source pages use 3px focus outlines with offsets. The starter uses deep blue on light surfaces and white on dark/blue panels for clear keyboard focus.
- **Pricing:** S1 compact summary uses white Entry, blue Premium and pale-blue Elite. S4 has a different light-card system. Choose one scheme per funnel; do not mix both arbitrarily.
- **Forms:** The inspected pages do not establish a complete checkout field system. The adapted starter uses visible labels, 16px input text, 52px minimum height and explicit error text. Use the existing form validation and checkout behaviour.
- **Countdown:** Use tabular numerals for stable widths. The CSS below supplies appearance only; use the confirmed campaign deadline/timezone and existing countdown logic.
- **Accordions:** The starter uses native details/summary for a usable no-JavaScript FAQ. Do not style a non-interactive div to look like a control.

## ClickFunnels-ready starter

The following CSS is a website-style/non-giveaway landing-page starter. For giveaway funnels retain Montserrat and the approved campaign styling.

This starter adapts the website palette and typography. Test it inside the intended ClickFunnels checkout. Styles are scoped under `.lmct-funnel`. Use campaign-specific wrappers when independent blocks need isolation. Preserve the existing checkout selectors, scripts, IDs, tracking and query handling.

Load the fonts once in the page head or the platform's font-loading area.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Jost:wght@400;500;600;700&family=JetBrains+Mono:wght@700;800&display=swap" rel="stylesheet">
```

```css
/* LMCT funnel starter — exact source colors, adapted component/layout rules. */
.lmct-funnel {
  --lmct-blue: #1d8fff;
  --lmct-action: #1d5fb8;
  --lmct-sky: #79c8ff;
  --lmct-ice: #d9ecff;
  --lmct-soft: #f7fbff;
  --lmct-white: #fff;
  --lmct-navy: #07142d;
  --lmct-ink: #0b1220;
  --lmct-muted: #52647e;
  --lmct-market: #a6e342;
  --lmct-border: rgba(29, 95, 184, .15);
  --lmct-shadow: 0 8px 24px rgba(29, 95, 184, .07);
  --lmct-ease: cubic-bezier(.16, 1, .3, 1);
  font-family: "Jost", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: var(--lmct-ink);
  background: var(--lmct-white);
  isolation: isolate;
}
.lmct-funnel, .lmct-funnel *,
.lmct-funnel *::before, .lmct-funnel *::after { box-sizing: border-box; }
.lmct-funnel .lmct-container {
  width: min(1120px, calc(100% - 48px)); margin-inline: auto;
}
.lmct-funnel .lmct-container--narrow { max-width: 720px; }
.lmct-funnel .lmct-section { padding-block: clamp(48px, 7vw, 88px); }
.lmct-funnel .lmct-section--soft { background: var(--lmct-soft); }
.lmct-funnel .lmct-title,
.lmct-funnel .lmct-heading,
.lmct-funnel .lmct-card-title {
  margin: 0 0 16px;
  font-family: "Barlow Semi Condensed", "Arial Narrow", Arial, sans-serif;
  font-style: italic;
  font-weight: 800;
  text-transform: uppercase;
  text-wrap: balance;
  letter-spacing: -.025em;
  color: var(--lmct-navy);
}
.lmct-funnel .lmct-title { font-size: clamp(40px, 6vw, 80px); line-height: 1.02; }
.lmct-funnel .lmct-heading { font-size: clamp(32px, 4vw, 56px); line-height: 1.06; }
.lmct-funnel .lmct-card-title { font-size: 32px; line-height: 1.1; }
.lmct-funnel .lmct-accent { color: var(--lmct-action); }
.lmct-funnel .lmct-copy { max-width: 62ch; margin: 0 0 24px; color: var(--lmct-muted); }
.lmct-funnel .lmct-eyebrow {
  margin: 0 0 12px; color: var(--lmct-action);
  font-family: "JetBrains Mono", monospace; font-size: 12px;
  font-weight: 700; line-height: 1.4; letter-spacing: .1em; text-transform: uppercase;
}
.lmct-funnel .lmct-grid {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px;
}
.lmct-funnel .lmct-grid > * { min-width: 0; }
.lmct-funnel .lmct-card {
  padding: clamp(24px, 2.4vw, 32px); border: 1px solid var(--lmct-border);
  border-radius: 16px; background: var(--lmct-white); box-shadow: var(--lmct-shadow);
}
.lmct-funnel .lmct-card--featured { background: var(--lmct-action); color: #fff; }
.lmct-funnel .lmct-card--featured .lmct-card-title,
.lmct-funnel .lmct-card--featured .lmct-price,
.lmct-funnel .lmct-card--featured .lmct-copy,
.lmct-funnel .lmct-card--featured .lmct-note,
.lmct-funnel .lmct-card--featured .lmct-eyebrow { color: #fff; }
.lmct-funnel .lmct-price {
  margin: 16px 0 8px; color: var(--lmct-navy); font-variant-numeric: tabular-nums;
  font-family: "Barlow Semi Condensed", "Arial Narrow", Arial, sans-serif;
  font-size: clamp(44px, 5vw, 64px); font-weight: 800; line-height: 1;
}
.lmct-funnel .lmct-price small { font: 500 16px/1.4 "Jost", Arial, sans-serif; }
.lmct-funnel .lmct-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 54px; max-width: 100%; padding: 14px 26px;
  border: 1px solid transparent; border-radius: 999px;
  background: var(--lmct-action); color: #fff;
  font-family: "Barlow Semi Condensed", "Arial Narrow", Arial, sans-serif;
  font-size: 18px; font-style: italic; font-weight: 800; line-height: 1.2;
  letter-spacing: .04em; text-transform: uppercase; text-align: center;
  white-space: normal; text-decoration: none; cursor: pointer;
  box-shadow: 0 10px 22px rgba(29, 95, 184, .18);
  transition: transform 220ms var(--lmct-ease), box-shadow 220ms var(--lmct-ease);
}
.lmct-funnel .lmct-button--block { width: 100%; }
.lmct-funnel .lmct-button--light { background: #fff; color: var(--lmct-action); }
.lmct-funnel .lmct-button--secondary {
  background: #fff; color: var(--lmct-action); border-color: var(--lmct-action); box-shadow: none;
}
.lmct-funnel .lmct-button--markets { background: var(--lmct-market); color: var(--lmct-navy); }
.lmct-funnel .lmct-button:active { transform: translateY(1px); }
.lmct-funnel .lmct-button:disabled { opacity: .55; cursor: not-allowed; transform: none; box-shadow: none; }
.lmct-funnel :where(a, button, input, select, textarea, summary):focus-visible {
  outline: 3px solid var(--lmct-action); outline-offset: 4px;
}
.lmct-funnel .lmct-card--featured :where(a, button, input, select, textarea, summary):focus-visible {
  outline-color: #fff;
}
.lmct-funnel .lmct-label { display: block; margin-bottom: 8px; font-weight: 600; }
.lmct-funnel .lmct-field {
  width: 100%; min-height: 52px; padding: 12px 16px;
  border: 1px solid #a2b5cb; border-radius: 12px; background: #fff;
  color: var(--lmct-ink); font: 400 16px/1.5 "Jost", Arial, sans-serif;
}
.lmct-funnel .lmct-field[aria-invalid="true"] { border-color: #b42318; }
.lmct-funnel .lmct-error { margin: 6px 0 0; color: #b42318; font-size: 14px; }
.lmct-funnel .lmct-note { margin: 12px 0 0; color: var(--lmct-muted); font-size: 14px; line-height: 1.5; }
.lmct-funnel .lmct-timer {
  display: flex; flex-wrap: wrap; gap: 12px;
  font-family: "JetBrains Mono", monospace; font-variant-numeric: tabular-nums;
}
.lmct-funnel .lmct-timer-unit {
  min-width: 64px; padding: 12px; border-radius: 12px;
  background: var(--lmct-ice); color: var(--lmct-navy); text-align: center;
}
.lmct-funnel .lmct-timer-unit strong { display: block; font-size: 28px; line-height: 1.2; }
.lmct-funnel .lmct-timer-unit span { font-size: 12px; }
.lmct-funnel .lmct-faq { border-bottom: 1px solid var(--lmct-border); padding: 16px 0; }
.lmct-funnel .lmct-faq summary { cursor: pointer; font-weight: 600; }
.lmct-funnel .lmct-media { display: block; max-width: 100%; height: auto; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .lmct-funnel .lmct-button:not(:disabled):hover { transform: translateY(-2px); }
}
@media (max-width: 820px) {
  .lmct-funnel .lmct-grid { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .lmct-funnel .lmct-container { width: calc(100% - 36px); }
  .lmct-funnel .lmct-button { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .lmct-funnel .lmct-button { transition: none; }
  .lmct-funnel .lmct-button:active { transform: none; }
}
```

Replace the text placeholders with approved campaign copy and insert the existing functional checkout link.

```html
<div class="lmct-funnel">
  <section class="lmct-section lmct-section--soft">
    <div class="lmct-container lmct-container--narrow">
      <p class="lmct-eyebrow">LMCT+ membership</p>
      <h1 class="lmct-title">[Approved headline]</h1>
      <p class="lmct-copy">[Approved offer and eligibility summary]</p>
      <!-- Insert your existing checkout anchor here with class="lmct-button". -->
      <p class="lmct-note">[Price, billing frequency, location and applicable terms]</p>
    </div>
  </section>
</div>
```

## Logo usage

Choose the variant in the [asset register](lmct-assets.md#lmct-logos) that reads clearly on the actual surface. Use LOGO-02 for light headers, LOGO-03 for dark banners and LOGO-01 for a supplementary small mark on a contrasting surface. Use LOGO-04 and LOGO-05 for Petrol and Market pages where those marks fit the approved treatment.

- Keep the original aspect ratio and colours. Use a responsive width and automatic height.
- Use alt text such as `LMCT+`, `LMCT+ Petrol` or `LMCT+ Market` for an informative wordmark. Set `alt=""` for a decorative repeat.
- Check loading, contrast, sharpness and mobile rendering on the published page. Verify a variant's approval and usage rights for the campaign before reuse.

### Light-background header example

```html
<a href="https://lmctplus.com/" aria-label="LMCT+ home">
  <img
    src="https://images.clickfunnels.com/12/27020b5aa843dcae99b04c65edbc00/lmct-black-logo.png"
    alt="LMCT+"
    width="180"
    style="max-width:100%;height:auto;display:block"
  >
</a>
```

## Applying the styles in ClickFunnels

- Scope the styles to the custom block. Use the existing native checkout and scripts, and run through the actual desktop and mobile funnels after styling.
- Use one coherent plan-card style per page. Keep price, billing cadence and promotional qualifications legible and close to the action. Let long button labels and prices wrap.
- Use the named font family and load the weights the page actually uses. Keep body copy upright and use mono labels sparingly.
- Use approved, location-accurate photos and video from the [asset register](lmct-assets.md). For the QLD proof section, the brief specifies four portrait videos in a responsive grid or mobile carousel and a three-column photo grid that lets users enlarge receipt photos.
- Keep keyboard focus visible and respect reduced motion. Pair any scroll-reveal styling with its required script so content remains visible.
- Use the [business model and offer audit](lmct-business-model.md) and the current campaign brief for offer details, countdown deadlines, claims and eligibility.
