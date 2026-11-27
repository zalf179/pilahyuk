# Graph Report - pilahyuk  (2026-10-23)

## Corpus Check
- Corpus is ~20,490 words - fits in a single context window. You may not need a graph.

## Summary
- 367 nodes · 723 edges · 20 communities (17 shown, 3 thin omitted)
- Extraction: 91% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.82)
- Token cost: 2,850 input · 1,630 output

## Community Hubs (Navigation)
- UI Component Primitives
- Waste Item Illustrations
- NPM Dependencies
- Home Layout & Bins
- App Shell & Data Layer
- Entry Point & Build Tooling
- TypeScript App Config
- TypeScript Node Config
- Dark Logo Asset
- PilahYuk Brand Identity
- Social Icon Sprite
- Public Logo Variant
- Favicon Mark Design
- Lint Rules Config
- Hero Platform Asset
- Vite Logo Asset
- Dry Leaf Icon
- Plastic Bottle Icon
- TypeScript Root Config
- React Logo Asset

## God Nodes (most connected - your core abstractions)
1. `cn()` - 29 edges
2. `react` - 26 edges
3. `AdminData()` - 22 edges
4. `illustrationForName()` - 18 edges
5. `compilerOptions` - 18 edges
6. `compilerOptions` - 15 edges
7. `SearchResults()` - 12 edges
8. `react-router-dom` - 11 edges
9. `Button()` - 11 edges
10. `Detail()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Isometric Two-Layer Platform Illustration (hero.png)` --conceptually_related_to--> `Hero()`  [INFERRED]
  src/assets/hero.png → src/components/layout/Hero.tsx
- `illustrationForName()` --references--> `Neon Lamp Illustration (neon.png)`  [INFERRED]
  src/components/illustrations/getIllustration.tsx → src/assets/neon.png
- `Can()` --references--> `Aluminium Beverage Can Illustration (can.png)`  [EXTRACTED]
  src/components/illustrations/FrequentlyItems.tsx → src/assets/can.png
- `Banana()` --references--> `Banana Bunch Illustration (banana-flaticon.png)`  [EXTRACTED]
  src/components/illustrations/HeroItems.tsx → src/assets/banana-flaticon.png
- `Cardboard()` --references--> `Cardboard Box Illustration (box.png)`  [EXTRACTED]
  src/components/illustrations/HeroItems.tsx → src/assets/box.png

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Vite React Build & Lint Toolchain** — readme_vite_react_plugin, readme_vite_react_swc_plugin, readme_oxlint, readme_oxlint_configuration, readme_react_compiler [INFERRED 0.85]
- **PilahYuk HTML Bootstrap Shell** — index_pilahyuk_app, index_root_mount, index_main_entry, index_mascot_icon, index_bricolage_grotesque_font, index_dm_sans_font [EXTRACTED 1.00]
- **Masked Blurred-Ellipse Glow Composition** — public_favicon_bolt_glyph, public_favicon_alpha_mask, public_favicon_blur_filter_stack, public_favicon_pale_lilac_glow, public_favicon_light_blue_accent [INFERRED 0.85]
- **Brand Logo Icons (dark fill #08060d)** — public_icons_bluesky_icon, public_icons_discord_icon, public_icons_github_icon, public_icons_x_icon [EXTRACTED 1.00]
- **Accent Stroke Icons (#aa3bff, 1.35 width, round caps)** — public_icons_documentation_icon, public_icons_social_icon, public_icons_accent_stroke_iconography [EXTRACTED 1.00]
- **PilahYuk Brand Lockup** — public_pilahyuk_mascot_dark, public_pilahyuk_mascot_dark_bag_mascot, public_pilahyuk_mascot_dark_wordmark, public_pilahyuk_mascot_dark_yuk_badge [EXTRACTED 1.00]
- **Waste Sorting Identity System** — public_pilahyuk_mascot_dark_bag_mascot, public_pilahyuk_mascot_dark_waste_sorting_stripes, public_pilahyuk_mascot_dark_wordmark, public_pilahyuk_mascot_dark_waste_sorting_theme [INFERRED 0.85]
- **PilahYuk Brand Lockup** — public_pilahyuk_mascot_mascot_character, public_pilahyuk_mascot_pilahyuk_wordmark, public_pilahyuk_mascot_call_to_action_badge, public_pilahyuk_mascot_leaf_sprig [EXTRACTED 1.00]
- **Waste Sorting Iconography** — public_pilahyuk_mascot_sorting_bin_body, public_pilahyuk_mascot_waste_category_band, public_pilahyuk_mascot_mascot_character, public_pilahyuk_mascot_waste_sorting_theme [INFERRED 0.85]
- **Cardboard Waste Illustration Rendering Flow** — src_assets_box_cardboard_box_illustration, src_assets_box_used_cardboard_waste, src_assets_box_flat_vector_waste_icon_style [INFERRED 0.75]
- **Styrofoam Waste Illustration Rendering Flow** — src_assets_food_container, src_assets_food_container_styrofoam_food_container, src_assets_food_container_flat_waste_item_illustration_style [INFERRED 0.75]
- **Exploded Isometric Platform Composition** — src_assets_hero_two_layer_platform, src_assets_hero_violet_side_face, src_assets_hero_dashed_projection_lines, src_assets_hero_rounded_square_plates [INFERRED 0.85]
- **Neon Lamp Illustration Anatomy** — src_assets_neon, src_assets_neon_purple_tube, src_assets_neon_metal_end_caps, src_assets_neon_glow_specks [EXTRACTED 1.00]
- **PilahYuk Dark Horizontal Brand Lockup** — src_assets_pilahyuk_logo_mascot_dark_mascot_character, src_assets_pilahyuk_logo_mascot_dark_wordmark, src_assets_pilahyuk_logo_mascot_dark_yuk_badge [EXTRACTED 1.00]
- **Dark-Mode Cream-Keyline Identity System** — src_assets_pilahyuk_logo_mascot_dark_contrast_outline_system, src_assets_pilahyuk_logo_mascot_dark_mascot_character, src_assets_pilahyuk_logo_mascot_dark_wordmark, src_assets_pilahyuk_logo_mascot_dark_yuk_badge [INFERRED 0.85]
- **PilahYuk Horizontal Brand Lockup** — src_assets_pilahyuk_logo_mascot_mascot_character, src_assets_pilahyuk_logo_mascot_wordmark, src_assets_pilahyuk_logo_mascot_yuk_badge [EXTRACTED 1.00]
- **Used Diaper Illustration Rendering Flow** — src_assets_used_time, src_assets_used_time_used_diaper, src_assets_used_time_flat_waste_item_illustration_style [INFERRED 0.75]
- **Vite Logo Composition** — src_assets_vite_vite, src_assets_vite_lightning_bolt, src_assets_vite_parenthesis_frame [EXTRACTED 1.00]

## Communities (20 total, 3 thin omitted)

### Community 0 - "UI Component Primitives"
Cohesion: 0.09
Nodes (46): lucide-react, react, Badge(), Button(), ButtonProps, Size, sizeStyles, Variant (+38 more)

### Community 1 - "Waste Item Illustrations"
Cohesion: 0.08
Nodes (35): Banana Bunch Illustration (banana-flaticon.png), Organic Waste Category Motif (Banana Peel), Cardboard Box Illustration (box.png), Used Cardboard (Kardus Bekas) Waste Category, Aluminium Beverage Can Illustration (can.png), Aluminium Beverage Can, Styrofoam Food Container Illustration (food-container.png), Styrofoam (EPS) Food Container as Residual Waste (+27 more)

### Community 2 - "NPM Dependencies"
Cohesion: 0.05
Nodes (40): dependencies, clsx, gsap, @gsap/react, lenis, lucide-react, react, react-dom (+32 more)

### Community 3 - "Home Layout & Bins"
Cohesion: 0.10
Nodes (29): gsap, @gsap/react, AnorganikBin(), B3Bin(), Bin(), IllustrationProps, OrganicBin(), ResiduBin() (+21 more)

### Community 4 - "App Shell & Data Layer"
Cohesion: 0.13
Nodes (22): react-router-dom, App(), AppShell(), Footer(), FrequentlySearched(), ItemCard(), ItemCardProps, KategoriBadge() (+14 more)

### Community 5 - "Entry Point & Build Tooling"
Cohesion: 0.12
Nodes (18): Bricolage Grotesque Font, DM Sans Font, /src/main.tsx Entry Script, pilahyuk-mascot.svg Favicon, PilahYuk Meta Description, PilahYuk Household Waste Sorting Guide, #root Mount Element, react/only-export-components (+10 more)

### Community 6 - "TypeScript App Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 7 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 8 - "Dark Logo Asset"
Cohesion: 0.20
Nodes (14): PilahYuk Logo Mascot SVG Asset, Embedded C2PA Provenance Manifest, PilahYuk Dark-Background Logo Variant, Embedded C2PA Provenance Manifest (Dark Variant), Cream-Outlined Can Mascot Character, Cream-Keylined Sprout and Ribbon Motif, Four-Color Waste Sorting Bands on Mascot, Two-Tone PilahYuk Wordmark (+6 more)

### Community 9 - "PilahYuk Brand Identity"
Cohesion: 0.27
Nodes (9): PilahYuk Mascot SVG Asset, Embedded C2PA Provenance Manifest, Yuk Call-to-Action Badge, Leaf Sprig Accent, PilahYuk Mascot Character, PilahYuk Wordmark, Bucket-Shaped Sorting Bin Body, Waste Category Color Band (+1 more)

### Community 10 - "Social Icon Sprite"
Cohesion: 0.36
Nodes (10): Accent Stroke Iconography, Bluesky Icon Clip Path, Bluesky Icon, Brand Logo Iconography, Discord Icon, Documentation Icon, GitHub Icon, Public SVG Icon Sprite Sheet (+2 more)

### Community 11 - "Public Logo Variant"
Cohesion: 0.31
Nodes (10): PilahYuk Mascot Logo (Dark), Bag Mascot Character, PilahYuk Brand Palette, C2PA Provenance Manifest, Leaf Accent, Green Strap Element, Waste Sorting Stripe Band, Waste Sorting Theme (+2 more)

### Community 12 - "Favicon Mark Design"
Cohesion: 0.39
Nodes (7): Alpha Mask Silhouette (mask id=a), Gaussian Blur Glow Filter Stack (filters b-p), Folded Bolt Glyph, Brand Purple #863BFF, Light Blue Accent #47BFFF, Pilahyuk Favicon Mark, Pale Lilac Glow #EDE6FF

### Community 13 - "Lint Rules Config"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 14 - "Hero Platform Asset"
Cohesion: 0.33
Nodes (5): Isometric Two-Layer Platform Illustration (hero.png), Corner Projection Lines, Rounded-Square Plate Geometry, Two-Layer Isometric Display Platform, Deep Violet Textured Side Face

### Community 15 - "Vite Logo Asset"
Cohesion: 0.50
Nodes (4): Vite Logo SVG Asset, Vite Lightning Bolt Mark, Parenthesis Frame, Vite

### Community 16 - "Dry Leaf Icon"
Cohesion: 0.50
Nodes (3): Dry Leaf Illustration, Fallen Dry Leaf Motif, Organic Waste

## Ambiguous Edges - Review These
- `Used Diaper Illustration (used-time.png)` → `Green Circular Loop Motif on the Diaper Icon`  [AMBIGUOUS]
  src/assets/used-time.png · relation: references
- `Popok Bekas (Used Diaper) as Residual Waste` → `Green Circular Loop Motif on the Diaper Icon`  [AMBIGUOUS]
  src/assets/used-time.png · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `lenis`, `tailwindcss`, `@types/node`, `@types/react`, `@types/react-dom` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 148 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `UI Component Primitives` to `Waste Item Illustrations`, `NPM Dependencies`, `Home Layout & Bins`, `App Shell & Data Layer`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `lenis`, `tailwindcss`, `@types/node` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `UI Component Primitives` be split into smaller, more focused modules?**
  _Cohesion score 0.08907103825136611 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `App Shell & Data Layer` to `UI Component Primitives`, `NPM Dependencies`, `Home Layout & Bins`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Waste Item Illustrations` be split into smaller, more focused modules?**
  _Cohesion score 0.0797872340425532 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Used Diaper Illustration (used-time.png)` and `Green Circular Loop Motif on the Diaper Icon`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Popok Bekas (Used Diaper) as Residual Waste` and `Green Circular Loop Motif on the Diaper Icon`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._