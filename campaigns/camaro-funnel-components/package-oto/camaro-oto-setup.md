# Camaro one-time offer

Open [the offline preview](camaro-oto-preview.html) and scroll below the offer to switch packages, check the expired banner or copy a component. The preview clock is a sample and the purchase links are inactive. Only paste the individual components into ClickFunnels.

## Placement in the existing funnel

Load [giveaway settings](../../funnel-redesign-2/giveaway-settings.html) once before the package script. If the page already defines `window.LMCT_GIVEAWAY`, edit that object directly. The optional `otoPrizeName` overrides `prizeName` on the card and `prizeImageAlt` overrides the image description. Update or remove both overrides when changing prizes. Set `cashAmount` to 0 to hide the cash alternative. The multiplier applies to entry counts only.

Keep the section named `1-Both-Oto-Section`. Replace the old OTO style block once with [styles](camaro-oto-styles.html). Keep the original countdown logic, package visibility rules, order handlers, tracking and legal footer.

1. In `2-UrgencyBar-Row`, replace the banner markup with [timer](camaro-oto-timer.html). It holds the clock and uses the existing timer IDs.
2. In the next row replace the old standalone clock with [notice](camaro-oto-notice.html), then replace the title with [headline](camaro-oto-headline.html). Use each once.
3. In each of `button-entry`, `button-premium` and `button-elite`, replace the comparison with [access](camaro-oto-access.html) and the price with [price](camaro-oto-price.html). Keep the native `claim-offer` button and its product mapping. Place [note](camaro-oto-note.html) below it.
4. Keep the shared native `otoDeclineLink` and the existing footer. Run [package-values](camaro-oto-package-values.html) once in place of the old package script. Skip this replacement if the live script already supplies these fields and prices.

| Package | Entries | LMCT+ access | Regular | Extra package |
|---|---|---|---|---|
| Entry | 2 → 4 | 3 → 6 days | $20 | $10 |
| Premium | 10 → 20 | 10 → 20 days | $50 | $25 |
| Elite | 30 → 60 | 21 → 42 days | $100 | $50 |

Check each product in a ClickFunnels preview before publishing. The display script does not set checkout charges, grant access or enforce expiration.
