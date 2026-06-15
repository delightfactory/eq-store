# 17 - Design Tokens and Visual Foundation

## Direction
Modern premium industrial: precise, calm, high-contrast and product-led. The interface should feel engineered and trustworthy, not luxurious through decoration.

This palette is an assumption-driven foundation until EQ provides approved brand guidelines.

## Color tokens

| Token | Value | Use |
|---|---|---|
| `--color-ink-950` | `#111817` | primary text |
| `--color-ink-700` | `#394542` | secondary text |
| `--color-ink-500` | `#66736F` | metadata/placeholders |
| `--color-primary-900` | `#123B38` | primary CTA, headers |
| `--color-primary-800` | `#174A46` | hover |
| `--color-primary-100` | `#DCEAE7` | selected/subtle backgrounds |
| `--color-accent-700` | `#A95720` | accent text/icons on light surfaces |
| `--color-accent-500` | `#CC7634` | highlights, controlled emphasis |
| `--color-canvas` | `#F4F5F1` | page background |
| `--color-surface` | `#FFFFFF` | cards/forms |
| `--color-surface-muted` | `#ECEFEB` | muted sections |
| `--color-border` | `#D5DCD8` | normal borders |
| `--color-border-strong` | `#AEBAB5` | active/divider |
| `--color-success` | `#14765D` | success |
| `--color-warning` | `#9A5B05` | warning |
| `--color-danger` | `#B42318` | destructive/error |
| `--color-info` | `#175CD3` | informational |

Rules:
- primary dark teal carries core brand authority.
- copper accent is secondary and never used for long body text.
- no decorative gradient in Foundation. A gradient requires a documented semantic use and contrast test.
- all text/background combinations must pass WCAG 2.2 AA.

## Typography

### Arabic
Primary: **IBM Plex Sans Arabic**.

Fallback:
`"Noto Sans Arabic", Tahoma, Arial, sans-serif`.

Reason: technical, contemporary character with strong readability and less generic retail appearance than Cairo.

### Latin and numerals
Primary: **IBM Plex Sans** with system sans fallback.

### Scale

| Token | Mobile | Desktop | Weight/line-height |
|---|---:|---:|---|
| display | 40px | 64px | 650 / 1.08 |
| h1 | 32px | 48px | 650 / 1.15 |
| h2 | 28px | 36px | 600 / 1.2 |
| h3 | 22px | 28px | 600 / 1.3 |
| h4 | 18px | 22px | 600 / 1.35 |
| body-lg | 18px | 18px | 400 / 1.75 Arabic |
| body | 16px | 16px | 400 / 1.7 Arabic |
| body-sm | 14px | 14px | 400 / 1.6 |
| label | 14px | 14px | 550 / 1.4 |
| caption | 12px | 12px | 450 / 1.5 |

Do not use more than four font weights in the product.

## Spacing
Base unit: `4px`.

Scale:
`0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`.

Defaults:
- control vertical padding: 12px.
- card padding: 16px mobile, 24px desktop.
- section gap: 48px mobile, 80px desktop.
- content max width: 1280px; long text max width: 72ch.

## Radius
- `xs: 4px` chips/status.
- `sm: 8px` inputs/buttons.
- `md: 12px` cards/dropdowns.
- `lg: 16px` panels/dialogs.
- `xl: 24px` selected marketing containers only.

Avoid pill shapes except chips, compact filters and segmented controls.

## Elevation
- level 0: border only.
- level 1: `0 1px 2px rgba(17,24,23,.06)`.
- level 2: `0 8px 24px rgba(17,24,23,.10)`.
- level 3: `0 18px 48px rgba(17,24,23,.16)` for dialogs/drawers.

Cards use borders before shadows. Avoid floating every element.

## Buttons

### Primary
- primary-900 background, white text.
- minimum height 44px; 48px for commerce CTA.
- one primary action per decision block.

### Secondary
- surface background, primary border/text.

### Tertiary
- text/icon only; no competing visual weight.

### Destructive
- danger styling; confirmation according to impact.

Required states:
default, hover, active, focus-visible, disabled, loading and success feedback where appropriate.

## Cards
- white surface, 1px border, `md` radius.
- hover changes border/elevation subtly; no scale animation.
- image region has fixed aspect ratio and stable reserved space.
- content hierarchy: type/brand, title, price/message, availability, CTA.

## Product card state matrix

| State | Price | Primary CTA | Secondary treatment |
|---|---|---|---|
| `buy_now` | public/resolved price | Add to cart | details link |
| `request_quote` | hidden or starting-from | Request quote | details |
| `contact_sales` | configured message | Contact sales | details |
| `hybrid` | resolved price/message | context-dependent | lower-emphasis alternate CTA |
| out of stock | price may remain | Notify/contact or disabled | no misleading cart action |
| inactive/archived | not public | none | Admin preview only |
| missing image | stable branded placeholder | normal by mode | never broken image icon |

## Forms
- persistent labels above fields.
- helper/error text reserves space where practical.
- 44px minimum control height.
- Arabic alignment RTL; SKUs, email and phone may use `dir="ltr"` within RTL layout.
- errors use icon + text + color.
- multi-step progress shows meaning, not decorative percentages.

RFQ Foundation:
1. requirement: product/quantity/notes/attachment.
2. contact + review + submit.

Flooring:
1. flooring choice with visual option.
2. area method: dimensions or total m2.
3. waste control with explained default.
4. estimated result, disclaimer and Request Quote CTA.

## Admin visual foundation
- desktop content width may be fluid, with readable density controls.
- work queues precede aggregate vanity metrics.
- lists/tables support sticky headers, clear filters and row actions.
- detail pages include status, next actions and timeline.
- mobile Admin prioritizes review/approval and hides noncritical columns.

### Admin table/list states
- initial loading skeleton aligned to final columns.
- background refresh indicator without replacing content.
- empty first-use state.
- empty filtered state with clear reset.
- permission denied.
- recoverable load error with retry.
- stale/conflict state requiring refresh.
- bulk-action progress and partial failure summary.

## Feedback states

### Loading
Use skeletons only when shape is known. Use progress indicators for mutations.

### Empty
Explain why it is empty and provide one useful next action. Do not use decorative copy alone.

### Error
- validation: inline and summary for long forms.
- network: preserve data and retry.
- permission: explain access, not internal policy.
- not found: relevant navigation/search.
- fatal: reference ID and safe recovery.

### Success
Confirm the completed business outcome, include reference number where applicable, and show the next expected step.

## Motion
- durations: 120ms micro, 180ms controls, 240ms panels.
- easing: standard ease-out for entrance, ease-in for exit.
- honor `prefers-reduced-motion`.
- no scroll hijacking, parallax, or ornamental loading animation.

## RTL rules
- CSS logical properties only for directional layout.
- arrows, progress and carousels are direction-aware.
- mixed technical values use isolated LTR spans.
- focus order follows DOM and reading order.
- do not mirror universal icons such as play, check or external link.

## Visual approval gate
Before first production component:
- test Arabic headings/body, long product name, price, SKU and mixed Arabic/English.
- test all seven product-card states.
- verify focus, contrast and touch targets.
- verify mobile sticky CTA does not cover content.
- approve token changes in this document before adding one-off Tailwind values.

