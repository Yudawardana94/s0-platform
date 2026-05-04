---
name: Session Zero Minimalist
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c7c6c6'
  on-secondary: '#2f3131'
  secondary-container: '#484949'
  on-secondary-container: '#b8b8b8'
  tertiary: '#ffffff'
  on-tertiary: '#303031'
  tertiary-container: '#e4e2e2'
  on-tertiary-container: '#646464'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e4e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  headline-xl:
    fontFamily: newsreader
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: newsreader
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-md:
    fontFamily: newsreader
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-sm:
    fontFamily: monospace
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: 0.05em
  button:
    fontFamily: monospace
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: 0.02em
spacing:
  container_max_width: 720px
  stack_gap_lg: 64px
  stack_gap_md: 32px
  stack_gap_sm: 16px
  hairline_width: 1px
---

## Brand & Style
The design system is anchored in the concept of "The Quiet Narrator." It is designed specifically for Dungeons & Dragons Session 0—a phase of clarity, expectation setting, and collaborative world-building. The aesthetic rejects the high-fantasy clutter often associated with the genre in favor of a modern, editorial minimalism.

The UI acts as a silent vessel for content, evoking the feeling of a clean, digital manuscript. By utilizing heavy whitespace (negative space) and a monochromatic foundation, the design system ensures that the Game Master's instructions and the players' contributions remain the sole focus. It avoids all forms of skeuomorphism, opting for a flat, high-precision layout that feels professional and intentional.

## Colors
This design system employs a strictly functional dark-mode palette. The background is a deep, near-black that reduces eye strain during long reading sessions. 

- **Primary Text (#f5f5f5):** Reserved for high-level headings to provide maximum legibility.
- **Secondary Text (#a0a0a0):** Used for all long-form body copy to create a softer reading experience.
- **Tertiary Text (#606060):** Applied to metadata, labels, and helper text to de-emphasize non-essential information.
- **Accent (#a855f7):** A soft purple used with extreme restraint—only for active states, primary actions, or critical highlights.

## Typography
The typography system relies on a sharp contrast between literary Serif and technical Monospace. 

**Newsreader** is used for both headings and body text to maintain an authoritative, editorial feel. The generous line height in body copy ensures that complex campaign rules are easily digestible. 

**System Monospace** is used for all UI-related elements, such as buttons, labels, and system tags. This creates a clear mental distinction between the "content" (the story/rules) and the "interface" (the app controls).

## Layout & Spacing
The design system follows a strict vertical stacking philosophy within a fixed **720px centered container**. This width is optimized for reading comfort, mimicking the measure of a traditional book page.

Horizontal elements are separated by **1px hairline dividers** in the tertiary color. Spacing follows a rhythmic progression (16/32/64px) to separate different thematic blocks of the Session 0 presentation. All elements are left-aligned to maintain a strong vertical axis, emphasizing the "stack" layout.

## Elevation & Depth
Depth is non-existent in this design system. There are no shadows, no z-axis stacking, and no gradients. Hierarchy is established entirely through:
1. **Vertical Order:** Information flows from top to bottom.
2. **Typography Scale:** Larger serif text indicates new sections.
3. **Dividers:** Hairline borders provide the only structural separation between different types of content.

The interface is intentionally "flat" to remove any visual distraction from the text.

## Shapes
The shape language is defined by a **zero-radius policy**. All buttons, input fields, and containers utilize sharp, 90-degree corners. This reinforces the modern, precise, and "quiet" aesthetic of the system.

## Components

### Buttons
Buttons are strictly outlined with a 1px hairline border or displayed as plain monospaced text. 
- **Primary:** 1px border in the accent color (#a855f7) with no fill.
- **Secondary:** 1px border in the tertiary color (#606060).
- **Hover:** Text color shifts to primary off-white; no background color changes.

### Dividers
Horizontal rules are 1px thick using the tertiary color (#606060). They should span the full 720px width of the container to separate major content sections.

### Lists
Unordered lists use simple hyphens (-) rather than bullets to maintain the monospaced/text-editor aesthetic. List items are separated by 12px of vertical padding.

### Input Fields
Inputs are simple 1px bottom-borders (hairlines). There is no background fill. Label text sits above the input in the small monospaced style.

### Cards & Sections
In this system, "cards" do not have backgrounds or shadows. A card is simply a group of elements separated from other content by generous whitespace and top/bottom hairline dividers.

### Progression Bar
A thin 2px bar at the very top of the viewport using the accent color (#a855f7) to indicate progress through the Session 0 slides.