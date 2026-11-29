# eCollect-Go — UI/UX Design Brief (Phase 5)
Inspired by Shichida UK (https://shichida.co.uk/)

## 1. Executive Summary & Brand Translation
This design brief translates the warm, premium, high-trust visual language of Shichida UK into **eCollect-Go's** digital e-waste reverse logistics and circular recycling platform. 

While Shichida focuses on early childhood education, its visual design principles—approachable warmth, high clarity, tactile pill buttons with 3D depth, large rounded cards (`rounded-[28px]`), structured alternating section rhythm, and vibrant amber-on-navy trust signals—match eCollect-Go's civic mission: making e-waste disposal feel inviting, trustworthy, and rewarding rather than industrial or bureaucratic.

---

## 2. Color Palette & Token Architecture

| Role | Color Name | Hex | Description & Usage |
|---|---|---|---|
| **Primary Brand** | Royal Cobalt Blue | `#084098` | Primary headlines (`h1`, `h2`), active nav links, impact section background, mobile drawer |
| **Deep Ink** | Midnight Navy | `#0D2B52` | Root body text, footer background, button labels on amber, high-contrast text |
| **Primary Accent** | Golden Amber | `#FBA81C` | Primary CTA buttons, star ratings, active underlines, status accents, highlight banners |
| **Accent Depth / 3D** | Deep Amber Shadow | `#D98900` | Signature 3D button bottom lip (`shadow-[0_6px_0_#D98900]`), uppercase eyebrow text |
| **Page Canvas** | Warm Cream | `#FFF9EF` | Global root background, alternating section backgrounds, testimonial backdrop |
| **Surface White** | Pure White | `#FFFFFF` | Cards, navigation bar, modal dialogs, form containers |
| **Body Slate** | Charcoal Slate | `#475467` | Descriptive paragraphs, subtitles, list descriptions |
| **Label / Subtext** | Neutral Slate | `#344054` | Form labels, table headers, breadcrumbs, navigation links |
| **Muted Text** | Ash Gray | `#667085` | Timestamps, metadata, disabled captions, footnotes |
| **Surface Border** | Sand Cream Border | `#E7E0D4` | Default 1px card borders, section dividers, modal headers |
| **Input Border** | Crisp Border | `#C9D1DC` | Form inputs, outline buttons, select dropdowns |
| **Category Tint 1** | Sky Blue | `#EDF6FF` / `#D9EAF8` | IT / Computers / Verified status |
| **Category Tint 2** | Warm Honey | `#FFF6E6` / `#F6DFC0` | Batteries / Critical hazard |
| **Category Tint 3** | Soft Sage | `#F1F5EA` / `#DDE7CF` | Completed / Household eco stream |
| **Category Tint 4** | Soft Lavender | `#F5F0FF` / `#E0D5F5` | Logistics dispatch / Specialized streams |

---

## 3. Typography Hierarchy

- **Primary Font**: `"Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
  - Loaded via Google Fonts (`300`, `400`, `500`, `600`, `700`, `800`).
- **Playful / Handwritten Accent**: `"Handlee", "Caveat", cursive`
  - Used sparingly for conversational micro-copy, highlights, and annotations (e.g. *"Zero landfill guarantee"*, *"Where shall we go?"*).

### Scale & Tracking Specifications:
- **Hero Title (`h1`)**: `text-[40px] md:text-[62px] lg:text-[66px] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#084098]`
- **Section Title (`h2`)**: `text-[28px] md:text-[42px] font-extrabold leading-tight tracking-[-0.03em] text-[#084098]`
- **Card Title (`h3`)**: `text-[20px] md:text-[24px] font-extrabold leading-tight text-[#0D2B52]`
- **Eyebrow / Category Tag**: `text-[12px] md:text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#D98900]`
- **Lead / Hero Body**: `text-[18px] md:text-[20px] leading-[1.6] text-[#475467]`
- **Standard Body**: `text-[15px] md:text-[16px] leading-[1.65] text-[#475467]`
- **Captions & Meta**: `text-[12px] md:text-[13px] leading-relaxed text-[#667085]`

---

## 4. Homepage Section Order & Visual Rhythm

1. **Top Announcement / Status Banner (Optional)**: Warm amber or white pill with live diversion stats.
2. **Sticky Header (`h-[72px] md:h-[90px]`)**: White surface with subtle `#E7E0D4` bottom border. Left-aligned eCollect-Go logo + tagline. Centered navigation links with animated amber active pill underline. Right-aligned Golden Pill CTA (`"Schedule a Pickup →"`).
3. **Hero Section (`bg-[#FFF9EF]`)**:
   - Asymmetric 2-column layout (`1.05fr : 0.95fr`).
   - Left: Eyebrow pill with golden dot, bold `h1` headline (*"Give Old Electronics a Second Life. Right From Your Doorstep."*), descriptive lead copy, tactile golden pill CTA (*"Schedule a Pickup →"*) + secondary white outline CTA (*"Watch How It Works"*), and an avatar social-proof badge (*"Over 14,000+ kg e-waste diverted"* with 5 amber stars).
   - Right: Curated editorial imagery frame (`rounded-[36px] md:rounded-[42px]`) with two floating badges:
     - Top-left white floating pill (`"Verified Closed-Loop Chain of Custody"`).
     - Bottom-right royal blue stat card (`"100% Statutory Compliance"`, `rounded-[24px]`).
4. **Partner Accreditation & Municipal Trust Bar (`bg-white`)**: Grayscale logo strip of regulatory bodies (e.g. CPCB, SPCB, ISO 14001, E-Waste Management Rules 2022).
5. **E-Waste Stream Taxonomy Cards (`bg-white`)**:
   - Section header with eyebrow, `h2`, and subtext.
   - 4-column responsive grid of pastel-tinted cards (`rounded-[28px]`, `border-[#E7E0D4]`, top device illustration/image, hazard rating badge, recoverable precious metals list, and *"Schedule this stream →"* link).
6. **The Closed-Loop Chain of Custody (`bg-[#084098] text-white`)**:
   - Dark contrast section featuring an asymmetric 2-column layout.
   - Left: Facility or collection fleet imagery (`rounded-[34px]`).
   - Right: Amber eyebrow, white `h2`, `#D7E4F7` narrative, and a 2x2 grid of key pillars (*Verified Weighment*, *Hazard Neutralization*, *Refurbishment First*, *Certificate of Recycling*) with `#FBA81C` icons.
7. **Citizen & Enterprise Stories (`bg-[#FFF9EF]`)**:
   - Centered header + 2-column grid of white cards (`rounded-[28px]`, `border-[#E7E0D4]`, `p-8`).
   - 5 amber stars, large quotes, verified badge, author profile avatar, and recovered metal details.
8. **Statutory Pre-Footer CTA Card (`bg-[#FFF9EF]` outer wrapper)**:
   - Floating hero card in `bg-[#FBA81C] rounded-[32px] md:rounded-[36px] p-10 md:p-14`.
   - Dark navy headline (*"Ready to Clear Your Tech Clutter Responsibly?"*), amber subtext, and a deep royal blue pill button (*"Book Free Doorstep Pickup →"*).
9. **Footer (`bg-[#0D2B52] text-white`)**:
   - 4-column desktop grid: Brand logo + mission tagline; Citizen Portal links; Enterprise & Governance links; Regulatory Compliance & Contact info with circular outline social icons.
   - Bottom legal bar with copyright, privacy policy, and e-waste regulatory disclosures.

---

## 5. Component Style Guide

### Buttons
- **Primary Golden CTA**:
  - `rounded-full bg-[#FBA81C] text-[#0D2B52] font-bold text-[15px] md:text-[16px] px-7 py-3.5 shadow-[0_6px_0_#D98900] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_4px_0_#D98900] transition-all inline-flex items-center gap-2`
- **Secondary White Outline**:
  - `rounded-full bg-white border border-[#C9D1DC] text-[#084098] font-bold text-[15px] px-6 py-3.5 hover:bg-[#F6F1E7] transition-colors inline-flex items-center gap-2`
- **Dark Inverted Button** (on Amber):
  - `rounded-full bg-[#084098] text-white font-bold text-[15px] px-7 py-3.5 hover:bg-[#0D2B52] transition-colors`

### Cards & Surfaces
- **Border Radius**: Standard cards `rounded-[28px]`, smaller cards `rounded-[20px]`–`rounded-[24px]`, large frames `rounded-[36px]`–`rounded-[42px]`.
- **Borders**: Clean `1px solid #E7E0D4` (or matching pastel border on tinted cards).
- **Shadows**: Subtle diffuse `shadow-[0_5px_24px_rgba(13,43,82,0.06)]` with hover elevation `hover:shadow-[0_12px_32px_rgba(13,43,82,0.12)]`.

### Badges & Status Pills
- **Pill Badge**: `rounded-full px-3.5 py-1 text-[12px] font-bold inline-flex items-center gap-1.5`
- Status variants:
  - *Pending / Active*: `bg-[#FFF6E6] text-[#D98900] border border-[#F6DFC0]`
  - *Verified / Completed*: `bg-[#F1F5EA] text-[#2E6B38] border border-[#DDE7CF]`
  - *In-Transit / Scheduled*: `bg-[#EDF6FF] text-[#084098] border border-[#D9EAF8]`
  - *Critical / High Hazard*: `bg-[#FFF0ED] text-[#C93B2B] border border-[#FCD2CB]`

### Form Inputs
- `w-full h-12 px-4 rounded-[14px] border border-[#C9D1DC] bg-[#FFF9EF] focus:bg-white focus:border-[#084098] focus:ring-2 focus:ring-[#084098]/20 text-[15px] text-[#0D2B52] placeholder-[#667085] transition-all`

---

## 6. Tone & Mood
- **Trustworthy & Civic**: High standards of compliance, transparency, and traceability.
- **Warm & Engaging**: Eliminates industrial sterility through warm cream tones, friendly handwritten accents, and joyful tactile buttons.
- **Empowering**: Highlights personal and enterprise eco-impact with clear visual metrics.
