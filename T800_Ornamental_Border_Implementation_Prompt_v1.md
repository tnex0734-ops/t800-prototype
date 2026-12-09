# T-800 — Ornamental UI Accent Implementation Prompt

You are iterating on the existing T-800 frontend prototype. Read the current project structure and existing design tokens before changing anything. This is a narrow visual refinement, not a rebuild.

## Objective
Integrate the supplied transparent ornamental scrollwork assets into the T-800 interface as a restrained decorative border treatment. The assets are inspired by the user's supplied curling / celestial border reference, but recoloured to the established T-800 brand palette.

## Critical distinction: do not alter the ₹5,000 reward card pattern
The Team Reward card already has an approved visual direction: dark charcoal surface, the original flowing/stepped visual treatment, gift illustration, `₹5,000`, `By 30 December`, `Goal: 5 orders each`, and `View leaderboard`. Keep that approved card treatment. **Do not put the new ornamental scrollwork border on the Team Reward card. Do not replace the existing reward-card pattern with this asset.** Do not change its copy, layout, reward data, dimensions or leaderboard interaction.

## Where to use the new assets
1. Primary placement: a very restrained trim along the top/right portion of the desktop application navbar or the Marketing → Instagram screen header. It must sit behind/away from controls, text, notification indicators and profile actions.
2. Optional secondary placement: use one corner flourish or ornamental divider on a screen-level section boundary only if it adds value. Do not repeat the ornament on every card or every section.
3. Do not place the ornate treatment behind dense mobile content. On mobile, omit it or use only a very small corner fragment if it remains visually quiet.

## Assets supplied
Use the files in `assets/`:
- `ornamental_top_border_dark.svg` / `.png`
- `ornamental_top_border_light.svg` / `.png`
- `ornamental_corner_dark.svg` / `.png`
- `ornamental_corner_light.svg` / `.png`
- `ornamental_divider_dark.svg` / `.png`
- `ornamental_divider_light.svg` / `.png`

Prefer SVG for responsive, crisp rendering. Select the dark or light version based on the actual surface. The asset backgrounds are transparent. Do not add a purple/blue tint.

## Visual rules
- Preserve the current T-800 palette: carbon `#272522`, warm paper `#F4F0E8`, cinnabar `#A94330`, antique brass `#B68A4B`, silver grey `#B8BEC2`, paper white `#FFFCF7`.
- The scrollwork uses muted brass, warm ivory, cinnabar and restrained silver detail.
- Keep ornamental coverage small and asymmetric; use it as an edge detail, not as a full-page wallpaper.
- No purple, cobalt, neon, excessive glow, gradient blobs, or random sparkle confetti.
- The ornament must never reduce text contrast, obscure click targets, or make the navbar harder to scan.
- Keep the existing Rubik + Roboto typography and spacing tokens.
- Do not convert the interface into a fantasy / gaming theme. This remains a practical CRM for sales work.

## Implementation guidance
- Inspect existing components and identify the shared desktop shell/navbar. Reuse its current component rather than duplicating it.
- Add the ornament as a non-interactive decorative layer (`aria-hidden="true"`, `pointer-events: none`) behind content.
- Use `background-size: contain` or an absolutely positioned `<img>` with `object-fit: contain`; preserve aspect ratio and crop only within the navbar/header's decorative region.
- Keep navigation, buttons and text in a higher stacking context.
- Make the asset responsive: desktop may show the full horizontal trim; tablet can crop it; mobile should hide it or reduce to a small corner accent.
- Avoid animating the ornament continuously. At most, use a one-time low-key opacity reveal (150–220 ms) when the screen loads. Respect `prefers-reduced-motion`.

## Do not change
- The three challenge deliverables or their dimensions.
- The mobile 4 + More navigation structure or eight-module availability.
- The Instagram metrics and supplied demo data.
- Arun's chat / AI reply suggestion workflow.
- Mohan's post approval and watched-brand overlays.
- The Team Reward card's already-approved stepped/flowing pattern and enlarged gift asset.

## QA checklist
1. Capture desktop at 1440 px and compare before/after.
2. Confirm nav labels, icons, notification badges and profile actions remain clear and clickable.
3. Check light and dark surfaces with the matching asset variants.
4. Check mobile at 390 × 844: no decorative clutter, no overlap, no extra vertical space.
5. Confirm the Team Reward card is visually unchanged.
6. Check reduced-motion mode and keyboard focus states.
7. Remove any ornamental placement that competes with the product content.

## Final instruction
Make only the smallest set of changes needed to integrate the ornament elegantly. The goal is a crafted, brand-consistent edge detail—not a new theme or a redesign of the reward card.
