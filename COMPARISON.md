# Design comparison

## Baseline critique

Method: the installed Impeccable skill's critique guidance applied in a single context to the rendered baseline and its source. The evaluation below records qualitative observations before any detector output. The supplied brief already establishes the redesign direction and next step.

The baseline establishes the event and action immediately, uses familiar navigation labels, and has a clear pending-registration status. Its plain list and heading structure are easy to understand. The following gaps matter when the page has to feel specific to a technical exhibition and support quick wayfinding.

- **P2 · Identity and hierarchy.** The centered pale-blue hero reads like a general campus announcement. Give the event name a distinctive display face and pair it with a prototype image that makes the showcase tangible.
- **P2 · Rhythm and layout.** Most sections start at the same left edge with similar spacing, while short lists leave a wide unused right side. Give section headings and their content separate editorial columns and use long rules to make each category easy to locate.
- **P2 · Wayfinding.** Links are plain and the header is left behind after scrolling. Keep navigation in reach, give registration a clear cue, and offset anchors below the header.
- **P2 · Mobile and keyboard.** The disclosure works on tap but baseline links have small target heights, Escape has no handling, and no authored focus treatment ties controls together. Provide full-height rows, visible focus, and focus recovery on close.
- **P3 · Journey end.** Registration repeats the pale hero field and leaves the next action visually separate from the status. Give it a distinct panel and group the status with the guidelines link.

## Direction

A dark editorial exhibition guide for a student browsing on a laptop or phone. The first viewport pairs a large event name and a single registration action with an illustrative engineering prototype. Ink surfaces, a lavender accent, and fine rules repeat across the page. The visitor moves from context to demonstrations, categories, preparation, and registration status. Section layouts follow the kind of information they hold. The mobile reading order and all event copy stay intact.

The baseline Impeccable source scan reported four padding warnings. The final source scan reported ten padding warnings on full-width section rules and wrappers across the redesign and dashboard. The rendered layouts showed deliberate gutters and separation at the tested widths. The detector addresses markup patterns, while the screenshots and browser checks show the actual spacing.

## Design changes

| Aspect | Original observation | Redesign change | Visitor benefit |
| --- | --- | --- | --- |
| Typography | The system sans serves every role, with a modest scale difference between the event title and section labels. | Local Barlow Condensed headlines and Manrope text establish distinct type roles. The desktop hero title scales to about 128 CSS px at 1440 px. | The event name becomes the first thing visitors see and large section headings help them scan. |
| Colour palette | Pale blue serves both the hero and registration, which makes the closing section feel familiar. | Ink and indigo form the main surfaces. Lavender identifies actions and a deeper violet panel frames registration. | Actions are easy to locate and the final registration status has a clear home. |
| Visual hierarchy | Event type, name, tagline and institution form one centered stack. | The event name leads visually, with the same type label and tagline beside a locally stored prototype illustration. | The opening communicates both the name and the hands-on nature of the event. |
| Spacing | A single section-padding rule creates an even rhythm throughout the page. | Fluid padding separates major topics. Related information and actions use tighter spacing inside each section. | Related copy is easier to connect while section boundaries stay clear. |
| Layout | Categories and guidelines are compact lists with open space to the right on desktop. | Split grids pair the heading with ruled rows. Highlights stay grouped on a single shared surface. | Visitors can scan track names and preparation steps without navigating a grid of repeated boxes. |
| Mobile responsiveness | The baseline already stacks highlight cards and provides a menu. | The redesign also stacks its split sections, reframes the hero image, scales display type, and gives each menu item a full-width row. | The reading order holds on a small display and navigation is easier to tap. |
| Accessibility | The baseline uses native controls and browser focus styling. | Authored focus outlines, reduced-motion handling, named navigation, list semantics and an Escape-to-close interaction support keyboard use. | Visitors can track focus and recover it when closing the menu. |
| Navigation | The header scrolls away and navigation uses links of equal visual weight. | The header stays at the top, registration has a distinct outline, and scroll padding keeps anchor destinations below it. | Visitors can reach any section as they read through the page. |
| Overall visual quality | The conventional campus layout communicates the facts clearly but has little event-specific imagery. | The prototype image, display type and repeated rules give the showcase a consistent editorial identity. | The design conveys the character of a technical exhibition without expanding the event copy. |

## Screenshots

Captured in Microsoft Edge from the offline site at 1440×1000 and 390×844. The captures show the full scrollable pages.

| Viewport | Original | Redesign |
| --- | --- | --- |
| Desktop | [Full screenshot](screenshots/before-desktop.png) | [Full screenshot](screenshots/after-desktop.png) |
| Mobile | [Full screenshot](screenshots/before-mobile.png) | [Full screenshot](screenshots/after-mobile.png) |

[Dashboard on desktop](screenshots/dashboard-desktop.png) · [Dashboard on mobile](screenshots/dashboard-mobile.png)

The comparison is a single design exercise. The visual differences are observable in the screenshots. Effects on conversion and user satisfaction were not measured.
