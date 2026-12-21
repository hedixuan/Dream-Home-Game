# Sprite Component & Shader Mask Specification

**Specification ID:** `rgb-region-mask-v1`

## 1. Goals

A sprite should be reusable across seasons and global environment palettes without recoloring outlines, trunks, or unrelated details unintentionally.

Use a color texture plus an explicit region mask. Do not infer semantic regions from sampled albedo colors at runtime.

## 2. Texture Pair

Each shader-compatible asset provides:

- `albedo.png`: RGBA visible artwork.
- `mask.png`: RGBA region mask, same dimensions and UV layout as albedo.

Both textures must use identical canvas dimensions, crop, pivot alignment, and transparent padding.

## 3. RGB Channel Semantics

| Channel | Meaning | Typical use |
|---|---|---|
| R | Foliage | Seasonal foliage palette |
| G | Wood / trunk | Optional wood tint |
| B | Accent / flowers / fruit | Optional accent palette |
| A | Region coverage | Coverage for the mask texture |

For each pixel, channel values represent region membership:
- 0: not affected by this region.
- 1: fully belongs to this region.
- intermediate values: antialiased or intentionally blended boundary.

A pixel may belong to only one semantic region in v1 unless an asset explicitly documents a blended region. Keep outline pixels unmasked by default.

## 4. Shader Behavior

The shader should preserve the source luminance and shading while changing hue/color family.

Conceptual operation:

```glsl
vec3 source = texture(albedo, uv).rgb;
vec4 mask = texture(regionMask, uv);

vec3 foliage = applyPalettePreservingValue(
    source,
    springSummerAutumnWinterPalette,
    mask.r
);

vec3 wood = mix(source, woodTint(source), mask.g);
vec3 accent = mix(foliage, accentTint(source), mask.b);

vec3 result = combineRegions(foliage, wood, accent);
```

This is pseudocode, not a drop-in engine shader. The implementation must account for the target engine's color space, premultiplication, filtering, and alpha conventions.

## 5. Component Separation

Separate sprites when the part needs independent:
- animation or deformation;
- depth sorting / character occlusion;
- seasonal replacement;
- interaction or visibility control;
- independent shadowing.

For a tree, possible components are:
- trunk and branches;
- rear canopy (optional);
- front canopy (optional);
- ground shadow (optional).

Do not split every leaf cluster into a separate Sprite without a runtime need. Excessive splitting increases draw calls and authoring complexity.

For shader-only recoloring, a single albedo plus region mask is normally preferable to multiple Sprite components.

## 6. Alpha and Edge Rules

- Albedo alpha defines visible coverage.
- Mask alpha defines mask validity/coverage.
- Outside the visible sprite, all mask channels must be zero.
- Do not paint opaque black into transparent RGB pixels unless the engine's import pipeline explicitly requires it.
- Use matching filtering and mipmap settings for albedo and mask to avoid color bleeding.
- Keep outline pixels outside foliage masks unless outline recoloring is explicitly intended.

## 7. Seasonal Palette Contract

Season is a material parameter, not a separate asset identity by default.

The material may expose:
- `seasonIndex` or normalized `seasonBlend`;
- foliage base, shadow, and highlight tints;
- optional wood tint;
- optional accent tint;
- optional snow amount.

Snow should use a dedicated mask or overlay when silhouette-aware accumulation is required. A global white tint is not an acceptable snow implementation.

## 8. Validation

A mask is valid only when:
- dimensions equal the albedo dimensions;
- channel meanings match this specification;
- outline and transparent background are not accidentally included in foliage;
- all intended foliage pixels are covered;
- recoloring preserves readable light/shadow structure;
- all four seasonal palettes remain visually coherent.
