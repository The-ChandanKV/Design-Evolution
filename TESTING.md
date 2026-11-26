# Testing

Verified in Microsoft Edge, Chromium 158.0.4370.33, with Playwright and an offline browser context. All pages were loaded from local file URLs.

## Rendered content verification

| Viewport | Normalized body text | Exact headings and paragraphs | Visible control labels and link destinations |
| --- | --- | --- | --- |
| 320×740 | Match | Match | Match, menu open and closed |
| 390×844 | Match | Match | Match, menu open and closed |
| 705×900 | Match | Match | Match, one pixel above the mobile menu breakpoint |
| 768×1024 | Match | Match | Match |
| 1440×1000 | Match | Match | Match |

The verifier reads browser-rendered `innerText`. It normalizes layout whitespace for whole-page comparisons and compares each heading and paragraph as rendered. Visible control labels and href values are checked in source order. The baseline HTML, CSS, and JavaScript also match their Stage One SHA-256 values byte for byte.

## Browser behavior

All five viewports passed the site check.

| Check | Evidence |
| --- | --- |
| Standalone pages | Both pages opened from local files and their headings rendered. |
| Navigation | All five header section links, the hero registration action, the guidelines action, and the footer return link reached the expected fragment on both pages. Redesign anchors remained below the sticky header. |
| Mobile menu | The menu opened on click and selecting a link closed it. On the redesign, Enter opened the menu and Escape closed it and restored focus to the toggle. |
| Dashboard | Both local iframes rendered. The preview controls switched them to 1440×1000 and 390×844 and updated their pressed states. Cards sat side by side on desktop and stacked at smaller tested widths. Both standalone links opened the correct pages. |
| Width | The three pages and both iframe modes fit their tested viewports with no document-level horizontal overflow. The redesigned headline fit its content column. |
| Offline assets | All observed page resource requests stayed in the project folder and completed. The prototype image decoded. |
| Browser diagnostics | No page errors, console warnings or errors, or failed resource requests were captured in the final pass. |
| Reduced motion | The redesigned page used instant scrolling when the browser requested reduced motion. |
| Visual QA | Full-page desktop and mobile screenshots were captured and inspected. |

## Contrast

Calculated from the declared sRGB text and background colours.

| Pair | Contrast ratio |
| --- | --- |
| Redesign primary text on ink | 17.75:1 |
| Redesign muted text on ink | 10.67:1 |
| Redesign muted text on raised surface | 9.90:1 |
| Redesign muted text in registration panel | 8.61:1 |
| Redesign ink text on lavender button | 10.23:1 |
| Dashboard muted text on preview frame background | 8.85:1 |

## Skill verification

The fresh Codex app-server process returned the project-local `SKILL.md` with repo scope and enabled status. The Impeccable 4.11.1 context command ran successfully against the baseline. Its critique and new-work references guided the analysis and design. Its source detector ran on the baseline and final pages. The remaining padding advisories were reviewed against browser captures. See [Comparison](COMPARISON.md).

## Reproduce

Install Playwright locally as a test-only dependency if it is unavailable. Tests default to an installed Microsoft Edge browser. Set `DESIGN_BROWSER` to `chrome` to use installed Chrome, or set `DESIGN_PLAYWRIGHT` to an existing Playwright module directory.

```powershell
npm install --no-save --no-package-lock playwright
node tests/verify-content.mjs
node tests/check-site.mjs
```

The second script regenerates the six screenshots. The site itself requires no dependency installation. Cross-engine behavior, physical-device interaction, and screen-reader output were not tested.

