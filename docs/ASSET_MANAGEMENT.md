# Asset Management & Usage Guide

## 1. Purpose

This repository is the source of truth for Dream Home Game art assets, their editable sources, processing outputs, metadata, and production rules.

The goal is reproducible asset production and controlled visual consistency—not simply collecting image files.

## 2. Repository Layout

```text
Dream-Home-Game/
├── README.md
├── docs/
│   ├── ART_STYLE_GUIDE.md
│   ├── ASSET_MANAGEMENT.md
│   └── SHADER_MASK_SPEC.md
├── references/
│   └── style-reference-01/       # reference images and notes; preserve originals
├── assets/
│   ├── inbox/                    # unreviewed AI/user inputs
│   ├── working/                  # editable and intermediate work
│   ├── review/                   # candidates awaiting visual review
│   ├── approved/                 # game-ready assets only
│   └── deprecated/               # retired assets; never silently delete
├── tools/                        # future processing and validation scripts
└── manifests/                    # future global indexes and schemas
```

Within each asset family, use one directory per stable asset ID:

```text
tree_pine_001/
├── source/
│   └── artwork.svg               # editable source; may instead be PSD/KRA/etc.
├── export/
│   ├── albedo.png
│   ├── mask.png
│   └── shadow.png                # optional, separate ground shadow
├── manifest.json
└── preview.png
```

Do not commit temporary renders, duplicate exports, cache files, or unreviewed experiments into `approved/`.

## 3. Asset Lifecycle

`inbox → working → review → approved → deprecated`

- **inbox**: raw AI generation, user-supplied source, or external input. No assumption of usability or licensing.
- **working**: background removal, cleanup, component separation, recoloring, and metadata work.
- **review**: technically processed candidates awaiting visual and in-engine review.
- **approved**: accepted production assets. Only this state may be consumed by a release build.
- **deprecated**: retired assets retained for history and rollback.

Promotion between states must be explicit. Do not overwrite an approved asset in place; publish a new version or a new asset ID and update references deliberately.

## 4. Naming

Use lowercase ASCII, snake_case, stable IDs, and explicit variant numbers.

Examples:
- `tree_pine_001`
- `tree_broadleaf_002`
- `bush_round_001`
- `rock_mossy_003`

File names:
- `albedo.png`: color sprite
- `mask.png`: shader region masks
- `shadow.png`: independently controlled ground shadow
- `manifest.json`: asset metadata
- `preview.png`: review image

Never encode temporary status, dates, or personal names into the stable asset ID.

## 5. Manifest

Every approved asset must have a manifest. Minimum example:

```json
{
  "assetId": "tree_pine_001",
  "version": "1.0.0",
  "status": "approved",
  "category": "vegetation",
  "type": "pine_tree",
  "styleReference": "style-reference-01",
  "projection": "oblique",
  "source": {
    "kind": "ai_generated",
    "tool": "record actual tool/model",
    "promptFile": "prompt.md",
    "license": "record applicable terms"
  },
  "files": {
    "albedo": "export/albedo.png",
    "mask": "export/mask.png",
    "shadow": "export/shadow.png"
  },
  "canvas": { "width": 512, "height": 512 },
  "anchor": { "x": 0.5, "y": 0.94 },
  "footprint": { "width": 1.0, "depth": 1.0 },
  "sorting": { "mode": "ground_anchor" },
  "shader": {
    "seasonalTint": true,
    "maskSpec": "rgb-region-mask-v1"
  },
  "review": {
    "visual": "pending",
    "technical": "pending"
  }
}
```

The example values are illustrative. Anchor and footprint must be measured from the actual asset and scene scale; never copy example numbers blindly.

## 6. Import and Runtime Use

1. Import only from `assets/approved/`.
2. Use `albedo.png` as the visible sprite texture.
3. Bind `mask.png` to the matching material/shader.
4. Use the manifest anchor for Sprite positioning.
5. Sort by the world-space ground anchor, not by image center.
6. Use `shadow.png` as a separate layer when present.
7. Keep asset scale and world footprint separate: image pixel dimensions are not world dimensions.

If the engine's texture importer changes color space, filtering, or alpha handling, verify the result in-engine before approving the asset.

## 7. Quality Gates

### Visual
- Matches Style Reference 01.
- Oblique projection is consistent.
- Silhouette is clear at target display size.
- Outline weight and lighting direction are consistent.
- No unwanted background or unrelated objects.
- Seasonal recoloring does not destroy shading or linework.

### Technical
- PNG is valid RGBA.
- Alpha edges are clean; no white/black matte fringe.
- Mask dimensions match albedo dimensions.
- Mask channels follow the documented specification.
- Anchor and footprint are present and plausible.
- Manifest paths resolve.
- Sprite renders and sorts correctly in the benchmark scene.

Automated checks cannot approve artistic quality. Human visual approval is mandatory.

## 8. Provenance and Licensing

For every externally sourced or AI-generated asset, record:
- source/tool/model and generation date;
- prompt or source reference;
- applicable service/model license and commercial-use conditions;
- any third-party image or style reference used.

Do not assume that an image is commercially usable merely because it was generated by AI. Assets with unknown provenance remain outside `approved/`.

## 9. Change Management

- Keep source artwork; do not retain only flattened exports.
- Record meaningful changes in the manifest version and repository history.
- Avoid renaming stable IDs after they are referenced by scenes.
- Deprecate rather than silently delete assets already used by scenes.
- Review asset-family changes as a set to prevent visual drift.
