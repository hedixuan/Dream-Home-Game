# Initial Tree Component Prototypes

These three assets are **working-stage vector prototypes**, not approved production art:

- `tree_pine_001`: layered conifer
- `tree_broadleaf_001`: rounded broadleaf canopy
- `tree_autumn_001`: orange autumn canopy

Each asset contains:
- `source/foliage.svg`: foliage component with outline and internal color masses
- `source/trunk.svg`: independently placeable trunk/branch component
- `source/mask.svg`: RGB region mask source (R=foliage, G=wood)

## Export note

The SVG files are editable source artwork. Export them to PNG at identical dimensions and with identical alignment before engine use. The mask SVG uses red and green as semantic region identifiers; export it as RGBA without color conversion or palette reduction.

The foliage and trunk are separate components for independent sorting/occlusion if needed. If the engine can render the tree as one Sprite, combine the components in the asset build step and keep the region mask for shader recoloring.

These prototypes were authored as vector fallback assets because image-generation tooling was unavailable in the execution environment. They are not a substitute for the final AI-generated visual pass against Style Reference 01. Keep them in `working/` until visual review.
