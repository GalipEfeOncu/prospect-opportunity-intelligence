---
name: prospect-ui
description: Design, refine, or review Prospect's web screens, forms, research lists, evidence panel, and settings using the project's visual language and verified workflows.
---

# Prospect UI

Start with the screen's job. Name the user's next decision and the data that supports it. Read the matching part of [the experience spec](../../../docs/design/experience-spec.md) and apply the visual tokens in [DESIGN.md](../../../DESIGN.md). Use [PRODUCT.md](../../../PRODUCT.md) when the audience or scope matters.

## Make the research work legible

- Use the research record as the organizing unit. In the research list, keep the offer and its version together. Align region, date, and actual state for quick comparison. On a narrow screen, keep the title and state easy to find, then show the supporting details on a second line.
- Give each screen one clearly dominant task action. Use the teal accent for that action, selection, and focus. Use warm status color only when a state calls for attention. Keep the state visible in words.
- Use heading size, text weight, column alignment, and spacing to establish hierarchy. Prefer one readable surface for related records. Add a border, card, or label when it groups information, marks a state, or exposes an action. Skip repeated badges, synthetic metrics, atmospheric gradients, and headings that restate surrounding content.
- Keep offer, evidence, and score relationships visible. When results are implemented, a contribution should open the matching evidence. Show the source and observation time beside the finding. Keep coverage separate from score. Use the agreed wording for unknown or inaccessible evidence.
- Use short Turkish labels anchored in the task. Say “Araştırmayı başlat” for the submission that creates a run. In a quota error, say what is available and whether the next action is to reduce the limit or return to the list. Keep account choices under **Ayarlar**.

## Refine against actual behavior

Use meaningful synthetic content and the existing components before introducing a new pattern. On a data or form screen, first fix the reading order and the weakest state. Use a new asset only when it clarifies the task. Keep demo assets local for offline use.

Review the running change at desktop and 390px. Include a long Turkish title, keyboard focus, and the relevant empty, pending, or error state. Check that the same task is available in both widths and in the themes affected by the change. Use [the existing browser checks](../../../docs/testing/strategy.md) for the flow and inspect actual screenshots for reflow and hierarchy. Use [prospect-design-sync](../prospect-design-sync/SKILL.md) when a change also affects the behavior contract or the course diagrams.
