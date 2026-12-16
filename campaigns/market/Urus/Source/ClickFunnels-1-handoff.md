# LMCT+ | Lamborghini Urus or $300,000

## Team review

Share **LMCT-Urus-300K-Preview.html** on its own. Save it locally and open it in a browser with JavaScript enabled. The photos, logo, fonts and interactions are embedded. An email or file manager preview may disable scripts. Only the optional terms, privacy and Facebook links need internet access. The phone link opens a dialler.

Entry is selected on first load as the lowest-priced option. Select another package and choose **Review order** to see a mock receipt. The preview collects no contact or billing information, sends no tracking events and cannot issue entries. Nothing was deployed.

## Three one-off products

| Preview key | Membership | AUD once | Access | Entries in this draw | CF1 product ID | Checkout target | Tracking content ID |
|---|---|---:|---:|---:|---|---|---|
| `entry` | Entry | A$20 | 3 days | 2 | Pending | Pending | Pending |
| `premium` | Premium | A$50 | 10 days | 10 | Pending | Pending | Pending |
| `elite` | Elite | A$100 | 21 days | 30 | Pending | Pending | Pending |

The fixed membership offer comes from page 1 of *LMCT Membership Packages Proposed Entries*. Each package expires without renewal. Configure the product, membership entitlement and draw allocation together. An AUD 100 price match with an old tier does not establish a product match. Retire the five old products from this step and remove any old multipliers from the inclusions, receipt, email, app and tracking logic.

Each tier earns 1, 5 or 15 rewards Tokens respectively for each qualifying 50 L of fuel, A$20 of petrol shop spending or A$20 of market spending. Keep these earn rates separate from the automatic draw allocations. Do not grant recurring promotion Tokens for these fixed packages.

## ClickFunnels 1 implementation

1. Work on an unpublished duplicate. The source folder includes a scoped Custom HTML fragment, its assets, editable templates and a dependency-free Node build script. For a local rebuild run `node assemble.cjs` in that folder. It writes the standalone file one directory up and regenerates the fragment.
2. Upload the assets to approved hosting, keep the supplied font licences and replace the fragment’s relative `assets/` references with final HTTPS URLs. Check font CORS. Use a full-width row with no inherited side padding or clipping. Insert the style, HTML and script once in that order. If the editor separates custom CSS and footer JavaScript, place the corresponding contents there. Keep a single `#lu-top` wrapper.
3. Obtain the three **new one-off product IDs** from the actual order step. Inspect its native product inputs on the duplicate. Map each preview key explicitly to its product ID. Never select by displayed price or position. Leave the native contact, billing and payment controls intact.
4. The inspected package cards used a CF1 `#open-popup` action. Confirm whether the new products use this same popup or a dedicated checkout URL. Replace the preview handler on `[data-review]` with the approved checkout step. Select the matching native product, trigger its existing summary recalculation, verify the price, then open the checkout once. Stop on a missing mapping. Keep the preview dialog and its no-payment message out of the live transaction path.
5. Preserve affiliate, referral, UTM and click identifiers, consent handling and attribution through checkout. Map each tier to the correct catalogue, analytics and fulfilment IDs. Pass **AUD** and the chosen amount. Record selection on a deliberate change, checkout when the real checkout opens and purchase only on confirmed payment. Check existing browser and server events for duplicates. The initial Entry state and preview clicks must never count as purchases.
6. In a test checkout verify the displayed total, receipt, entry email, app allocation, partner access and expiration for all three products. Check switching tiers after dismissal, held or declined payments, query parameters, mobile safe areas, sticky controls and reduced motion. This preview has not been tested in a hosted CF1 order step.

## Content checks before publishing

- [Public giveaway](https://lmctgiveaway.com/lamborghini-or-300k-giveaway) and the supplied desktop and iPhone captures were reviewed on 14 December 2026. The preview retains the 17 December 2026 close at 8pm AEDT, the 8:30pm AEDT Facebook draw, the second and third partner credits and the published historic winner figures. No countdown, annual upsell, tier rankings or savings projections are included.
- The [campaign terms linked in the rendered footer](https://lmctgiveaway.com/terms-luxury-or-cash) resolved to [the Urus terms](https://lmctgiveaway.com/terms-lamborghini-or-250k-giveaway). Despite the older URL slug, clause 19 specifies AUD 300,000. Confirm the permanent terms and privacy destinations, permit references, campaign close handling and applicability to the revised offer before launch. The offline file deliberately stays reviewable after the close.
- The campaign FAQ and terms differ. The preview follows clauses 6–9, 21, 38–39, 45 and 84–85. It excludes SA residents, requires an adult Australian resident, explains the 24-hour written choice and allows five business days after prize acceptance requirements are met for cash payment. It makes no tax guarantee. Retain the full exclusions and conditions at checkout.
- Confirm the proposed benefits with the membership team before selling. The preview uses the proposed partner offer access percentages, shop discounts, coffee intervals, invitations and Token earn rates. It does not treat partner coverage as a discount.

## Reusing the selector

Edit `offers.json` once. The builder uses it for the options, benefit tables and starting selection. The runtime reads the selected radio attributes into the inline summary, return bar and order dialog. `selector.html` and `option.html` contain no Lamborghini-specific imagery or names. Retain the `data-offer`, `data-out` and `data-review` hooks, the associated selector styles and the scoped script.

For the next promotion update the title in `assemble.cjs`, campaign copy, winner proof, dates, terms, permit references, eligibility, gallery, alt text and order-dialog description in `campaign.html`. Replace the campaign assets and recheck all three product mappings. The current templates expect three plural entry counts and one instance per page.

## Visual and asset notes

The design pairs LMCT+ website colours and Barlow Semi Condensed display lettering with Montserrat for the giveaway interface. The large exterior photograph leads into smaller views of the same car. The blue selected state follows the visitor’s choice. The phone layout stacks three full-width options and retains the selected tier in the return bar.

All car photos come from the existing Lamborghini Urus or $300K campaign originals. The white-and-blue LMCT+ logo and winner photographs of Holly W, Liam and Naomi S come from the campaign. No stock substitutes, generated photographs or third-party video are used. Font terms are included in `Font-Licences.txt` and the offline HTML.

