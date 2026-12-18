# Graph Report - pilahyuk  (2026-12-09)

## Corpus Check
- Corpus is ~25,949 words - fits in a single context window. You may not need a graph.

## Summary
- 401 nodes · 779 edges · 22 communities (19 shown, 3 thin omitted)
- Extraction: 91% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- UI Primitive Components
- Waste Bin Illustrations
- Waste Item Illustrations
- Frontend Dependencies
- Search Results & Data
- App Shell & Layout
- TypeScript App Config
- GSAP Animation Scenes
- TypeScript Node Config
- Brand Mascot Asset
- Project Docs & Deploy
- Mascot & Brand Palette
- Public Icon Sprite
- Dark Mascot Logo
- HTML Shell & Fonts
- Favicon Mark
- Lint Configuration
- Vite Logo Asset
- Dry Leaf Asset
- Plastic Bottle Asset
- TS Project References
- React Logo Asset

## God Nodes (most connected - your core abstractions)
1. `cn()` - 29 edges
2. `react` - 27 edges
3. `illustrationForName()` - 25 edges
4. `compilerOptions` - 18 edges
5. `Button()` - 16 edges
6. `compilerOptions` - 15 edges
7. `react-router-dom` - 12 edges
8. `SearchResults()` - 12 edges
9. `Bin()` - 11 edges
10. `Detail()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `illustrationForName()` --references--> `Neon Lamp Illustration (neon.png)`  [INFERRED]
  src/components/illustrations/getIllustration.tsx → src/assets/neon.png
- `Isometric Two-Layer Platform Illustration (hero.png)` --conceptually_related_to--> `Hero()`  [INFERRED]
  src/assets/hero.png → src/components/layout/Hero.tsx
- `Can()` --references--> `Aluminium Beverage Can Illustration (can.png)`  [EXTRACTED]
  src/components/illustrations/FrequentlyItems.tsx → src/assets/can.png
- `Banana()` --references--> `Banana Bunch Illustration (banana-flaticon.png)`  [EXTRACTED]
  src/components/illustrations/HeroItems.tsx → src/assets/banana-flaticon.png
- `Cardboard()` --references--> `Cardboard Box Illustration (box.png)`  [EXTRACTED]
  src/components/illustrations/HeroItems.tsx → src/assets/box.png

## Import Cycles
- None detected.

## Hyperedges (group relationships)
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
- **PilahYuk Core Learning Features** — readme_pilahyuk, readme_pencarian_sampah, readme_panduan_pemilahan, readme_kuis_interaktif, readme_animasi_pemilahan [EXTRACTED 1.00]

## Communities (22 total, 3 thin omitted)

### Community 0 - "UI Primitive Components"
Cohesion: 0.08
Nodes (40): clsx, react, Badge(), BadgeProps, Variant, variantKategori, ButtonProps, Size (+32 more)

### Community 1 - "Waste Bin Illustrations"
Cohesion: 0.08
Nodes (43): lucide-react, AnorganikBin(), B3Bin(), Bin(), IllustrationProps, OrganicBin(), ResiduBin(), BIN_COMPONENTS (+35 more)

### Community 2 - "Waste Item Illustrations"
Cohesion: 0.08
Nodes (37): Banana Bunch Illustration (banana-flaticon.png), Organic Waste Category Motif (Banana Peel), Cardboard Box Illustration (box.png), Used Cardboard (Kardus Bekas) Waste Category, Aluminium Beverage Can Illustration (can.png), Aluminium Beverage Can, Styrofoam Food Container Illustration (food-container.png), Styrofoam (EPS) Food Container as Residual Waste (+29 more)

### Community 3 - "Frontend Dependencies"
Cohesion: 0.05
Nodes (38): dependencies, clsx, gsap, @gsap/react, lenis, lucide-react, react, react-dom (+30 more)

### Community 4 - "Search Results & Data"
Cohesion: 0.11
Nodes (17): FrequentlySearched(), ItemCard(), ItemCardProps, KategoriBadge(), sampahList, CAPTION_KATEGORI, KATEGORI, OPSI_DAUR_ULANG (+9 more)

### Community 5 - "App Shell & Layout"
Cohesion: 0.14
Nodes (15): react-dom, react-router-dom, App(), AppShell(), Footer(), LINKS, Navbar(), Layout() (+7 more)

### Community 6 - "TypeScript App Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 7 - "GSAP Animation Scenes"
Cohesion: 0.14
Nodes (12): gsap, @gsap/react, Isometric Two-Layer Platform Illustration (hero.png), Corner Projection Lines, Rounded-Square Plate Geometry, Two-Layer Isometric Display Platform, Deep Violet Textured Side Face, Hero() (+4 more)

### Community 8 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 9 - "Brand Mascot Asset"
Cohesion: 0.20
Nodes (14): PilahYuk Logo Mascot SVG Asset, Embedded C2PA Provenance Manifest, PilahYuk Dark-Background Logo Variant, Embedded C2PA Provenance Manifest (Dark Variant), Cream-Outlined Can Mascot Character, Cream-Keylined Sprout and Ribbon Motif, Four-Color Waste Sorting Bands on Mascot, Two-Tone PilahYuk Wordmark (+6 more)

### Community 10 - "Project Docs & Deploy"
Cohesion: 0.27
Nodes (11): Frontend Nginx Service (pilahyuk-frontend), MySQL DB Service (mysql-db), PilahYuk Flowchart Spec (.drawio), PilahYuk HTML Entry Point, Animasi Pemilahan 4 Kategori, Kuis Interaktif, Mock Data Source (mockData.ts via api.ts), Panduan Pemilahan (+3 more)

### Community 11 - "Mascot & Brand Palette"
Cohesion: 0.27
Nodes (9): PilahYuk Mascot SVG Asset, Embedded C2PA Provenance Manifest, Yuk Call-to-Action Badge, Leaf Sprig Accent, PilahYuk Mascot Character, PilahYuk Wordmark, Bucket-Shaped Sorting Bin Body, Waste Category Color Band (+1 more)

### Community 12 - "Public Icon Sprite"
Cohesion: 0.36
Nodes (10): Accent Stroke Iconography, Bluesky Icon Clip Path, Bluesky Icon, Brand Logo Iconography, Discord Icon, Documentation Icon, GitHub Icon, Public SVG Icon Sprite Sheet (+2 more)

### Community 13 - "Dark Mascot Logo"
Cohesion: 0.31
Nodes (10): PilahYuk Mascot Logo (Dark), Bag Mascot Character, PilahYuk Brand Palette, C2PA Provenance Manifest, Leaf Accent, Green Strap Element, Waste Sorting Stripe Band, Waste Sorting Theme (+2 more)

### Community 14 - "HTML Shell & Fonts"
Cohesion: 0.32
Nodes (7): Bricolage Grotesque Font, DM Sans Font, /src/main.tsx Entry Script, pilahyuk-mascot.svg Favicon, PilahYuk Meta Description, PilahYuk Household Waste Sorting Guide, #root Mount Element

### Community 15 - "Favicon Mark"
Cohesion: 0.39
Nodes (7): Alpha Mask Silhouette (mask id=a), Gaussian Blur Glow Filter Stack (filters b-p), Folded Bolt Glyph, Brand Purple #863BFF, Light Blue Accent #47BFFF, Pilahyuk Favicon Mark, Pale Lilac Glow #EDE6FF

### Community 16 - "Lint Configuration"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 17 - "Vite Logo Asset"
Cohesion: 0.50
Nodes (4): Vite Logo SVG Asset, Vite Lightning Bolt Mark, Parenthesis Frame, Vite

### Community 18 - "Dry Leaf Asset"
Cohesion: 0.50
Nodes (3): Dry Leaf Illustration, Fallen Dry Leaf Motif, Organic Waste

## Ambiguous Edges - Review These
- `Used Diaper Illustration (used-time.png)` → `Green Circular Loop Motif on the Diaper Icon`  [AMBIGUOUS]
  src/assets/used-time.png · relation: references
- `Popok Bekas (Used Diaper) as Residual Waste` → `Green Circular Loop Motif on the Diaper Icon`  [AMBIGUOUS]
  src/assets/used-time.png · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `lenis`, `tailwindcss`, `@types/node`, `@types/react`, `@types/react-dom` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 168 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `UI Primitive Components` to `Waste Bin Illustrations`, `Waste Item Illustrations`, `Frontend Dependencies`, `Search Results & Data`, `App Shell & Layout`, `GSAP Animation Scenes`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **What connects `lenis`, `tailwindcss`, `@types/node` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `UI Primitive Components` be split into smaller, more focused modules?**
  _Cohesion score 0.08106219426974144 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `App Shell & Layout` to `UI Primitive Components`, `Waste Bin Illustrations`, `Frontend Dependencies`, `Search Results & Data`, `GSAP Animation Scenes`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Waste Bin Illustrations` be split into smaller, more focused modules?**
  _Cohesion score 0.07616892911010557 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Used Diaper Illustration (used-time.png)` and `Green Circular Loop Motif on the Diaper Icon`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Popok Bekas (Used Diaper) as Residual Waste` and `Green Circular Loop Motif on the Diaper Icon`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._