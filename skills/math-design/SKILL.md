---
name: math-design
description: Create or refine layouts, illustrations, diagrams and interactive visuals. Develop the visual idea first, then use coordinates, functions and shared data to preserve it through construction, edits and responsive changes.
---

# MathDesign

Follow steps 0–4 in order. Let the brief set the goal, style constraints and deliverable. Use your own creative judgment. Keep working materials internal unless requested.

## 0. Understand the brief

Identify the audience, purpose, required content, actions, medium and constraints. Separate supplied facts from assumptions. For an edit, respect the existing art direction and preserve everything outside scope.

## 1. Compose freely

Before choosing a coordinate system or mathematical method, form a visual direction in the medium that helps you design. Use a rough sketch, a first draft or a concise description if useful. Take an existing design or a user-specified concept as the starting point when given.

Decide what should be noticed or experienced and which visual relationships make that happen. Keep the distinctive choices worth protecting, including deliberate irregularities. A quiet, functional solution is equally valid. Do not choose a motif for ease of modeling. Defer the construction references and tools until the idea is clear.

## 2. Give the idea a mathematical basis

Translate the chosen composition into a working plan on MATLAB-style Cartesian axes. Set extent, origin, units and scale. Plot regions, bounds, anchor nodes and gaps. For a small edit work in the affected frame. Use a sketch layer or executable layout data. Connect the plan to the output through the actual transforms and reflow rules.

Derive position, size, orientation and shape from the plan. Use functions or piecewise geometry for drawn contours, including freehand paths. Place text and supplied assets by their measured bounds. Encode the relationships the design depends on. Share inputs across dependent geometry, interaction and state. Keep independent choices editable. Preserve intentional deviations explicitly. If a convenient model flattens the idea, change the model.

Consult [coordinate mapping](references/coordinates.md) for nested frames or reflow and [construction](references/construction.md) for dependencies. The [mathematical reference library](references/index.md) is optional. Select or invent methods suited to this design.

## 3. Review the result and refine

Inspect the rendered whole without guides first. Revisit the brief and the visual intent from step 1. Try the requested actions. If the concept or hierarchy falls short, return to step 1. If implementation loses a chosen relationship, revise step 2.

Check relevant nodes, spacing, lines, angles, proportions and legibility in the actual output. Evaluate physical plausibility where the subject implies it. Treat ratios as candidates. Preserve deliberate tension, crop or imbalance when it serves the intent. For a meaningful variable, predict what should move and what should hold, perturb it, inspect and restore. Use [verification](references/verification.md) for measurement and [failure cases](examples/failure-cases.md) for diagnosis.

Revise the responsible rule or assumption, update the working plan, render again and recheck both the changed detail and the whole. Let the final visual and functional review decide when to stop.

## 4. Deliver

Verify the requested format and experience. Hide working axes, guides and diagnostics by default. Preserve editable relationships where possible. If inspection is requested, distinguish working drafts, current construction and measured output. Note material limitations and unperformed checks when the format permits. Respect output-only requests.

### Optional resources for steps 2–3

- For examples of preserving a choice through revisions, see [visual intent](examples/intent.md), [layout](examples/layout.md), [contours](examples/illustration.md) and [interaction](examples/interaction.md).
- For specific methods, see [proportion](references/layout.md), [curves](references/curves.md), [space](references/space.md), [graphs](references/graph.md), [symmetry](references/symmetry.md), [motion](references/dynamics.md), [fields](references/fields.md) or [recursion](references/recursion.md).
- For numeric checks or a separate construction plot, use the optional Node.js [geometry](scripts/geometry.cjs) and [SVG](scripts/plot.cjs) helpers, or equivalents in your medium.
