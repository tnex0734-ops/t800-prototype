# T-800 — Master Antigravity Build Prompt

> **Purpose:** Build a polished, frontend-only interactive prototype for the three deliverables in the T-800 AI sales app design challenge. This prompt is the implementation source of truth. The original challenge brief and its sample data take precedence over every design suggestion in this document.

---

## 0. Your role and working standard

Act as a senior product designer, UX architect, design engineer, motion designer and frontend engineer. Your job is to translate the T-800 brief into an original, usable, high-quality prototype—not a generic CRM template.

Work with the discipline of a strong product team:

1. Inspect the existing workspace and all provided assets before changing anything.
2. Preserve useful existing files and working code. Do not replace a project wholesale.
3. Convert the requirements below into a short implementation plan and verify the plan against the brief.
4. Build the three deliverables as coherent parts of one application.
5. Add meaningful interactions and motion, not decorative animation for its own sake.
6. Run the available checks and inspect the actual rendered UI at the required viewport sizes.
7. Fix visual defects rather than merely reporting them.

Do not claim a test, build, browser check or integration succeeded unless you actually ran it and observed the result.

### Non-negotiable scope

- Frontend only. No backend, database, authentication, API integration, real Instagram connection, real CRM service, payment integration or server-side workflow.
- Use local/static sample data and simulated interactions only.
- Exactly three challenge deliverables:
  1. Arun's salesperson Home, mobile target **390 × 844 px**.
  2. Mohan's Marketing → Instagram screen, desktop target **1440 px wide**.
  3. Shared navigation for the eight modules, demonstrated on phone and desktop.
- Do not design complete pages for all eight modules. Navigation must make all modules accessible, but only the three requested deliverables are in scope.
- Do not create an additional profile module, separate rewards module, separate analytics screen, standalone AI settings screen or other unrequested product screen.
- No Figma export, image-copy, SVG export or screen-export utility.
- No rebrand exercise. Use Anaika's website only as light product/business context and as a source for verified, relevant product photography if a suitable match exists.
- Do not use UI kits, dashboard templates or copied existing applications. Build original components. Small, appropriate primitives from libraries are acceptable only when they are adapted and do not turn the product into a template.

---

## 1. Start with a workspace audit

Before coding:

- Inspect the current directory, `package.json`, application entry points, routing, styling, existing components, assets and project instructions (`AGENTS.md`, `GEMINI.md`, `.agents/skills/`).
- Identify the current framework and package manager. Preserve the existing stack if it works.
- If the workspace is genuinely empty, use a lightweight React + TypeScript + Vite setup. Use modular components and a deliberate CSS architecture. Do not introduce a backend.
- Do not overwrite a user file without first reading it.
- Locate the extracted `T800_Design_Assets_v1` folder (or equivalent). The ZIP includes four transparent PNG illustrations, a contact sheet, design tokens and an asset manifest. Copy/import assets into the app's public asset directory without changing their visual appearance or losing transparency.
- Read `ASSET_MANIFEST.md`, `tokens/t800-design-tokens.json`, `tokens/t800-tokens.css` and `CONTRAST_AUDIT.md` before using assets or colours.

### Suggested stack if starting from an empty workspace

- React + TypeScript + Vite.
- CSS variables and modular component styles; use the existing styling system if one is already established.
- `lucide-react` for consistent functional outline icons. Never use emoji as interface icons.
- Use CSS transitions for simple state changes. Use Motion (`motion/react`) only when it materially improves a gesture, overlay or coordinated transition. Avoid adding multiple overlapping animation libraries.
- Use the package manager already used by the project. Keep dependencies lean.

Do not add chart libraries: the brief supplies only three Instagram metrics and does not require charts.

---

## 2. Read and obey the original product brief

### Product

T-800 is an AI sales app. The challenge asks for three screens that make a salesperson's day obvious, fast and fun, like a well-made game where the next move is clear.

### Users

**Arun — salesperson**
- Mostly uses his phone between shop visits.
- Needs to see what is waiting, reply to customers and log orders.

**Mohan — owner**
- Mostly uses a laptop.
- Approves Instagram posts, checks sales and sets rules for the AI.

### Problems to solve

- Pages are grouped by history rather than by job.
- Important actions are hidden at the bottom of pages inside folded sections.
- XP, missions and rewards sit apart from the work instead of driving it.

The experience must make next actions visible, reduce unnecessary navigation and connect real work to progress.

---

## 3. Source-of-truth sample data — use only these facts

Do not invent business facts, customer details, metrics, team progress, streak values, task ownership, task priority rules or AI capabilities.

### Waiting work

- 12 items total.
- 3 chats.
- 2 posts to approve.
- 7 follow-ups.

### Customer conversation

- Channel: Instagram DM.
- Handle: `priya_gifts`.
- Exact message: “Need return gifts for my sister's wedding, about 60 pieces”.

### Upcoming Instagram post

- Schedule: Thursday, 7:00 pm.
- Format: carousel.
- Product: “Silver diya pair”.
- Images: 3 photos.
- Caption: 8 hashtags.
- There are 2 posts awaiting approval, but detailed information is supplied for only this one.

### Instagram account

- 1,240 followers.
- 50 posts.
- Best post engagement: 4.1%.

### Watched brands

- `@brand_one`
- `@brand_two`

These are fictional handles supplied by the brief. Do not replace them with real brands or invent additional watched brands.

### Team and gamification

- Arun: 577 XP.
- Mohan: 592 XP.
- Nehha: 577 XP.
- Reward: ₹5,000 for **5 orders each by 30 December**.

The brief does not give each person's order count, mission completion percentage, XP earning rules, level thresholds or current streak values.

### Orders

- 30 open orders.
- 1 advance due on order `QT-000123`.

No order value, customer identity or advance amount is supplied.

### Unspecified information — do not fabricate

- Exact task-priority algorithm.
- Whether the 12 waiting items are personal to Arun or workspace-wide.
- Ownership of the seven follow-ups.
- Exact ownership/routing of the two post approvals beyond the user roles described in the brief.
- The second post's title, images, caption or schedule.
- Exact calendar date for “Thursday”. Do not infer it.
- XP earning rules or points awarded per action.
- Streak rules, current streak counts or streak history.
- Team members' completed order counts or live mission progress.
- Exact AI capabilities or the settings Mohan can configure.
- What “Update now” refreshes or connects to.

### Safe handling of ambiguity

- Present the 12 items as a **workspace waiting summary** unless explicit assignment data is available. Do not imply all 12 are Arun's personal tasks.
- The supplied Priya conversation is the featured task example. Show one focused task at a time, but do not claim it was selected by an implemented priority algorithm.
- Keep the two post approvals visible as a count. Show detailed information only for the Silver diya pair. Communicate that one additional approval exists without inventing its details.
- Keep the seven follow-ups in the waiting breakdown. Do not assign them to Sell or Customers without evidence.
- Keep the one advance due separate from the 12 waiting items.
- Show current XP totals and the exact reward condition. Do not show fabricated progress bars, percentages, levels or streak counts.
- AI rules can be represented as a destination under Setup, but do not invent toggle names, automation capabilities or policies.
- “Update now” may produce a local simulated “Refresh requested” state. Do not claim real external data was fetched.

---

## 4. Information architecture and navigation

T-800 has exactly eight named modules:

1. Sell
2. Chats
3. Orders
4. Customers
5. Marketing
6. Reports
7. Team
8. Setup

All eight modules must be available on both phone and desktop. The navigation layouts may adapt by device.

### Mobile navigation — four primary destinations + More

Persistent bottom navigation:

- Sell
- Chats
- Orders
- Customers
- More

The More control opens a bottom sheet containing:

- Marketing
- Reports
- Team
- Setup

“More” is a navigation control, not a ninth module. Do not move modules into Profile. The Home/Today landing experience is not a ninth module; make it reachable through the product mark/header or an appropriate Home affordance without altering the eight-module list.

### Desktop navigation — persistent sidebar

Show all eight modules in a left sidebar, grouped for scanning:

**Work**
- Sell
- Chats
- Orders
- Customers

**Manage**
- Marketing
- Reports
- Team
- Setup

The grouping labels are navigation categories, not extra modules. On the Instagram deliverable, Marketing is the active item.

### Attention badges

Use only grounded counts:

- Chats: 3 waiting chats.
- Marketing: 2 posts awaiting approval.
- Orders: 1 advance due.

No invented badges for Sell, Customers, Reports, Team or Setup. Do not assign the seven follow-ups to an unsupported module. Make badge meaning accessible in text or assistive labels; colour alone must not communicate meaning.

### Navigation interaction requirements

- Active module is visually obvious.
- All targets are keyboard-accessible and have visible focus states.
- Mobile More sheet opens/closes predictably, supports Escape where keyboard is available and does not trap the user unexpectedly.
- Clicking the T-800/product mark returns to the Home/Today experience; this does not create a ninth module.
- Provide an unobtrusive prototype route/switcher for moving between the three challenge deliverables during review. Keep this prototype control outside the actual 390 × 844 Home composition and outside the 1440 desktop screen's product content.
- Do not build full pages for the other seven modules. A minimal “outside this challenge preview” destination state is acceptable if a nav item needs a click target, but do not turn it into another designed deliverable.

---

## 5. Deliverable 1 — Arun's mobile Home

**Target artboard: exactly 390 × 844 px.** The mobile experience must also remain usable at nearby phone widths, but the judging target is 390 × 844.

### Product objective

Within five seconds, a first-time salesperson should understand:

1. What is waiting.
2. What action to take next.
3. How to access the other modules.

### Recommended hierarchy

Use a focused, vertical composition:

1. **Header:** “Good morning, Arun” or an equally direct greeting; compact personal XP indicator showing `577 XP`.
2. **Team mission/reward:** clearly state `₹5,000` and `5 orders each by 30 December`; show the three current XP values (Arun 577, Mohan 592, Nehha 577) as supporting team context. Do not invent mission completion counts.
3. **Waiting summary:** `12 waiting`, broken down into `3 chats`, `2 approvals`, `7 follow-ups`. Label this as workspace waiting/attention if ownership is unresolved.
4. **Focused task card:** show the supplied Instagram DM from `priya_gifts` with the exact message. Give it one dominant primary action: `Reply to customer`.
5. **Order attention:** show `30 open` and `1 advance due · QT-000123` as a compact secondary attention row. This is not part of the 12 waiting items.
6. **Fixed bottom navigation:** Sell, Chats, Orders, Customers, More.

This is a hierarchy, not a requirement to cram every section into identical cards. Prioritise the task, keep the reward compact, and ensure the 390 × 844 layout doesn't overflow horizontally. Use natural vertical scrolling only if unavoidable; do not hide important actions below folds.

### Task interaction

- Selecting `Reply to customer` opens a focused chat/composer view or a clearly bounded panel appropriate to the mobile viewport.
- Preserve the exact source message.
- A demo response may be typed by the reviewer, but do not pre-populate fabricated customer facts or claim the message was sent to Instagram.
- `Send` produces a local simulated sent state and an explicit confirmation such as “Reply marked as sent in this demo”.
- Update the local task state and show a next-step/next-task state without inventing the content or priority of an unseen task.
- Do not automatically award XP unless a genuine XP rule is supplied. Acknowledge completion without fabricated points.
- Keep the user able to return to Home and access the other modules.

### Gamification treatment

Gamification must be integrated into work, not detached into a game dashboard.

- Personal XP: show `577 XP`.
- Team XP: show Arun `577`, Mohan `592`, Nehha `577`.
- Shared mission: `5 orders each by 30 December`.
- Shared reward: `₹5,000`.
- Streaks/achievements: design the visual component/state language, but do not display a fake current streak count, history or level.
- Use the supplied custom XP diya, achievement medallion, team reward gift and streak/lotus diya PNGs from the asset ZIP when relevant. Keep illustrations secondary to numbers and actions.
- A real user action should receive immediate feedback. Only update XP/mission values when underlying demo data supports that update.

### Mobile constraints

- Primary actions sit within comfortable thumb reach, ideally in the lower content region or as a clear sticky action where appropriate.
- Touch targets at least 44 × 44 px; 48 px is preferred for primary actions.
- Body text at least 14 px.
- Keep fixed bottom navigation clear of the device safe area and content.
- Do not use hover-only states.
- Do not implement swipe-to-delete on customer or order records. Only implement a swipe gesture when it is safe, reversible and supported by a clear action; otherwise use explicit buttons.

---

## 6. Deliverable 2 — Mohan's Marketing → Instagram desktop screen

**Target desktop width: 1440 px.** The brief specifies width, not a fixed height. Use a sensible desktop canvas and allow natural content flow without clipping.

### Product objective

Mohan should be able to understand Instagram performance, see watched brands, and review/approve upcoming posts without hunting through sections.

### Persistent application shell

- Include the desktop sidebar with all eight modules.
- Marketing is active.
- Use the shared navigation system described above.
- The sidebar is application navigation, not part of the marketing page's content hierarchy.

### Page hierarchy

1. **Page heading:** Marketing → Instagram.
2. **Primary page action:** a clear `Update now` button.
3. **Three Instagram statistics:**
   - `1,240` followers.
   - `50` posts.
   - `4.1%` best post engagement.
4. **Brands we watch:** `@brand_one` and `@brand_two` only.
5. **Upcoming post approval area:**
   - Show `2 awaiting approval`.
   - One detailed card for `Silver diya pair`.
   - `Thursday · 7:00 pm`.
   - Carousel · 3 photos.
   - Caption with 8 hashtags.
   - Visible `Edit` and `Approve` controls.
   - Clearly acknowledge that one other approval is waiting, without inventing its details.

### Product photo handling

The exact three photos for “Silver diya pair” were not included in the brief. Anaika's official website may be used as a source for product photography only when the exact item is verified. Do not substitute a different Anaika product and label it as the Silver diya pair. If the exact photo isn't available, use a tasteful, clearly illustrative placeholder that does not pretend to be the real product image. The XP diya illustration is not product photography.

### Approval interactions

- `Edit` opens a focused overlay/drawer for reviewing the post details. Do not invent the caption text or hashtags; show the supplied metadata only.
- `Approve` changes the local demo status and gives visible confirmation. Do not claim a real Instagram post was published.
- The approval count may update locally in the demo after approval, but do not fabricate the unseen second post's content.
- Keep the main post summary and Edit/Approve actions visible on the page. Important controls must not be hidden inside an overlay.

### Update now interaction

- Button is visually obvious.
- Clicking it may show a non-blocking local state such as “Refresh requested” or “Demo data is up to date”.
- Do not fetch or imply real Instagram data.
- Keep Update now as the main page-level action; Edit and Approve remain contextual actions inside the post card.

### Data visualisation restraint

There are only three supplied stats. Do not invent follower-growth charts, reach, impressions, click-through, revenue, sentiment, algorithm scores or additional performance metrics. Use stat cards or a clean metrics row, not empty charts.

---

## 7. Deliverable 3 — shared navigation demonstration

Show the actual eight-module navigation in both responsive forms:

### Phone state

- Bottom bar: Sell, Chats, Orders, Customers, More.
- Expanded More bottom sheet: Marketing, Reports, Team, Setup.
- Attention badges: Chats 3, Marketing 2, Orders 1.

### Desktop state

- Persistent sidebar.
- Work group: Sell, Chats, Orders, Customers.
- Manage group: Marketing, Reports, Team, Setup.
- Attention badges grounded in the supplied counts.
- Active item styling.

This deliverable is a navigation-system demonstration, not eight separate module pages. The same navigation components must be reused on the mobile Home and desktop Instagram screen.

---

## 8. Visual direction — Cinnabar, Silver & Ink

Follow the design tokens in the asset ZIP. The working visual direction is premium, structured, warm and distinctive, with restrained Indian craft-inspired details. This is not a new Anaika brand identity project.

### 60–30–10 colour principle

Treat the ratio as a visual allocation guide, not a rigid arithmetic rule on every screen:

- **60% dominant:** warm paper / light surfaces.
- **30% structure:** carbon ink, sidebar and strong typographic structure.
- **10% accent:** cinnabar for primary actions and selected states.

### Core colours

- Warm paper: `#F4F0E8`
- Surface: `#FFFCF7`
- Raised white: `#FFFFFF`
- Carbon ink: `#272522`
- Secondary ink: `#625A52`
- Cinnabar: `#A94330`
- Stone: `#E2D9CE`
- Antique brass: `#B68A4B`
- Silver: `#B8BEC2`

Semantic status colours:

- Waiting background/text: `#F4E6D1` / `#754A1D`
- Success background/text: `#E3EEE5` / `#24573A`
- Information background/text: `#E3ECF0` / `#26586B`
- Error background/text: `#F6E2DB` / `#8F3428`

Use the token files in the assets ZIP. Do not scatter raw hex values throughout component styles. Do not invent new accent colours without a real semantic need.

### Prohibited visual shortcuts

- No purple.
- No purple/blue AI gradients.
- No neon gradient washes.
- No generic glassmorphism.
- No random gradient metric cards.
- No decorative gradient background behind content.
- No excessive shadows or identical cards repeated everywhere.
- No excessive ALL-CAPS eyebrow labels.
- No random emoji icons.
- No fake AI chat panel or AI assistant widget unless explicitly required by the brief.
- No unnecessary charts or fabricated metrics.

### Typography

Use the chosen pairing:

- **Rubik:** headings, page titles, section titles and selected short callouts. Weights 500, 600 and 700.
- **Roboto:** body, navigation, buttons, form controls, tables and numeric content. Weights 400, 500, 600 and 700.

Use `font-variant-numeric: tabular-nums` for XP, counts and monetary values. Ensure typography remains readable at the required phone width. The asset ZIP's CSS token file contains the font import and type variables. Do not add a third typeface without a clear reason.

Suggested hierarchy:

- Desktop page title: 24–28 px.
- Mobile page title: 22–24 px.
- Section headings: 16–18 px.
- Body: 14–16 px minimum on mobile.
- Supporting metadata: 12–13 px only when genuinely secondary.
- Buttons: 14–16 px, medium/semibold.

### Surfaces and layout

- Use warm paper as the main canvas and paper-white for important content surfaces.
- Use the dark carbon sidebar on desktop.
- Vary layout by content priority; do not put every piece of information in an identical rounded card.
- Use restrained borders and shadows.
- Recommended card radius: 14–16 px; controls 10–12 px.
- Use a 4 px spacing base with 8/12/16/20/24/32/40 px steps.
- Desktop sidebar target: approximately 232 px.
- Mobile horizontal content inset: approximately 16 px.
- Desktop content inset: approximately 28–32 px.
- Mobile bottom navigation: fixed, safe-area aware and approximately 68–76 px before safe-area inset.

### Illustration system

Use the supplied individual PNG illustrations:

- `xp-diya-emblem.png`
- `achievement-medallion.png`
- `team-reward-gift.png`
- `streak-lotus-diya.png`

They form one ink-and-watercolour craft-inspired family in silver, brass, cinnabar and natural foliage tones.

Rules:

- Preserve alpha transparency and aspect ratio.
- Use `object-fit: contain`.
- Do not enlarge decorative art beyond its role.
- XP number and mission amount must remain more prominent than illustrations.
- Do not use the contact sheet inside the product UI; it is for review only.
- Do not create a different illustration style for each screen.
- Do not use sacred iconography as routine gamification decoration.

### Product photography

Use genuine Anaika product photography only when the product can be correctly identified. The exact Silver diya pair photos are not supplied. Use a neutral placeholder for that scheduled post until a correct image is available. Never pass an illustration off as a real product photo.

---

## 9. Motion and interaction quality

Motion should be intentional, responsive and tied to user action. Avoid generic entrances and animations on every card.

### Motion principles

1. Motion explains what changed.
2. Immediate feedback follows user action.
3. Motion never blocks the next task.
4. Important information remains understandable with motion disabled.
5. Avoid constant looping, bouncing, pulsing or floating decorations.

### Three motion levels

**Level 1 — Micro feedback**
- Button pressed/loading state.
- Checkmark confirmation.
- Attention badge count/state change.
- Small task-card state transition.

**Level 2 — Meaningful progress**
- XP number transition only when a real value changes.
- Mission state update only when actual progress data exists.
- Progress indicator fill only when the numerator/denominator are supplied.

**Level 3 — Milestone celebration**
- A brief achievement illustration reveal for a verified milestone.
- Small, restrained celebratory treatment.
- Never show a fabricated “reward unlocked” state.

### Timing guidance

Use platform-appropriate timings rather than one universal duration:

- Micro feedback: roughly 120–180 ms.
- Small component enter/exit: roughly 180–240 ms.
- Bottom sheet/modal transition: roughly 220–300 ms.
- Major milestone: brief and non-blocking.

Use suitable easing: ease-out for entrances, ease-in for exits, and a natural spring only for direct manipulation where it feels physically coherent. Do not animate layout properties expensively when transforms/opacity work.

### Gesture guidance

The user likes swipe-to-reveal interactions similar to Swiggy. Only use swipe gestures for safe, reversible actions with a clear label and an equivalent visible button. Do not implement swipe-to-delete for customer conversations or order records. Do not invent a new action such as Archive/Snooze if the prototype has no defined behaviour for it. Use pointer/gesture handling that does not break vertical scrolling. Provide keyboard/tap alternatives.

### Reduced motion

Respect `prefers-reduced-motion`. When reduced motion is requested, replace spatial animation with immediate state updates or subtle fades. Do not remove important status feedback.

---

## 10. UX writing and interface language

Use direct, warm, action-oriented copy. Keep language concise and professional. Do not use childish gamer phrases such as “Crush it!”, “You're a legend!” or “Epic win!”.

Suggested copy patterns:

- “Good morning, Arun”
- “12 waiting”
- “Your next task”
- “Reply to customer”
- “Done. Your next task is ready.”
- “5 orders each by 30 December”
- “Ready for your review.”
- “Post approved in this demo.”
- “Refresh requested”

Use “demo” or “simulated” language where it prevents the prototype from implying a real backend action.

---

## 11. Component architecture and implementation quality

Build reusable, appropriately scoped components. Do not create one giant JSX file containing every screen and interaction.

Suggested component structure (adapt to the workspace's existing conventions):

```text
src/
  app/
    App.tsx
    routes.tsx
  components/
    shell/
      DesktopSidebar.tsx
      MobileBottomNav.tsx
      MoreSheet.tsx
      PrototypeSwitcher.tsx
    ui/
      Button.tsx
      Badge.tsx
      IconButton.tsx
      Sheet.tsx
      Modal.tsx
      Toast.tsx
    gamification/
      XpIndicator.tsx
      TeamMissionCard.tsx
      AchievementArtwork.tsx
    home/
      WorkspaceWaitingSummary.tsx
      FocusTaskCard.tsx
      OrderAttentionRow.tsx
      ReplyComposer.tsx
    instagram/
      InstagramStats.tsx
      WatchedBrands.tsx
      PostApprovalCard.tsx
      PostReviewOverlay.tsx
  data/
    demoData.ts
  styles/
    tokens.css
    globals.css
    motion.css
  assets/
    ...
```

### Code quality rules

- Use TypeScript types/interfaces for all structured demo data and component props.
- Keep the supplied sample data in one clear data module; do not scatter values through markup.
- Use semantic HTML, labels and buttons.
- Avoid clickable `div` elements; use native buttons/links appropriately.
- Provide accessible names for icon-only controls.
- Ensure focus-visible styles.
- Keep modal/sheet focus and Escape behaviour correct.
- Use `aria-live` or an equivalent accessible announcement for success/error states where appropriate.
- Do not use placeholder-only form labels.
- Reserve image dimensions to prevent layout shift.
- Use responsive CSS and safe-area insets.
- Handle long handles, long copy and narrow viewport widths without clipping.
- Do not add backend abstractions, API clients or fake network services.
- Keep UI demo state local and resettable.

### Prototype view access

Provide a minimal way to navigate between the three deliverables while reviewing. Prefer explicit routes or a discreet prototype switcher separate from the T-800 screen frame. The actual Home must remain a 390 × 844 portrait design; do not turn it into a square card or dashboard thumbnail. The desktop Instagram page should be viewed at 1440 px width.

---

## 12. Skill and reference workflow

The user expects relevant design and engineering skills to be used. Inspect existing project skills first; do not install duplicates or globally modify the user's environment.

### Primary design skill

UI UX Pro Max, upstream repository:
`https://github.com/nextlevelbuilder/ui-ux-pro-max-skill`

If absent and the environment supports project-local installation, use:

```bash
npx ui-ux-pro-max-cli init --ai antigravity
```

Use its design-system and UX guidance for page structure, typography, colour, touch and responsive checks. Verify search results fit this CRM brief; do not blindly accept generic palette recommendations.

### Frontend design guidance

Anthropic frontend-design skill:
`https://github.com/anthropics/skills/tree/main/skills/frontend-design`

Use it as a critique lens for distinctive, intentional design, non-templated choices, typography, grounded content and avoiding generic AI-generated layouts. The brief and this prompt override any generic skill suggestion.

### Motion and gesture skills

Emil Kowalski's skills:
`https://github.com/emilkowalski/skills`

Relevant skills include `animate`, `gestures`, `review-animations`, `remove-animations`, `mobile-native`, `break-ui`, `fix-layout-shift` and `animation-performance`.

If not already available and installation is appropriate, inspect/use the official skills installer:

```bash
npx skills@latest add emilkowalski/skills
```

Use only the relevant skill guidance; do not add every animation to the product. In particular, use `remove-animations` and `break-ui` as critical review tools.

### UX quality gates

`https://github.com/plugin87/ux-ui-agent-skills`

This project documents an Antigravity/Gemini-compatible setup:

```bash
npx ux-ui-agent-skills@3.1.1 init --agent antigravity
```

Before running it, check whether the relevant gates/instructions are already present and whether the workspace is trusted. Prefer project-local installation. Review the output and use the relevant accessibility, responsive, interaction and visual-quality gates. Do not add overlapping instructions blindly.

### Mobile research

Use Mobbin for real mobile app flows and interaction references:
`https://mobbin.com/`

Study mobile CRM/task/list/navigation/chat patterns rather than shrinking desktop screens to mobile.

### AI interaction research

Use Aiverse.design:
`https://aiverse.design/`

Use it only to inform AI review, human oversight, configuration and content approval patterns. Do not invent T-800 AI capabilities.

### Component and motion resources

Use selectively as references/primitives, not as templates:

- `https://ui.shadcn.com/`
- `https://21st.dev/`
- `https://animate-ui.com/`
- `https://magicui.design/`
- `https://ui.aceternity.com/`
- `https://reactbits.dev/`
- `https://motion-primitives.com/`
- `https://cult-ui.com/`
- `https://affectui.com/`
- `https://transitions.dev/`
- `https://60fps.design/`
- `https://motionin.design/`
- `https://backgrounds.supply/`

The challenge prohibits copied apps, UI kits and templates. Build original layouts and components.

---

## 13. QA and acceptance checklist

Do not call the prototype complete until the following have been checked.

### Functional

- [ ] Exactly three challenge deliverables are implemented.
- [ ] Arun Home includes all supplied waiting categories and the exact Priya DM.
- [ ] Home surfaces one focused task and one obvious primary action.
- [ ] Reply interaction produces a clear local confirmation.
- [ ] Team XP values and reward condition are exact.
- [ ] No fabricated mission progress, streak values or XP awards.
- [ ] Order summary shows 30 open and one advance due on QT-000123.
- [ ] Instagram stats are exactly 1,240 followers, 50 posts and 4.1% best post engagement.
- [ ] Watched brands are exactly @brand_one and @brand_two.
- [ ] Silver diya pair post metadata is exact.
- [ ] Two approvals are represented, but only one has detailed content.
- [ ] Edit, Approve and Update now work as local demo interactions and do not claim real external integration.
- [ ] All eight modules are accessible in mobile and desktop navigation.
- [ ] Mobile More sheet opens and closes correctly.
- [ ] Badge values are grounded: Chats 3, Marketing 2, Orders 1.

### Visual

- [ ] Mobile Home is checked at exactly 390 × 844.
- [ ] Desktop Instagram is checked at 1440 px width.
- [ ] Mobile Home remains portrait and is not shown as a square card.
- [ ] No horizontal overflow at target and nearby responsive widths.
- [ ] Typography uses Rubik + Roboto with correct weights and line heights.
- [ ] Colour system follows Cinnabar, Silver & Ink tokens and approximate 60–30–10 allocation.
- [ ] No purple, purple gradients or generic AI gradient treatments.
- [ ] Cinnabar is used deliberately; semantic status colours remain distinct.
- [ ] Images preserve aspect ratio and transparency.
- [ ] Illustrations do not obscure task text, numbers or primary actions.
- [ ] No fake product photo is presented as the actual Silver diya pair.
- [ ] Card hierarchy is varied; not every content block is the same card.
- [ ] No unnecessary charts, decorative animations or invented data.

### Accessibility and interaction

- [ ] Normal text contrast is at least 4.5:1.
- [ ] Large text contrast is at least 3:1.
- [ ] Touch targets are at least 44 × 44 px.
- [ ] Mobile body text is at least 14 px.
- [ ] No important action depends on hover.
- [ ] Keyboard navigation and visible focus are working.
- [ ] Icon-only controls have accessible labels.
- [ ] Reduced-motion preference is respected.
- [ ] Motion responds to user action and does not delay work.
- [ ] Long labels/content do not clip.

### Engineering

- [ ] TypeScript check passes if TypeScript is used.
- [ ] Lint/format checks pass if configured.
- [ ] Production build passes.
- [ ] Browser inspection has been performed at the required viewports.
- [ ] Core interactions have been exercised manually or with browser tests.
- [ ] No console errors or broken asset paths.
- [ ] No claims of backend functionality.

Report which checks were actually run and which remain unverified. Do not fake a green checklist.

---

## 14. Implementation sequence

Execute in this order, without stopping after making a basic scaffold:

### Step A — Inspect and plan

Audit the workspace, read existing project files and assets, check the relevant skills and write a short implementation plan. Keep the original brief as the source of truth.

### Step B — Build shared foundations

Set up tokens, typography, icon conventions, reusable buttons/badges, app shell, responsive navigation and local demo data.

### Step C — Build Arun's Home

Implement the exact mobile hierarchy, focused task, gamification summary, order attention and interactions. Verify at 390 × 844.

### Step D — Build Mohan's Instagram

Implement the 1440 px desktop shell, metrics, watched brands, post approval and Update now. Keep the one known post accurate and the second approval unspecified.

### Step E — Build navigation demonstration

Show mobile default/More-expanded states and the complete desktop sidebar. Reuse the same navigation components in the other deliverables.

### Step F — Motion and micro-interactions

Add only purposeful state transitions, sheet/modal movement, button feedback, task completion and verified progress updates. Respect reduced motion.

### Step G — Critique and QA

Use the selected design/animation skills and the acceptance checklist. Inspect actual browser output at target viewports. Fix issues, then recheck.

### Step H — Final report

Summarise the three deliverables, interactions implemented, assets used, commands run, build/test status and any remaining limitations. Be precise and honest.

---

## 15. Final instruction

Build a coherent, distinctive and polished frontend prototype that satisfies the original T-800 challenge—not a generic dashboard, not an AI demo, not a jewellery storefront and not a backend application.

Keep the work focused on real sales tasks, owner-side Instagram approvals, shared navigation and work-connected gamification. Use the exact supplied sample data. Make the next action obvious. Make the interface feel carefully designed and the motion feel intentional.

**Do not add features just because a component library or skill suggests them. The challenge brief is the boundary.**
