# Dream Home Game — Art Asset Generation Prompt

**Prompt ID:** `DREAM-HOME-OBLIQUE-CARTOON-01`  
**Status:** Baseline candidate; calibrate against Style Reference 01  
**Projection:** Oblique  
**Output:** Transparent PNG sprite assets

## 1. Fixed style prompt

Use the user's original Style Reference 01 as the primary visual reference. Generate clean, readable 2D game sprites for a cheerful farm-and-home game.

> Cute hand-painted 2D mobile game asset, matching the supplied Style Reference 01: oblique three-quarter top-down game perspective, rounded organic silhouettes, clean dark green or warm brown outlines with consistent thickness, simple cel-shaded color masses, bright natural greens, warm earthy browns, restrained soft highlights and shadows, crisp readable contours, low texture density, polished casual mobile-game illustration. Keep the visual language consistent across the entire asset family. The object is a standalone reusable game sprite, fully visible, centered, with transparent background and enough clear padding. Preserve a clear ground-contact point and a coherent upper-left light direction. No scene composition.

## 2. Asset-specific prompt template

Append the following fields to the fixed style prompt:

- **Asset:** `{asset type and exact shape description}`
- **Variant:** `{size / silhouette / branch / canopy variation}`
- **Palette:** `{summer green / spring green / autumn orange / other}`
- **Components:** `{single sprite / canopy and trunk separated / ground shadow separated}`
- **Canvas:** `{target dimensions and aspect ratio}`

Generate one asset per image whenever reliable individual files are required. A contact sheet is permitted for exploration only; production assets must be individually exported and checked.

## 3. Negative prompt

Avoid photorealism, realistic 3D rendering, low-poly geometry, pixel art, watercolor wash, sketchy lines, fuzzy edges, thin inconsistent outlines, excessive leaf detail, noisy texture, glossy plastic, dramatic perspective, pure front view, pure top-down view, orthographic icon style, background scenery, ground plane, cast-shadow baked into the sprite, labels, text, watermark, UI, multiple unrelated objects, cropped silhouettes, duplicate tree silhouettes.

## 4. Generation rules

1. Always attach Style Reference 01. Do not rely on text prompt alone.
2. Keep projection, outline weight, light direction, and color density fixed across a batch.
3. Generate silhouette variants deliberately; do not accept random shape drift as a variant.
4. Generate isolated assets on true transparency. Verify the alpha channel; a checkerboard-looking preview is not proof of transparency.
5. For shader-compatible trees, retain the original albedo and create a matching semantic mask.
6. Never use a generated contact sheet directly as a runtime sprite unless it is deliberately packed as an atlas with a verified frame manifest.
7. Record the actual generation tool/model, date, source image, prompt ID, and applicable usage terms.

## 5. Shader mask contract

For `rgb-region-mask-v1`:

| Channel | Region |
|---|---|
| R | Foliage |
| G | Trunk / wood |
| B | Optional accent region |
| A | Mask coverage |

Keep outline pixels outside semantic color masks by default. Mask and albedo must have identical dimensions, crop, and alignment. Validate the mask visually before approval.

## 6. Approval gate

A candidate remains in `working` until it passes:
- visual comparison beside Style Reference 01;
- silhouette and outline consistency review;
- alpha-edge inspection on light and dark backgrounds;
- mask-channel inspection;
- engine import and seasonal shader test;
- provenance and license recording.

AI generation does not automatically imply commercial-use permission. Check and record the applicable tool/model terms for each batch.
