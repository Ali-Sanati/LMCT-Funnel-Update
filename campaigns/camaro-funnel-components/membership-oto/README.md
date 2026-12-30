# Entry monthly offer

Open [preview.html](preview.html) to see the responsive layout with inactive controls. The introductory rate is $10 each month for three months, then $20 per month from month four. The product configuration in ClickFunnels must implement these charges. Confirm the recurring Entry product, intro period, renewal, eligibility, terms and cancellation details before enabling payments.

## Separate ClickFunnels elements

Use a section titled `entry-monthly-offer`. Install [shared styles](blocks/01-styles.html) once. Place [hero](blocks/02-hero.html) in the left column and [price](blocks/03-price.html), [benefits](blocks/04-benefits.html) and [renewal](blocks/05-renewal.html) in the right column with no gaps. Stack hero first on mobile.

Keep the native purchase button directly below renewal. Use the element title `real-membership-oto` and the label **JOIN FOR $10 A MONTH**. Keep the native decline action with **No thanks, continue without membership**. Preserve the legal footer, tracking and product bindings. Remove old weekly offer content when replacing the old components.

## Single-block alternatives

Use only one implementation. [membership-oto-sections.html](membership-oto-sections.html) contains the full visual offer without controls for pages with separate native actions. [membership-oto.html](membership-oto.html) includes the existing click-forwarding integration for pages already configured with a native membership button and #no-link. The latter tracks a $10 initial conversion. Tracking does not configure the subscription.
