# DESIGN-SYS.md
# New Year 2027 Experience — Design System

**Version:** 1.0  
**Status:** Initial Baseline  
**Last Updated:** December 5, 2026

---

## 1. Overview

### 1.1 Purpose

This document defines the visual design standards and reusable UI guidelines for New Year 2027 Experience.

The design system ensures visual consistency, usability, accessibility, and maintainability across all application pages and components.

### 1.2 Design Direction

The visual direction is **Festive Celebration**.

The interface should communicate excitement, warmth, optimism, and anticipation for welcoming 2027.

The overall design should feel:

- Modern and visually engaging.
- Festive without becoming visually overwhelming.
- Elegant through controlled gradients and lighting effects.
- Easy to understand for users of different ages.
- Responsive across desktop, tablet, and mobile devices.

### 1.3 Design Principles

1. Celebration First — Make the countdown and celebration the primary visual experience.
2. Clear Hierarchy — Important information must be immediately recognizable.
3. Consistency — Reuse established colors, typography, spacing, and components.
4. Accessibility — Maintain readability and provide alternatives for motion and sound.
5. Performance — Avoid unnecessary visual effects that reduce performance.

---

## 2. Color Palette

### 2.1 Primary Colors

| Token | Hex | Usage |
|---|---|---|
| Primary Background | `#080B1A` | Main application background |
| Secondary Background | `#11152B` | Secondary sections |
| Surface | `#191E38` | Cards and panels |
| Elevated Surface | `#222847` | Elevated components |
| Primary Accent | `#A78BFA` | Primary interactive accent |
| Secondary Accent | `#38BDF8` | Secondary highlights |
| Celebration Gold | `#FACC15` | Celebration emphasis |
| Celebration Pink | `#F472B6` | Decorative accents |
| Celebration Orange | `#FB923C` | Fireworks and highlights |

### 2.2 Text Colors

| Token | Hex | Usage |
|---|---|---|
| Text Primary | `#F8FAFC` | Main headings and content |
| Text Secondary | `#CBD5E1` | Supporting information |
| Text Muted | `#94A3B8` | Metadata and descriptions |
| Text Disabled | `#64748B` | Disabled content |

### 2.3 Semantic Colors

| Token | Hex | Usage |
|---|---|---|
| Success | `#22C55E` | Successful actions |
| Warning | `#F59E0B` | Warnings |
| Error | `#EF4444` | Errors and destructive actions |
| Info | `#38BDF8` | Informational messages |

### 2.4 Color Usage Guidelines

- Use dark backgrounds as the foundation of the application.
- Use gold sparingly for important celebration moments.
- Use violet and blue for interactive elements.
- Use pink and orange for decorative elements and fireworks.
- Maintain sufficient contrast between text and background.
- Avoid using too many bright colors in one section.

---

## 3. Typography

### 3.1 Font Families

Recommended font families:

- Primary: Inter
- Alternative: system-ui, sans-serif

Typography should remain readable, modern, and consistent.

### 3.2 Type Scale

| Token | Size | Weight | Usage |
|---|---:|---|---|
| Display | 64px | 800 | Main countdown and hero |
| H1 | 40px | 700 | Main page heading |
| H2 | 32px | 700 | Section heading |
| H3 | 24px | 600 | Card and subsection heading |
| H4 | 20px | 600 | Component heading |
| Body Large | 18px | 400 | Important descriptions |
| Body | 16px | 400 | Standard content |
| Body Small | 14px | 400 | Supporting content |
| Caption | 12px | 400 | Metadata and labels |

### 3.3 Typography Guidelines

- Use bold typography for important celebration messages.
- Countdown numbers should have strong visual emphasis.
- Body text should prioritize readability.
- Avoid excessive font weight variations.
- Use tabular numbers for countdown digits where supported.

---

## 4. Spacing System

Use a consistent spacing scale based on a 4px foundation.

| Token | Value | Usage |
|---|---:|---|
| space-1 | 4px | Tight spacing |
| space-2 | 8px | Small gaps |
| space-3 | 12px | Compact spacing |
| space-4 | 16px | Standard spacing |
| space-5 | 20px | Medium spacing |
| space-6 | 24px | Section spacing |
| space-8 | 32px | Large spacing |
| space-10 | 40px | Section separation |
| space-12 | 48px | Large section separation |
| space-16 | 64px | Hero spacing |

### 4.1 Layout Guidelines

- Maintain consistent horizontal page padding.
- Use sufficient spacing between unrelated sections.
- Keep card content comfortably separated.
- Avoid overcrowding mobile interfaces.

---

## 5. Border Radius and Shadows

### 5.1 Border Radius

| Token | Value | Usage |
|---|---:|---|
| radius-sm | 6px | Small controls |
| radius-md | 10px | Inputs and buttons |
| radius-lg | 16px | Cards |
| radius-xl | 24px | Large panels |
| radius-2xl | 32px | Hero sections |
| radius-full | 9999px | Pills and circular controls |

### 5.2 Shadows

Use subtle shadows to create depth without reducing readability.

Recommended styles:

- Card Shadow: soft dark shadow.
- Elevated Shadow: stronger shadow for modal and dropdown.
- Glow Effect: controlled accent-colored glow for celebration elements.

Glow effects should be decorative and must not interfere with text contrast.

---

## 6. Gradients and Visual Effects

### 6.1 Recommended Gradients

**Primary Gradient**

`linear-gradient(135deg, #7C3AED, #2563EB)`

**Celebration Gradient**

`linear-gradient(135deg, #F472B6, #A78BFA, #38BDF8)`

**Gold Gradient**

`linear-gradient(135deg, #FDE68A, #F59E0B)`

### 6.2 Visual Effects

Recommended effects:

- Soft background glow.
- Subtle radial gradients.
- Controlled glass-like surfaces.
- Fireworks particles.
- Smooth transitions.
- Decorative stars and light particles.

### 6.3 Usage Restrictions

- Do not apply strong blur to every component.
- Avoid excessive neon effects.
- Keep text and controls readable.
- Avoid animations that continuously distract users.

---

## 7. Component Guidelines

### 7.1 Buttons

Button variants:

| Variant | Purpose |
|---|---|
| Primary | Main actions |
| Secondary | Alternative actions |
| Outline | Less prominent actions |
| Ghost | Minimal actions |
| Danger | Destructive actions |

Guidelines:

- Use clear action labels.
- Provide hover, focus, active, and disabled states.
- Maintain comfortable touch targets.
- Prevent accidental destructive actions.

### 7.2 Cards

Cards are used for:

- Countdown information.
- Wishing Wall entries.
- New Year resolutions.
- Greeting card previews.
- World clock information.
- Dashboard statistics.

Guidelines:

- Use consistent surface colors.
- Maintain predictable padding.
- Use subtle borders or shadows.
- Keep card content visually organized.

### 7.3 Form Elements

Form elements include:

- Text inputs.
- Textareas.
- Select controls.
- Checkboxes.
- Radio buttons.

Guidelines:

- Every input must have a visible label.
- Validation messages must be understandable.
- Error states must be visually distinguishable.
- Focus indicators must remain visible.
- Required fields must be clearly identified.

### 7.4 Navigation

Navigation should provide access to:

- Home.
- Fireworks.
- Wishing Wall.
- Resolutions.
- Greeting Cards.
- World Clock.
- User Profile.

Administrative navigation should only be accessible to authorized administrators.

On mobile, navigation may use a compact menu or responsive navigation pattern.

### 7.5 Badges and Status Indicators

Use badges for:

- Approved.
- Pending.
- Completed.
- Active.
- Disabled.

Use semantic colors consistently and include text labels so status is not communicated through color alone.

### 7.6 Modal and Dialog

Use modal dialogs for:

- Confirmation.
- Important notifications.
- Greeting card previews.
- Account-related actions.

Dialogs should support keyboard interaction, clear dismissal controls, and appropriate focus management.

---

## 8. Countdown Design

The countdown is the primary visual element of the homepage.

### 8.1 Visual Hierarchy

The countdown should be the most prominent element on the page.

Display:

- Days.
- Hours.
- Minutes.
- Seconds.

Use large, high-contrast numbers and clear unit labels.

### 8.2 Countdown States

| State | Visual Behavior |
|---|---|
| Upcoming | Calm background and standard countdown |
| Approaching | Increased visual emphasis during the final 10 seconds |
| Celebrating | Celebration message and fireworks |
| Completed | New Year 2027 message remains visible |

### 8.3 Guidelines

- Countdown must remain readable on small screens.
- Avoid excessive digit animations.
- Do not show negative countdown values.
- Ensure the completed state remains accessible to late visitors.
- Use Asia/Jakarta as the primary celebration timezone.

---

## 9. Fireworks Visual Design

Fireworks are a central decorative and interactive experience.

### 9.1 Visual Direction

Use a combination of:

- Gold.
- Pink.
- Violet.
- Blue.
- Orange.
- White highlights.

### 9.2 Interaction

Users may:

- Trigger fireworks through click or touch.
- Select available color options.
- Adjust intensity where supported.
- Enable automatic or manual fireworks.

### 9.3 Performance Guidelines

- Use HTML5 Canvas for rendering.
- Limit the number of active particles.
- Use requestAnimationFrame.
- Pause or reduce rendering when the page is hidden.
- Respect reduced-motion preferences.
- Provide a fallback for devices with limited performance.

---

## 10. Iconography

Use a consistent outline-style icon system.

Recommended icon categories:

- Home.
- Clock.
- Calendar.
- Sparkles.
- Music.
- Volume.
- Heart.
- Gift.
- Settings.
- User.
- Shield.
- Check.
- Close.

Icons should:

- Have consistent visual weight.
- Use appropriate sizes.
- Include accessible labels when used without visible text.
- Avoid decorative icons that obscure important information.

---

## 11. Responsive Design

The application must support:

| Device | Reference Viewport |
|---|---|
| Small Mobile | 360px |
| Standard Mobile | 390px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |

### 11.1 Mobile Guidelines

- Prioritize the countdown and primary actions.
- Use compact navigation.
- Stack cards vertically where appropriate.
- Prevent horizontal overflow.
- Ensure controls are touch-friendly.

### 11.2 Tablet Guidelines

- Use flexible grid layouts.
- Display multiple cards when space allows.
- Maintain readable typography.

### 11.3 Desktop Guidelines

- Use wider content layouts.
- Allow multi-column sections.
- Provide more visual space for fireworks and celebration effects.

---

## 12. Accessibility

Accessibility is a required part of the design system.

Requirements:

1. Maintain readable color contrast.
2. Provide visible keyboard focus indicators.
3. Support keyboard navigation.
4. Use semantic HTML elements.
5. Provide accessible labels for controls.
6. Respect prefers-reduced-motion.
7. Do not autoplay audio without user interaction.
8. Provide clear feedback for interactive actions.
9. Do not communicate important states using color alone.
10. Ensure countdown information remains understandable to assistive technologies.

Target: WCAG 2.2 Level AA where applicable.

---

## 13. Animation and Motion

Animation should improve feedback and celebration atmosphere.

### 13.1 Recommended Motion

- Button hover transitions.
- Card hover elevation.
- Subtle background movement.
- Countdown emphasis.
- Fireworks particle animations.
- Modal entrance and exit transitions.

### 13.2 Motion Guidelines

- Prefer short and smooth transitions.
- Avoid excessive movement.
- Do not animate every element simultaneously.
- Respect reduced-motion preferences.
- Provide a way to reduce or disable decorative animations.

---

## 14. Design Token Implementation

The design system should be implemented through centralized design tokens.

Recommended implementation:

- Tailwind CSS theme configuration.
- CSS custom properties.
- Reusable Blade components.
- Consistent utility classes.

Example CSS custom properties:

```css
:root {
    --color-background: #080B1A;
    --color-background-secondary: #11152B;
    --color-surface: #191E38;
    --color-surface-elevated: #222847;

    --color-primary: #A78BFA;
    --color-secondary: #38BDF8;
    --color-gold: #FACC15;
    --color-pink: #F472B6;
    --color-orange: #FB923C;

    --color-text-primary: #F8FAFC;
    --color-text-secondary: #CBD5E1;
    --color-text-muted: #94A3B8;

    --radius-card: 16px;
    --radius-panel: 24px;

    --transition-standard: 200ms ease;
}
```

The implementation must remain consistent with the actual Tailwind and Laravel versions selected for the project.

---

## 15. Design Quality Checklist

Before a page or component is considered complete, verify:

- [ ] Uses approved color tokens.
- [ ] Uses consistent typography.
- [ ] Follows the spacing system.
- [ ] Uses consistent border radius.
- [ ] Supports responsive layouts.
- [ ] Has appropriate hover and focus states.
- [ ] Includes loading, empty, error, and disabled states where applicable.
- [ ] Maintains readable contrast.
- [ ] Supports keyboard navigation.
- [ ] Respects reduced-motion preferences.
- [ ] Avoids unnecessary visual effects.
- [ ] Maintains good performance on mobile devices.

---

## 16. Change Management

This document is the initial design system baseline.

Any significant changes to colors, typography, spacing, component styles, or visual direction should be documented and reviewed to maintain consistency across the application.

**End of Document**