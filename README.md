# Design Evolution — Same Page, New Design

Design Evolution compares two versions of the **Protatva'26** landing page for a technical project showcase at RV Institute of Technology and Management in Bengaluru. The dashboard displays the original and the Impeccable-guided redesign side by side.

![Desktop comparison dashboard](screenshots/dashboard-desktop.png)

## Problem and objectives

A standard AI prompt can produce a clear event page while leaving its visual identity and interaction details largely generic. This project holds the event copy constant so reviewers can see what changes when a specialized skill informs the design.

- Create a usable original from the event brief and preserve its source.
- Apply a real design skill to critique the original and guide the redesign.
- Make both versions easy to compare at desktop and mobile sizes.
- Verify identical rendered copy and working navigation offline.

## Run locally

Open [index.html](index.html) from the project folder in a modern browser. Choose **Desktop** or **Mobile** to change both preview viewports. Use **Open original** and **Open redesign** to view each page at full size.

You can also open [before.html](before.html) or [after.html](after.html) directly. The pages use HTML5, CSS3 and vanilla JavaScript. The fonts, prototype image, styles and scripts are local. A server, package install and internet connection are unnecessary for running the site.

## Design skill and installation

**Impeccable 4.11.1** was installed in the workspace through the official manual-copy method for Codex. That method works without npm or npx. The install was scoped to this project and verified in a fresh Codex app-server process. The skill list returned `impeccable` with `scope: repo` and `enabled: true`. [Official installation instructions](https://github.com/pbakaus/impeccable/tree/skill-v4.11.1#installation)

These PowerShell commands reproduce the installation in a fresh checkout. Run from the project folder. The temporary source path and destination should be unused.

```powershell
$designSource = Join-Path ([IO.Path]::GetTempPath()) 'design-evolution-impeccable-4.11.1'
git clone --depth 1 --branch skill-v4.11.1 https://github.com/pbakaus/impeccable.git $designSource
New-Item -ItemType Directory -Force .agents/skills | Out-Null
Copy-Item -Recurse -LiteralPath (Join-Path $designSource '.agents/skills/impeccable') -Destination .agents/skills/impeccable
git -C $designSource rev-parse HEAD
```

The checked-out commit was `2fc5e1459efbbf06d92c7306517c286bf12490cf`. Reload Codex, open a chat in this directory, and type `$impeccable critique before.html` to request a critique or `$impeccable` followed by a design brief. The project uses the skill's manual command-line diagnostics. Automatic hooks are optional for future editing and were not used during this comparison.

## Development workflow

1. Built and captured the original prior to installing any specialized design skill. Recorded SHA-256 hashes for its HTML, CSS and JavaScript.
2. Installed Impeccable and verified Codex discovery. Ran its context launcher, studied the baseline in the browser, and recorded the critique before redesign.
3. Applied the findings to the hierarchy, typography, palette, section layouts and keyboard navigation. Preserved the event copy and link destinations.
4. Verified the rendered text, then built the comparison dashboard.
5. Tested the site offline in Microsoft Edge at five widths and saved desktop and mobile screenshots.

## Comparison and tests

The redesign uses large condensed headlines, an illustrative robotic prototype, ruled category and guideline layouts, and a persistent header. The registration panel groups the pending status with the existing guidelines action. [Detailed design comparison](COMPARISON.md)

- [Original desktop](screenshots/before-desktop.png) · [Redesign desktop](screenshots/after-desktop.png)
- [Original mobile](screenshots/before-mobile.png) · [Redesign mobile](screenshots/after-mobile.png)
- [Mobile dashboard](screenshots/dashboard-mobile.png)

Both pages matched on normalized visible text, exact heading and paragraph strings, and visible control labels and link destinations. Browser checks passed for local assets, navigation, dashboard switching, overflow and console errors at five widths. [Test results and reproduction](TESTING.md)

## Project layout

| Path | Purpose |
| --- | --- |
| `index.html`, `before.html`, `after.html` | Dashboard and standalone event pages |
| `css/`, `js/` | Each page's styles and behavior |
| `assets/` | Local WOFF2 fonts and licenses, illustrative WebP and its provenance |
| `screenshots/` | Desktop and mobile browser captures |
| `tests/` | Rendered-copy and offline browser checks |
| `PRODUCT.md`, `DESIGN.md` | Product context and design notes |
| `prompts.md`, `COMPARISON.md`, `TESTING.md` | Development record, critique and evidence |

## Limitations

Registration details remain to be announced. The prototype visual is generated artwork. The preview panes scale down at narrow widths, so standalone links are available for full-size reading. Testing covered Chromium desktop emulation with an offline context. Safari, Firefox, physical phones and assistive technology were outside the test run.
