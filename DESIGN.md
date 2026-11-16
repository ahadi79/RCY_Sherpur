---
name: Sherpur Red Crescent Youth
description: A bilingual field archive for understanding local humanitarian work.
colors:
  red: "#d71932"
  green: "#0a5036"
  green-dark: "#073927"
  green-soft: "#dfeae2"
  ink: "#13231b"
  muted: "#4b5c53"
  paper: "#fbfcf8"
  white: "#fff"
  line: "#c9d4cd"
typography:
  display:
    fontFamily: '"Noto Sans Bengali", "Nirmala UI", "Segoe UI", Arial, sans-serif'
    fontSize: "clamp(3rem, 5vw, 5.3rem)"
    fontWeight: 740
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Noto Sans Bengali", "Nirmala UI", "Segoe UI", Arial, sans-serif'
    fontSize: "clamp(2.4rem, 4vw, 4.7rem)"
    fontWeight: 740
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  body:
    fontFamily: '"Noto Sans Bengali", "Nirmala UI", "Segoe UI", Arial, sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: '"Noto Sans Bengali", "Nirmala UI", "Segoe UI", Arial, sans-serif'
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.13em"
spacing:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  language-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.green-dark}"
    padding: "9px 14px"
  archive-stamp:
    backgroundColor: "{colors.white}"
    textColor: "{colors.green-dark}"
    padding: "5px 8px"
  contact-status:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.green-dark}"
    padding: "9px 11px"
---

# Design System: Sherpur Red Crescent Youth

## Overview

**Creative North Star: "The Field Archive"**

This visual system presents a local volunteer team's story through an indexed record of people and work. Documentary photographs lead; clear captions and restrained archive marks provide context without turning the page into a campaign or an invented impact report.

The palette pairs Red Crescent red with Bangladesh green, supported by warm near-white and legible deep-green text. English and Bangla share the same typographic system, with a Bengali-capable sans-serif stack and responsive editorial headings.

**Key Characteristics:** documentary, bilingual, indexed, restrained.

## Colors

Red is a precise signal against the dominant greens and paper surfaces.

### Primary
- **Red Crescent Red** (#d71932): Small but unmistakable emphasis, such as the lead-photo rule, index marks, and publication ribbon.
- **Bangladesh Green** (#0a5036): Hero surface and key identity color.
- **Deep Green** (#073927): Dark photo captions, the story section, and high-contrast text on light surfaces.

### Secondary
- **Soft Green** (#dfeae2): Quiet status and image-grounding surface.

### Neutral
- **Ink** (#13231b): Main text on the paper background.
- **Muted Green** (#4b5c53): Supporting copy.
- **Paper** (#fbfcf8): Main page background.
- **White** (#fff): Text over dark green and light archive stamps.
- **Line** (#c9d4cd): Header and section separators.

## Typography

**Display Font:** Noto Sans Bengali, with Nirmala UI, Segoe UI, and Arial fallbacks  
**Body Font:** Same Bengali-capable sans-serif stack  
**Label/Mono Font:** Same stack; no monospaced face is used.

**Character:** Compact, confident headings give the photo archive an editorial voice. Body copy stays open and readable in both scripts.

### Hierarchy
- **Display** (740, `clamp(3rem, 5vw, 5.3rem)`, 0.99 line-height): Main hero heading.
- **Headline** (740, responsive clamp, 1.04 line-height): Section headings.
- **Body** (400, 16px, 1.65 line-height): Main reading text.
- **Label** (700, 10px, 0.13em letter-spacing): Archive identifiers and compact status labels.

## Layout

The desktop opening pairs a flexible text column with a larger asymmetric contact sheet. Content uses fluid side padding, with a centered maximum-width feel on very wide screens. Archive content uses an offset two-column grid; story and contact sections use distinct split layouts. At 760px the page becomes a single-column opening, mobile navigation, and stacked story; at 420px the contact sheet and captions tighten further. Breakpoints in the stylesheet are 1500px, 1000px, 760px, and 420px.

## Elevation & Depth

The system is flat by default and uses no box shadows. Depth comes from deep-green surfaces, thin rules, overlapping labels, image crops, and the contrast between paper and saturated color.

## Shapes

Editorial frames and content blocks use square corners with thin borders or no border. Circular crops are reserved for the identity mark; the circular red seal is a single signature accent. Avoid rounded-card styling.

## Components

### Buttons
- **Language toggle:** Compact outlined green control with transparent resting surface; green fill and white text on hover. Focus uses a clear red outline.
- **Mobile menu:** Text-and-glyph control that reveals a full-width, paper-colored navigation list below the header.

### Cards / Containers
- **Archive frames:** Square-edged, tightly cropped photographs with a deep-green caption band and a red index tile. Keep captions legible over the image.
- **Archive records:** Photography remains unboxed; a small white stamp and caption below the image establish its archive role.

### Navigation
- Desktop navigation is a quiet horizontal row in the paper-colored header. On small screens it becomes a disclosure menu, with full-width links and the language toggle inside the panel.

### Signature Component
- **Contact sheet:** A lead image spans two rows beside two smaller images, with lettered index tiles and a source note. Preserve its asymmetric, documentary character at desktop and reflow it without overflow on mobile.

## Do's and Don'ts

### Do:
- **Do** use the documented red, green, paper, and neutral tokens.
- **Do** keep archive context in captions and visible source notes.
- **Do** preserve bilingual labels, descriptive image alternatives, visible keyboard focus, and reduced-motion behavior.

### Don't:
- **Don't** invent leadership, dates, impact metrics, contact details, or permissions.
- **Don't** convert the documentary archive into generic rounded cards or a shadow-heavy dashboard.
- **Don't** let photographs or grids force horizontal scrolling at narrow widths.
