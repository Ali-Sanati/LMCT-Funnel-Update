# LMCT+ giveaway design • Adrian’s January style

Use this guide for a full giveaway funnel or a single component. The reference is **$1 Million January**, the public landing **Variation** labelled `January 2027 | Million Dollar Call B` in the [ClickFunnels landing step](https://adrianjportelli-app.clickfunnels.com/funnels/13701300/steps/98913233/overview). Reviewed on 28 December 2026 in the rendered preview and the page’s header and footer code. The editor canvas also shows an older underlying page. Preview the variation to see this design.

> **Reusable brief**  
> Build this directly in my Custom HTML using Adrian’s January visual style. Write the actual markup and scoped CSS for the requested section. Keep the page independent of Claude’s override code. Start with the prize and a real human moment. Art-direct separate desktop and phone heroes. Use an electric-blue sky, a red ribbon with gold trim, dimensional prize lettering and a lime action with a hard shadow. Move quickly to a light, easy-to-compare ticket layout. Give one recommended option the gold treatment. Show the draw, real winners, practical benefits and support. Keep offer details live, write in plain Australian English and preserve the native checkout. Use only the current campaign’s facts.

## How to build future requests

**The January reference is visual only.** Its header temporarily hides sections. Its footer script reads encoded assets, markup and styles, mounts a second page in a shadow root and forwards purchases to existing package links. This explains why the preview looks different from the original Custom HTML. Leave that mechanism behind.

1. **New section or funnel** — Write a clean HTML source for each requested component, ready to paste into ClickFunnels. Put a literal, scoped `<style>` alongside its markup. Give each component a unique root such as `.lmct-prize-hero`. A full page can share one wrapper and one stylesheet. The CSS below uses `.giveaway` as shorthand for that local scope.
2. **Existing component** — Change its own structure and styles in place. Preserve its working links, data attributes, product bindings and events. Keep a single visible source of content. Avoid global resets, hiding old sections, duplicate pages, injected themes, encoded HTML and JavaScript that replaces the page.
3. **Behaviour** — Use ordinary anchors, buttons and native disclosures. Limit JavaScript to behaviour such as the clock, carousel, decorative motion or required checkout integration. Preserve ClickFunnels’ existing order form, tracking and payment controls. The layout, prize, prices, benefits and visible links must render with the campaign scripts disabled.
4. **Scope** — If asked for one ticket, banner or FAQ, build that component alone. Carry across the appropriate type, spacing and colour cues. Keep the rest of the funnel untouched.

## What makes it recognisable

The January idea is **the phone call that changes your day**. Adrian holds a stack of notes like a phone. A handwritten question points at him. Further down, the visitor can watch him make the call and see people holding their cheques. The art, headline and proof tell the same story.

For a new giveaway, choose one equally concrete moment. For a car, for example, show the approved car and Adrian holding out the keys. Use a short handwritten line about the first drive, then show a verified handover. Replace the falling cash with a few relevant accents. Keep the prize bigger than every other message.

Use visual intensity selectively. The hero feels like a promotional poster. The package section feels like three perforated event tickets on white paper. The support area is quiet. Carry the same slanted headings, navy ink, yellow labels and arrow through all three.

## 1. Build the first screen in layers

| Layer | Desktop, 800 px and up | Phone, up to 799 px |
|---|---|---|
| Deadline | Red striped strip. Close time left, four navy countdown tiles centred, live draw right. Fine gold rule below. | Close time and timer share a row. Move the draw time to a narrow navy strip underneath. |
| Navigation | White logo, four anchors, white app button and a faint divider over the sky. | White logo, Draw details and a menu button. |
| Base artwork | [Wide image](https://images.clickfunnels.com/0c/e0ca8c320940e38793bac2056aad40/lmct27-hd-1920.jpg) at 1280∶674. Prize on the left, black-shirt Adrian on the right, question and yellow arrow between. | [Phone image](https://images.clickfunnels.com/7b/fc155101404d38909fc84f44edd849/lmct27b-hero-mobile.jpg) at 440∶355. White-shirt Adrian points at the prize. Art fills 110% of the frame, anchored left and clipped on the right. |
| Live red ribbon | Relative to the artwork, left 12.9%, top 17.25%, width 32.6%, height 12.85%. | Left 3.7%, top 15.9%, width 57.4%, height 23.4%. |
| Main action | Place the copy block at left 8.36%, top 81.3%, width 42.66%. Button height 4.92% of the hero width. Centre the reassurance line below. | Put the action in normal flow on white below the artwork at 92% width. At a 390 px viewport the button measured 55 px high. |
| Ticker | Full-width red strip alternating a short message, white LMCT+ mark and prize. | Same sequence with smaller type and spacing. Repeat above the footer. |

**Inside the image** are the sky, clouds, confetti, cut-out portrait, handwritten callout and the large WIN / amount / CASH lettering. The letters have bright top edges, gold, green and silver faces, dark extruded bases, a heavy black outline, a white sticker edge and a few glints. Use a clear size hierarchy and keep the amount on one line. The white outline also separates Adrian from the sky.

**In HTML and CSS** are the campaign ribbon, navigation, timer, action and purchase reassurance. The ribbon rotates −3°. Use mirrored clipped tails, a multi-stop metallic gold edge, inset red face, gold italic month between stars and white condensed title. The ribbon is its own inline-size container so the text scales with it. Keep the title readable if the month changes. The decorative canvas notes sit over the image and ignore pointer events.

**When adapting** use a `<picture>` with a desktop source at 800 px and a dedicated phone fallback. Preload only the matching hero. Give the H1 an accessible name containing the actual prize. For a new artboard, reserve blank space for the live elements and recalculate these offsets. If the amount can change, keep a clean master and composite the prize lettering separately.

## 2. Use the campaign type and colour system

The page embeds WOFF2 fonts under aliases. Reuse the supplied faces where available. The names below are the names in CSS. For a fresh build without those files, **Poppins** for body and **Anton** for display are suggested visual substitutes. Check line breaks after substitution.

| Role | Observed treatment |
|---|---|
| Body and navigation | `LBCampaign` at 400, 600, 700 and 800. Base 16 px / 1.48. Package intro 18 px on desktop and 14 px on phone. |
| Section titles | `LBCampaignTitle`, 400, uppercase, `clamp(33px, 4.5vw, 53px)`, line-height 1.18, `skewX(-6deg)`. The condensed face supplies the weight. |
| Price | `LBCampaign` 800, `clamp(42px, 4.2vw, 59px)`, −0.055em tracking, −5° skew. Phone price 32 px with a small ONE-OFF label where accurate. |
| Action | 800 italic uppercase, −0.03em tracking, short verb phrase. Centre the label and position an arrow independently at right 5%. |
| Accents | `LBCampaignScript` for handwritten details. Ticker uses Montserrat 600 with 0.05em tracking. OUR PICK uses Poppins 800 italic. |

Use these starter rules inside a scoped component. They reproduce the values used by the reference. The class names here are portable.

```css
.giveaway {
  --navy: #061636;
  --blue: #0053ed;
  --red: #e51635;
  --lime: #95ff19;
  --yellow: #ffe637;
  color: var(--navy);
  font: 400 16px/1.48 LBCampaign, Poppins, Arial, sans-serif;
}
.giveaway .wrap { width: 92%; max-width: 1160px; margin-inline: auto; }
.giveaway .title {
  font: 400 clamp(33px, 4.5vw, 53px)/1.18 LBCampaignTitle, Anton, Impact, sans-serif;
  text-transform: uppercase;
  transform: skewX(-6deg);
}
.giveaway .cta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 55px;
  padding: 12px 43px 12px 30px;
  border: 0;
  border-radius: 15px;
  background: linear-gradient(140deg, #bbff35, #74fa10);
  box-shadow: 0 4px #347c08;
  color: var(--navy);
  font: italic 800 clamp(17px, 1.92vw, 25px)/1.2 LBCampaign, Poppins, Arial, sans-serif;
  letter-spacing: -.03em;
  text-transform: uppercase;
  text-decoration: none;
}
.giveaway .cta::after {
  content: "";
  position: absolute;
  right: 5%;
  width: 1.02em;
  height: 1.02em;
  background: currentColor;
  clip-path: polygon(0 43%,73% 43%,42% 12%,52% 2%,100% 50%,52% 98%,42% 88%,73% 57%,0 57%);
}
.giveaway .entry   { --light: #0081f3; --deep: #0644cb; }
.giveaway .premium { --light: #ffe771; --deep: #ffbb12; }
.giveaway .elite   { --light: #a73bda; --deep: #691bd2; }
.giveaway .ticket {
  background:
    repeating-conic-gradient(at 80% 13%, #ffffff11 0 5deg, transparent 5deg 12deg),
    linear-gradient(135deg, var(--light), var(--deep) 70%, var(--light));
  border-radius: 22px;
  padding: 26px 12px 22px;
  box-shadow: 0 8px 16px #05346d21;
}
@media (max-width: 799px) {
  .giveaway .ticket { border-radius: 17px; padding: 14px 10px 0; }
}
```

The deadline uses a 108° gradient from `#a70920` through `#e51c36` at 44% to `#b60d28`. Timer tiles run from `#172d59` to `#071735` with cream `#fff7ce` digits. The ticker runs horizontally from `#ef4444` to `#b91c1c`. Reserve lime for actions that lead to packages or the recommended choice.

## 3. Make the packages read like tickets

Start the section on a `#f4fbff` to white fade. Centre a short heading and one sentence explaining what the customer buys. Use three equal columns with a `clamp(14px, 2vw, 28px)` gap for January’s three offers. At 799 px and below stack them in the same order, max-width 540 px, gap 19 px. On wide screens the reference scales a roughly 1296 px canvas, so the 1160 px content area grows with it. In a fresh build, use fluid sizing and compare the proportions at 1280 and 1920 px.

| Part | Treatment |
|---|---|
| Outer ticket | Blue Entry, gold Premium, purple Elite. Place the low-contrast rays behind the name and price. Centre the name above the price on desktop. On phones put the name left and the price right. |
| Recommended option | One navy `#07193d` tag rotated −2° over the top edge, yellow star and white OUR PICK. Add a 3 px `#ffbd00` ring, deeper shadow and navy price. Use this only for the recommended offer. |
| Inset | White, 14 px radius and padding. Pair a small [gold ticket illustration](https://images.clickfunnels.com/9d/7a927d31874cb7bb3022ae250936e0/lmct27b-tickets.png) with the condensed entry count and a smaller prize line. Use blue `#0535a1`, brown `#713504` and purple `#4b0683` respectively. |
| Access | Hairline dashed divider, bold access duration, one check per included benefit and a muted dash for exclusions. Give the middle offer a pale yellow `#fff3bd` strip showing the extra value over the entry tier. Calculate it from the current offer. |
| Tear and button | A dashed white line meets two white half-circle edge cut-outs made with pseudo-elements. Align all buttons along the bottom. Side options have white buttons on desktop and white text directly on the ticket on mobile. Premium stays lime `#a5ff20` with a 5 px `#397b08` base. |

Write **PICK MY PACKAGE** for the jump to offers and **CHOOSE [TIER] · [PRICE]** for a selection. Repeat the price at the point of action. Use a compact comparison disclosure below. Reassurance such as “Pay once • No auto-renewal” belongs only on a verified one-off offer. On a recurring offer show the billing frequency clearly.

## 4. Follow the page rhythm

1. **Draw details.** On desktop place timing and a second lime package link on the left. On the right use a blue sunburst first-prize panel with torn yellow label, large white amount and [cash cut-out](https://images.clickfunnels.com/64/06f2be6ef54b80bee0e846f191a8ae/lmct27b-cash.png). Two smaller panels in yellow `#ffe466` and lavender `#dbccff` sit beneath. On phones show prizes first, then timing and the action. Distinguish close time from live draw time.
2. **Proof.** Desktop puts a full-width [blue sky band](https://images.clickfunnels.com/ee/daae7f50d54b8d9bab1ec271cbd9b2/lmct27b-sky.jpg) with [reaction video poster](https://images.clickfunnels.com/07/90545bec834e27bbd94cb4b0e14392/lmct27b-reaction.jpg) before the numbers and four winner cards. The phone layout leads with numbers and a swipeable winner story, then the video and three tilted instant photos. Tie each real photo to a prize label, name, state and verified quote. Use yellow torn tape sparingly at image seams.
3. **Benefits.** Return to white. Use two columns on desktop and a single column on narrow phones. Each has a scene above a pastel body, coloured label at upper left and one cut-out crossing the image edge. Give the text room beside the cut-out. Finish with a navy strip explaining the token benefit if applicable.
4. **Support.** Use a short question heading, visible contact details, simple divider rows with blue plus signs, then a blue reveal button for additional questions. The desktop FAQ list is about 860 px wide. End with the second ticker and compact `#091630` footer containing logo, app, contact, terms, privacy and current disclosures.

## 5. Art direction for supplied and generated images

These are original asset links from the reference. The funnel identifies their roles and filenames. It does not establish which individual files Claude generated. Keep real people, winner photos, actual venues, official logos and prize specifications grounded in approved material. Use generation for backgrounds, promotional still lifes, concept art and isolated props. Label an unbuilt venue as a concept, as January does for the gym.

| Benefit | Scene and overlapping object | Body / heading |
|---|---|---|
| Retail | [Branded bags](https://images.clickfunnels.com/90/4187fa12a643e89db89207c17a629b/lmct27-retail-printed-bags.jpg) and a red percentage tag | `#ffe9ec` / `#c11136` |
| Petrol | [Forecourt](https://images.clickfunnels.com/cb/77d85597c841f4a09a92250a5b7152/lmct27b-petrol.jpg) and [nozzle](https://images.clickfunnels.com/b3/57e3093407467da439038044b08535/lmct27b-nozzle.png) | `#e3f4ff` / `#0053ed` |
| Market | [Storefront](https://images.clickfunnels.com/4a/b189a44603430b84abae9d1d62f007/lmct27b-market.jpg) and [grocery bag](https://images.clickfunnels.com/77/890744b5924976bf2e28e66bae3adf/lmct27b-groceries.png) | `#fff5aa` / `#056535` |
| Gym | [Concept render](https://images.clickfunnels.com/8f/7a9faf50de46b091378965e4d5b512/lmct27b-gym.jpg) and [purple dumbbell](https://images.clickfunnels.com/b5/ec0fb7448c42bf99a197d34c031cdb/lmct27b-dumbbell.png) | `#eedfff` / `#6a14ac` |

Desktop scenes use a 2.65∶1 window and `object-fit: cover`. Place the transparent object 26 px from the right and 28 px below the image boundary, width 17% capped at 96 px. Apply a soft drop shadow to the silhouette. Phone scenes have a slightly diagonal lower edge and a larger relative prop.

**Prompt for a hero background**

> Create a bright Australian giveaway poster background in [wide 1280∶674 / phone 440∶355] composition. Deep cobalt at the top opens into brilliant cyan, soft sun rays and white clouds low at the edges. Add a few metallic gold and blue confetti curls with varied focus and small sharp glints. Preserve clean space for the prize on the left, an approved portrait on the right and the navigation above. Keep the main contrast away from the text zones. Deliver a clean background without people, words, logos or interface elements.

**Prompt for a floating benefit prop**

> One [object] in three-quarter view, slightly tilted, clear silhouette, bright softbox lighting from upper left, crisp glossy highlights and rich [category colour]. Show the whole object on a transparent square canvas with a small clear margin. No scene, text, watermark or ground plane. Add the shadow in CSS.

Build the final composition with the approved assets and typeset the exact prize yourself. Export separate responsive compositions. Keep all buttons, dates, prices and changing claims as HTML. See the [LMCT+ asset register](lmct-assets.md) for approved brand variants.

## 6. Check before delivery

- [ ] Open the component without January’s header or footer injection. It renders directly from its own HTML and CSS. There is one copy of each section, and surrounding ClickFunnels blocks remain visible and usable.
- [ ] Check 375, 390, 799, 800, 1280 and 1920 px. Inspect the title, face, arrow, price and action for cropping or overlap. Scroll to trigger lazy images. Check the tab order, visible focus and descriptive alt text.
- [ ] Keep motion decorative. January uses falling notes, a 30-second linear ticker and gentle 6.4-second prop movement. Pause scrolling content on focus and hover. Respect reduced motion, including any canvas loop. Keep the deadline readable as text.
- [ ] Verify the prize, deadline, time zone, entry counts, access, billing, evidence and terms against the current brief. Check the expired state. Avoid carrying January values into another campaign.
- [ ] In preview, check every tier against the matching native product, price and checkout summary. Preserve the two-step flow and stop before payment. Confirm anchors, FAQs and menu work with keyboard and touch.
