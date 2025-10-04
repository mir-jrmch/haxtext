# HaxText Design Guidelines

## Design Approach

**Selected Approach:** Minimalist Monochrome System inspired by Linear's clean interfaces and Figma's tool-focused design, adapted for technical precision and utility.

**Core Principles:**
- Stark black and white contrast with strategic gray tones
- Maximum clarity for technical content (segment counts, vectors)
- Brutalist-inspired typography with geometric precision
- Function-first with understated elegance

---

## Color Palette

### Dark Mode (Primary)
- **Background:** 0 0% 8% (near-black canvas)
- **Surface:** 0 0% 12% (elevated panels)
- **Border:** 0 0% 20% (subtle separators)
- **Text Primary:** 0 0% 98% (high contrast)
- **Text Secondary:** 0 0% 60% (muted information)
- **Accent:** 0 0% 100% (pure white for CTAs and highlights)
- **Warning:** 38 92% 50% (amber for segment limit alerts)
- **Success:** 142 76% 36% (green for valid states)

### Key States
- **Hover:** 0 0% 18% (subtle lift)
- **Active:** 0 0% 25% (pressed state)
- **Disabled:** 0 0% 30% with 40% opacity

---

## Typography

**Primary Font:** "Inter" via Google Fonts CDN
- Headings: 600 weight, tight tracking (-0.02em)
- Body: 400 weight, normal tracking
- Technical/Code: "JetBrains Mono" 400 weight for segment counts and properties

**Scale:**
- Hero Title (HaxText): text-6xl (60px) font-semibold
- Section Headers: text-2xl (24px) font-semibold
- Input Labels: text-sm (14px) font-medium uppercase tracking-wide
- Body Text: text-base (16px)
- Technical Data: text-sm (14px) monospace
- Micro Copy: text-xs (12px) text-secondary

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 1, 2, 4, 6, 8, 12, 16, 24
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-16
- Element gaps: gap-4 to gap-6
- Grid gutters: gap-8

**Container Structure:**
- Max width: max-w-7xl (1280px)
- Centered layout with mx-auto
- Responsive padding: px-4 md:px-6 lg:px-8

**Grid System:**
- Main layout: Two-column on desktop (60/40 split)
- Left: Input controls and configuration (sticky)
- Right: Preview canvas and output (scroll)
- Mobile: Stacked single column

---

## Component Library

### Header
- Logo "HaxText" with geometric icon (stylized "H" in vector style)
- Subtitle: "Text to .hbs Vector Converter"
- GitHub link icon (top right corner)
- Thin bottom border (1px)

### Input Section (Left Panel)
**Text Input Field:**
- Large textarea with monospace font
- Placeholder: "Enter your text..."
- Character counter: "5 characters · ~45 segments"
- Border: 2px solid on focus
- Min height: 120px

**Font Selector:**
- Radio button group with 4 options in a 2x2 grid:
  - "Geometric Sans" (default)
  - "Monospace"
  - "Clean Sans"
  - "Bold Geometric"
- Each option shows mini preview of "Aa"
- Selected state: white border + white text

**Segment Counter:**
- Large prominent display: "45 / 255 segments"
- Progress bar: thin horizontal bar showing usage percentage
- Warning state (>200): amber color
- Error state (>255): red color with message

**Generate Button:**
- Full width, high contrast
- White background on dark surface
- Black text, bold uppercase
- Hover: slight scale (1.02)

### Preview Section (Right Panel)
**Canvas Preview:**
- Dark background (0 0% 4%)
- White vector strokes (2px width)
- Grid overlay (optional toggle): subtle gray dots
- Zoom controls: +/- buttons in corner
- Pan controls: drag to move
- Center button to reset view

**Output Panel (Below Canvas):**
- Collapsible code block showing .hbs JSON
- Syntax highlighting (monochrome: white/gray)
- Copy button (top right)
- Line numbers in muted gray

**Download Button:**
- Prominent placement below preview
- White background, black text
- Icon: download arrow
- Filename shown: "haxtext_output.hbs"

### Warning/Status Messages
- Toast notifications (top center)
- Inline alerts within panels
- Icon + message + optional action
- 3-second auto-dismiss for success
- Persistent for warnings/errors

---

## Interaction Design

**Animations:** Minimal and purposeful only
- Smooth transitions: 150-200ms ease-out
- Button hover: subtle scale (1.02)
- Focus states: 2px border glow
- Loading states: subtle opacity pulse
- NO scroll animations or parallax

**Feedback:**
- Real-time segment count updates
- Instant preview regeneration (debounced 300ms)
- Visual validation states (green check, red warning)
- Button disabled states during processing

---

## Responsive Behavior

**Desktop (1024px+):** Two-column layout with sticky left panel
**Tablet (768-1023px):** Two-column with adjusted ratio (50/50)
**Mobile (<768px):** Single column stack, input section first, preview below

---

## Accessibility

- High contrast ratios (WCAG AAA)
- Keyboard navigation for all controls
- Focus indicators on all interactive elements
- ARIA labels for icon buttons
- Screen reader announcements for segment count changes

---

## Images

**No hero images required.** This is a pure utility tool with focus on the interface and preview canvas. The geometric logo mark provides sufficient visual interest.