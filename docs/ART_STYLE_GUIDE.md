# Art Style Guide — v1.0

## 1. Style Reference

- ID: `style-reference-01`
- Source: user-provided forest gameplay screenshot
- Direction: clean, colorful, hand-drawn cartoon game art
- Projection: oblique
- Runtime representation: 2D Sprite

The screenshot is the authoritative visual reference. Search-result images and generated explorations are secondary references only and must never silently replace it.

## 2. Visual Characteristics

### Shape language
- Rounded, organic silhouettes; avoid mechanically perfect cones, spheres, and cylinders.
- Clear separation between major masses (canopy tiers, trunk, ground contact).
- Slight asymmetry is preferred over repetitive procedural-looking geometry.
- Silhouettes must remain recognizable at the intended in-game display size.

### Linework
- Use a stable dark colored outline, generally dark green or warm dark brown rather than pure black.
- Outer contours are stronger than internal detail lines.
- Keep line weight visually consistent across assets at their final display scale.
- Avoid sketchy, fuzzy, painterly, or excessively thin strokes.

### Color and shading
- Clean, natural greens with restrained saturation.
- Use a readable base / shadow / highlight hierarchy.
- Keep shadows compact and purposeful.
- Avoid photorealistic texture, noisy brushwork, glossy 3D highlights, and excessive gradients.

### Space and lighting
- Assets must agree with the oblique reference projection.
- Default light direction: upper-left, pending calibration against the reference.
- Ground-contact cues should be clear.
- Do not bake a large environment shadow into the main sprite when a separate shadow layer is practical.

## 3. Tree Family Rules

- Pine trees: layered, overlapping, rounded triangular canopy masses; tiers must not look like identical stacked cones.
- Broadleaf trees: irregular clustered canopy with a readable overall crown silhouette.
- Autumn trees: preserve the same family silhouette where possible; change foliage palette, not the entire rendering language.
- Trunks: warm brown, simple branching, visible ground contact.
- Variants may change crown width, height, tier count, branch shape, and palette within controlled limits.

## 4. What to Avoid

- Photorealism or semi-realistic 3D renders.
- Low-poly faceted geometry.
- Pure top-down or straight-on front-view assets.
- Mixed outline weights or conflicting light directions.
- Excessive tiny leaves, noise, texture, or micro-detail.
- Multiple unrelated objects in a single production asset.
- Backgrounds, ground planes, labels, watermarks, or cast shadows that cannot be independently controlled.

## 5. Review Rule

An asset is not approved merely because it is technically valid. It must be reviewed beside the Style Reference 01 and beside at least three already-approved assets from the same family.
