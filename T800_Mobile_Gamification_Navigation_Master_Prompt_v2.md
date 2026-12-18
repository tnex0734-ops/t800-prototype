# T-800 Mobile Gamification + Shared Navigation Icons — Master Antigravity Prompt v2

You are iterating an **existing T-800 frontend prototype**. This is a focused extension of the approved mobile gamification work and the shared navigation system. Do not rebuild the application or alter the three original challenge deliverables.

## Mission

1. Integrate the supplied task-reward / XP assets so Arun receives clear, satisfying feedback after successful work.
2. Replace the current generic navigation glyphs with the supplied custom T-800 SVG icon family.
3. Apply the exact same icon family and active/inactive logic to **both mobile and desktop navigation**.
4. Combine and reuse the supplied previous gamification and brand assets; do not generate another incompatible visual language.

Read before coding:
- `README.md`
- `ASSET_MANIFEST.md`
- `docs/data-and-reward-rules.md`
- `docs/task-completion-flow.md`
- `docs/motion-sequence.json`
- `assets/tokens/t800-gamification-tokens.css`
- `assets/tokens/t800-navigation-icons.css`
- `assets/tokens/t800-tokens.css`
- `references/current-arun-home.png`
- `references/current-arun-chat.png`
- `references/current-leaderboard.png`

Do not use the original illustration-atlas sprite sheet as a final production image. Use the individual transparent PNGs.

---

## 1. Inspect the existing project first

Before editing:

- Inspect `AGENTS.md`, `GEMINI.md`, project instructions, routes, component structure and existing CSS/token setup.
- Inspect `package.json` and reuse existing dependencies. Do not add a new icon or animation package just for this iteration.
- Locate the shared navigation component(s), mobile bottom navigation, mobile More sheet, desktop sidebar and all eight module entries.
- Locate the existing XP pill, team reward card, task list, chat composer, reply success handler and leaderboard.
- Search all callers before changing shared navigation or completion handlers.
- Identify existing XP award data. Do not invent award values.

Apply **Ponytail**: smallest complete code change, no speculative refactor, no duplicate nav system and no new dependencies if current primitives can do the job.

Use **Gravitas** to verify this multi-part change. Load its orchestrator first if installed. If not installed, follow its evidence-led inspection and verification principles; do not claim the plugin ran.

---

## 2. Navigation icon system — required on mobile AND desktop

Use the supplied custom SVGs in `assets/icons/navigation/`:

| Module / control | Asset |
|---|---|
| Sell | `sell.svg` |
| Chats | `chats.svg` |
| Orders | `orders.svg` |
| Customers | `customers.svg` |
| Marketing | `marketing.svg` |
| Reports | `reports.svg` |
| Team | `team.svg` |
| Setup | `setup.svg` |
| More trigger | `more.svg` |

All are hand-authored, 24 × 24 viewBox SVGs using `currentColor`, consistent 1.7 stroke, rounded caps and joins. Keep them as vectors; do not rasterise, replace with emoji, or mix in generic icon packs for these nine navigation glyphs.

### 2A. Mobile bottom navigation

The bottom bar remains exactly:

- Sell
- Chats
- Orders
- Customers
- More

Use the matching custom icon above each label. Use `more.svg` only for the More sheet trigger; More is not a ninth product module.

Rules:
- Keep labels visible; icons do not replace text labels.
- Use approximately 23–24 px glyphs within a minimum 44 × 44 px hit area (prefer 48 px when the existing layout permits).
- Selected destination uses cinnabar `#A94330`; idle icons use muted ink `#6D665F`.
- A selected item may use one restrained warm-tint surface or a small active indicator. Do not add a filled pill to every tab.
- Keep existing count badges and position them without covering the glyph: Chats `3`, Orders `1`. Do not invent badges for Sell or Customers.
- More opens the existing accessible sheet. Inside it, show Marketing, Reports, Team and Setup with their matching SVG icons. Marketing retains badge `2`; do not invent badges for Reports, Team or Setup.
- Keep icon and label alignment consistent; all four main module destinations remain one tap away.
- Maintain the existing 390 × 844 home layout and safe-area handling.

### 2B. Desktop persistent sidebar

Use the **same exact SVG glyph files** in the desktop sidebar for all eight modules:

**Work**
- Sell
- Chats (badge `3`)
- Orders (badge `1`)
- Customers

**Manage**
- Marketing (badge `2`)
- Reports
- Team
- Setup

Rules:
- Use the same glyph silhouette, colour logic and labels as mobile; only scale to about 20–21 px if the existing sidebar density needs it.
- Preserve the current Work / Manage grouping and persistent sidebar width/layout.
- Active item uses cinnabar accent and a subtle background/indicator; inactive items remain muted.
- Badges show only the exact supplied attention counts.
- Do not put Marketing, Reports, Team or Setup into a profile menu. They remain directly visible on desktop.
- Do not change routes, module names, grouping or sidebar behaviour.

### 2C. Shared icon implementation

- Prefer the existing `NavItem` / navigation component, adding an `icon` asset reference or existing component prop.
- Import individual SVGs as the codebase already handles SVGs (asset URL, SVGR or `<img>`). Do not introduce a new loader.
- `navigation-sprite.svg` is available for projects already set up to use SVG symbols; individual files are the safe default.
- Add/merge `assets/tokens/t800-navigation-icons.css` into the existing theme. Do not create a competing theme or hard-code colours across each icon.
- Use `aria-label` only when a visible label is absent; otherwise give each link/button a clear accessible name. Keep `aria-current="page"` for the active route.
- Provide visible `:focus-visible` states and restrained pressed feedback.
- Test icons against both warm-paper content and carbon sidebar surfaces. The vector should inherit `currentColor`; do not embed a fixed colour in each SVG.

---

## 3. Mobile task-to-reward experience

The experience should make this loop clear:

`Task waiting → Arun opens it → performs the work → success is confirmed → small gift opens → star is revealed → star is collected by the XP pill → next task is clear.`

This is professional CRM gamification—not a children's game and not a separate game dashboard.

### Task reward cue

- Attach a small gift cue to an eligible task or task action, using `assets/icons/gamification/task-gift-marker.svg`.
- It is a secondary signifier, not a second CTA or a large promotional card.
- Keep the full customer message visible and Reply easy to find.
- Do not animate the gift while idle.
- Use the larger transparent gift art only during a successful completion reveal.

### Chat interaction

For Priya's exact message:

“Need return gifts for my sister's wedding, about 60 pieces”

- Keep exactly three context-specific reply suggestions visible together immediately above the composer.
- No horizontal carousel, clipped suggestion or swipe-to-reveal is allowed at 390 px.
- Tapping a suggestion fills the editable composer; it never sends automatically.
- Arun may edit the selected suggestion or type a fully manual reply.
- If suggestion generation is unavailable or fails, the manual composer remains usable.
- Send remains a deliberate explicit action.
- Do not trigger XP on chat open, suggestion tap, typing or draft.

### Success and XP feedback

Trigger only after the existing local demo action returns success:

1. Confirm reply sent in the local prototype (never claim a real Instagram API send).
2. Mark this task complete once and update local pending counts once.
3. Reveal/open the task gift once and show one star token.
4. Fly the star from the task completion area to the existing XP pill. This should communicate a clear source and destination.
5. Give the XP pill one restrained acknowledgement pulse/highlight.
6. Show a concise `XP collected` status. Update the number only when the exact XP delta is available in the existing project rules/config. Otherwise keep the supplied `577 XP` unchanged.
7. Return interaction control immediately; the animation must never block the next task.

### Motion direction

Use Emil Kowalski's `animate` and `choreograph` principles:
- Animate only for feedback, state indication and the rare completion delight moment.
- Keep one lead object: the star. The gift reveal is brief; star travel follows as the causal action; the XP pill acknowledgement is secondary.
- Surrounding Home content, task text, navigation and reward card remain still.
- Prefer existing CSS transitions for simple states; use existing Motion only if a spring/interruptible path is actually needed.
- Use the project's current easing/duration tokens. Do not add a second motion system.
- Keep common button/nav interactions near-instant. The celebration is for occasional successful completion, not every tap.
- Support interruption and double-tap protection. Success must be idempotent.
- Respect `prefers-reduced-motion`: remove travel/scale spectacle but preserve the check state and XP-collected text.
- Never animate layout width/height/margins. Prefer transform and opacity.

---

## 4. Preserve the exact product and data rules

Users:
- Arun: salesperson, mostly on phone; handles chats, follow-ups and orders.
- Mohan: owner, laptop; approves Instagram posts, checks sales and controls AI rules.

Waiting:
- 12 items team-wide.
- Arun: 3 chats + 7 follow-ups = 10.
- Mohan: 2 posts awaiting approval.

XP:
- Arun 577 XP.
- Mohan 592 XP.
- Nehha 577 XP.

Team reward:
- ₹5,000.
- Five qualifying orders each by 30 December.

Other supplied order data:
- 30 open.
- One advance due on `QT-000123`.

### Never invent

The brief does not state XP points per reply/follow-up/order, level thresholds, streak rules or individual qualifying-order completion counts.

- Reuse an existing verified XP award rule if present.
- Otherwise do not invent `+5`, `+10`, etc. Keep the 577 XP balance static and show non-numeric `XP collected` feedback while the star flies into the XP pill.
- A reply can provide task-level XP feedback, but it never increments the ₹5,000 order mission.
- Only verified qualifying orders increment the five-orders-each mission.
- Do not display fake `0/5`, percentages, streaks or completion progress without source data.
- Mohan's two post approvals are not Arun's tasks and do not award Arun XP.

On successful Priya reply in the local demo, if the existing queue behavior supports it:
- Chats: 3 → 2.
- Arun's personal work: 10 → 9.
- Team waiting: 12 → 11 (two chats + two Mohan approvals + seven follow-ups).
Do not fabricate the identity or body of the next queued chat.

---

## 5. Preserve the approved visual system and other deliverables

Use the supplied tokens and existing project tokens:
- Carbon `#272522`
- Warm paper `#F4F0E8`
- Cinnabar `#A94330`
- Antique brass `#B68A4B`
- Silver grey `#B8BEC2`
- Warm white `#FFFCF7`

Rules:
- Cinnabar = primary actions and active navigation.
- Antique brass = XP, gifts and achievement feedback.
- Muted ink = idle navigation.
- Keep the approved ₹5,000 card design and stepped-block pattern unchanged.
- Do not reintroduce the ornamental scrollwork borders that were removed.
- No purple, neon gradients, decorative 3D, constant particles, unnecessary glass, repeated drop shadows or emoji nav icons.
- Do not redesign Mohan's Instagram page beyond applying the shared desktop navigation glyphs.
- Do not add new screens or modules.
- Do not alter the three challenge deliverables or the four-plus-More mobile allocation.

---

## 6. Skills to use

Use skills selectively; do not install libraries purely to claim they were used.

### Design / anti-slop
- **Hallmark**: audit this named existing screen/component; keep one clear idea per surface, tokenized colours, legible hierarchy, no invented metrics.
- **Mobbin**: study mobile CRM, task and navigation patterns; learn from patterns, do not copy a product.

### Design engineering / animation
Use Emil Kowalski's skills:
- `emil-design-eng` for navigation icon polish, press states and affordances.
- `animate` for deciding whether and how success feedback moves.
- `choreograph` for gift → star → XP sequence.
- `mobile-native` for touch sizing, safe areas, bottom navigation and keyboard behavior.
- `review-animations` to critique the actual completion animation.
- `break-ui` for narrow viewports, long text, large badges and missing values.

### Verification / code discipline
- **Gravitas**: use evidence-led inspection and verify build, state changes, screen output and no regression. If installed, load its orchestrator first.
- **Ponytail**: smallest complete change; reuse existing NavItem, state handlers, tokens and packages; avoid speculative abstraction.

If a named skill is unavailable in Antigravity, follow its principles but do not claim it executed.

---

## 7. Acceptance checks

### Mobile nav (390 × 844; also test 320, 360 and 375 px)
- Sell, Chats, Orders, Customers and More remain visible in the bottom bar.
- Each uses its supplied custom icon and visible label.
- Chats badge = 3; Orders badge = 1.
- More opens a sheet containing Marketing, Reports, Team, Setup, each with its matching custom icon.
- Marketing badge = 2.
- No clipped labels, badge/icon overlap or horizontal overflow.

### Desktop nav (1440 px)
- All eight modules appear in the existing persistent sidebar.
- Work / Manage grouping remains intact.
- Each module uses the same custom SVG icon as mobile/More sheet.
- Correct badges only: Chats 3, Orders 1, Marketing 2.
- Active/inactive, focus and hover states are legible on carbon.

### Gamification
- Task gift cue appears only on eligible work.
- No automatic reward on open/draft/suggestion selection.
- Successful reply triggers completion once.
- Gift reveal and one star-to-XP flight are visible and non-blocking.
- No invented XP amount or mission progress.
- Reply never increments the five-orders team goal.
- Failed send creates no success animation or count decrement.

### Regression
- Approved Home hierarchy, reward card, leaderboard and three reply suggestions are preserved.
- Mohan Instagram content and watched-brand overlays remain intact.
- Desktop nav gets matching icons without structural redesign.
- No ornamental border patterns are reintroduced.
- Run build/lint/type checks and capture before/after screenshots.

## 8. Final output from Antigravity

After implementation, report:
- Which navigation components were updated.
- Which SVGs are used on mobile, More sheet and desktop.
- How the task reward sequence is triggered and how duplicates are prevented.
- Whether XP award values already existed; if not, confirm no numeric amount was invented.
- Build/test results and screenshots at 390 × 844 and 1440 px.
- Any checks that could not be run.

**Done means:** one coherent T-800 icon family across phone and desktop, plus an honest and delightful task-to-XP loop on Arun's mobile Home—without changing the approved product scope.
