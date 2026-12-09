# unslop-anything chart — T-800 Prototype

## Product & Stack
- **Product:** T-800 AI sales app frontend prototype (challenge deliverables: Arun's 390×844 mobile Home, Mohan's 1440 px Marketing → Instagram desktop screen, and shared 8-module navigation).
- **Stack:** React 19 + TypeScript + Vite, CSS custom properties (`src/styles/tokens.css`), `lucide-react`, `motion/react`.

## Top Tasks
1. Arun (mobile): check workspace waiting summary, read `priya_gifts` Instagram DM, reply via composer, inspect `Team leaderboard`, check `30 open orders · 1 advance due · QT-000123`.
2. Mohan (desktop): inspect Instagram stats (`1,240` followers, `50` posts, `4.1%` best post engagement), inspect watched brands (`@brand_one`, `@brand_two`), review/edit/approve `Silver diya pair` carousel post, trigger local `Update now`.
3. Shared navigation: switch across all 8 modules (`Sell`, `Chats`, `Orders`, `Customers`, `Marketing`, `Reports`, `Team`, `Setup`) on phone (`bottom bar + More`) and desktop (`sidebar`).

## Brand & Accepted Decisions
- **Palette:** Cinnabar (`#A94330`), Warm Paper (`#F4F0E8`), Carbon Ink (`#272522`), Antique Brass (`#B68A4B`), Silver (`#B8BEC2`). Light palette only as defined in `T800_Design_Assets_v1`.
- **Typography:** Rubik (display/headings) + Roboto (UI/body, `tabular-nums`), defined by the brief's token pack.
- **Greeting waiver (`welcome-back`):** `"Good morning, Arun"` in `src/components/home/ArunHomeScreen.tsx` is explicitly required by the challenge brief (`Header: "Good morning, Arun"`).
