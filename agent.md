# Reusable Design Skills

These skills are distilled from a full scan of the 134 `DESIGN.md` files in [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/main/design-md). The collection is a library of distinct brand systems, not one unified design system. Use the skills below as a practical checklist in this repository; consult an individual source `DESIGN.md` when the user names a specific brand or style.

## Apply by relevance

Use these skills whenever a task involves visual design, UI, front-end layout, or design critique. Apply them to the work—not mechanically to unrelated questions, code-only fixes, or every sentence of a response. Never combine all 134 brand styles into one interface. Preserve explicit user direction and the project's established identity; do not clone a reference literally.

This repository also includes the Hallmark design skill at [`skills/hallmark/SKILL.md`](skills/hallmark/SKILL.md), with its licensed themes, references, and scripts. Read its entry point and only the references relevant to the task. Hallmark's exact house rules are not universal: use the Hallmark workflow when the user asks for it or it clearly fits the task, and preserve the user's explicit design constraints whenever they conflict with a style-specific preference. The broader skills in this file are the default craft checklist; Hallmark is an optional, more prescriptive design workflow.

## Skill: Establish a coherent visual system

- Before changing UI, identify the audience, purpose, existing brand, content, and desired mood.
- Choose one clear visual direction and express it through a small, intentional set of tokens: semantic colors, type roles, spacing scale, container widths, radii, borders, shadows/elevation, and interaction states.
- Give each token a role. Accents should signal something consistently; do not add hues or effects merely for decoration.
- Treat brand-specific values and rules as belonging to that brand. Do not transfer a palette, font, radius, or signature motif from a reference without the user's direction.

## Skill: Compose clear hierarchy and rhythm

- Make the primary purpose and next action obvious. Use deliberate hierarchy in scale, weight, contrast, placement, and whitespace.
- Build a repeatable page rhythm with consistent section spacing, aligned containers, and a responsive grid appropriate to the content.
- Use display typography sparingly and keep long-form text comfortable to read. Specify line-height and tracking by role, not as global tweaks.
- Use cards, rules, bands, or open space intentionally. Flat, card-heavy, editorial, and layered treatments are all valid only when they serve the chosen direction.

## Skill: Make components feel related

- Define consistent patterns for navigation, buttons, links, forms, cards, tags, and feedback states.
- Distinguish primary, secondary, and quiet actions through a consistent hierarchy; keep focus, hover, pressed, disabled, and selected states intentional.
- Use elevation, borders, surface contrast, and corner radii as a coherent system rather than stacking every effect on every element.
- Prefer reusable styles and semantic tokens over one-off visual values. Keep component styling aligned with its page context.

## Skill: Design for real screens and access

- Check narrow, medium, and wide layouts. Reflow content rather than merely shrinking desktop geometry; prevent overflow and preserve reading order.
- Make controls comfortably tappable, forms clearly labeled, and text/background contrast sufficient. Never rely on color alone for meaning.
- Preserve keyboard navigation and visible focus. Respect `prefers-reduced-motion`; animation should communicate state or support orientation, not block access.
- Choose image aspect ratios, crops, overlays, and responsive behavior intentionally; ensure imagery supports rather than obscures content.

## Skill: Implement and verify the design

1. Inspect the current app, its tokens, components, content model, and relevant user constraints before editing.
2. Plan a compact token and component change set; avoid unrelated redesigns.
3. Implement with existing project conventions and keep visible content configurable where the project's CMS/admin requirements apply.
4. Verify the production build and inspect the affected UI at mobile and desktop widths. Check loading, empty, error, and interactive states where relevant.
5. Explain what changed and what was verified without claiming visual or production checks that were not performed.

## Using the source collection

- The 134 source documents describe separate systems (including materially different palettes, typography, shapes, and interaction rules); their recommendations can conflict. Treat them as references, not universal commands.
- When asked to use one, read that specific `DESIGN.md`, extract its design tokens and signature rules, then adapt them to the project's content and constraints. Attribute the chosen reference when useful.
- Do not imply that all source files are embedded in this document or automatically loaded as instructions. This compact guide is the reusable synthesis; the catalog remains the source for brand-specific details.
