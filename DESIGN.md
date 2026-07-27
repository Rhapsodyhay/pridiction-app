# Design System: High-Velocity Analytics

## 1. Overview & Creative North Star
**The Creative North Star: "The Kinetic Command Center"**

This design system moves away from the static, "dashboard-in-a-box" look of typical betting apps. Instead, it draws inspiration from high-end aerospace interfaces and elite sports broadcast graphics. We are building a "Command Center" that feels urgent, precise, and authoritative.

To achieve a "High-End Editorial" feel, the layout ignores traditional rigid grids in favor of **Intentional Asymmetry**. We use "Data Columns" that vary in width to create a rhythmic flow, and we utilize overlapping elements—such as a player’s silhouette or a team logo subtly breaking the boundary of a container—to create 3D depth. This isn't just a data table; it’s a curated intelligence report.

---

## 2. Colors & Surface Architecture

### The Palette
The core of the system is the interplay between the deep `surface` (#111318) and the vibrant `primary` "Sporty Green" (#54E245). We use `secondary` (Blues) and `tertiary` (Oranges) exclusively for data visualization and status-driven accents to keep the interface from feeling cluttered.

### The "No-Line" Rule
**Borders are strictly prohibited for sectioning.** To separate content, you must use background color shifts. A section of high importance should sit on `surface-container-high`, while secondary background information rests on `surface-container-low`. The transition between `#1E2024` and `#111318` creates a sophisticated, "etched" look that 1px lines cannot replicate.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
*   **Base:** `surface` (The foundation).
*   **Secondary Content:** `surface-container-low` (The "track" or "tray").
*   **Active Cards:** `surface-container-high` (The "active" sheet).
*   **Modals/Floating Menus:** `surface-bright` with a 20px backdrop-blur.

### The "Glass & Gradient" Rule
Main CTAs (like "Place Bet" or "View Deep Stats") must use a subtle linear gradient from `primary` (#54E245) to `primary_container` (#00AD08). This adds a "lithium-ion" glow that feels high-tech. For floating analytics overlays, use `surface_container` at 80% opacity with a `backdrop-blur` of 12px to create a frosted glass effect.

---

## 3. Typography: The "Technical Sharpness" Scale

We use a duo-font system to balance character with extreme legibility.

*   **Display & Headlines (Space Grotesk):** Used for large numbers, win probabilities, and scorelines. Its wide apertures and technical "ink traps" feel like a high-end stopwatch. 
    *   *Role:* Impact, Speed, High-Tech.
*   **Body & Labels (Inter):** The workhorse for dense statistics and fine print. Inter’s high x-height ensures that even at `label-sm` (0.6875rem), a player's "Expected Goals" metric is crystal clear.
    *   *Role:* Precision, Data Density, Objectivity.

**Editorial Tip:** Use `letter-spacing: -0.02em` on all `display` and `headline` tokens to give the text a tighter, more professional "editorial" punch.

---

## 4. Elevation & Depth: Tonal Layering

Traditional shadows are too "web 2.0" for this system. We use **Tonal Layering**.

*   **The Layering Principle:** To lift a match-data card, do not use a shadow. Instead, place the `surface-container-highest` card atop a `surface-container-low` background. The delta in luminance creates the lift.
*   **Ambient Shadows:** If a card *must* float (e.g., a betting slip), use a shadow with a 40px blur at 6% opacity, tinted with the `surface_tint` (#54E245). This makes the element look like it’s being under-lit by the green "energy" of the app.
*   **The "Ghost Border":** For interactive inputs, use a 1px border of `outline-variant` at 15% opacity. It should be barely visible—a "suggestion" of a boundary rather than a hard wall.

---

## 5. Components

### Cards (Match & Prediction)
*   **Constraint:** No dividers. Use `Spacing 4` (0.9rem) to create clear vertical groupings.
*   **Visual Style:** Use `surface-container-high` with a `roundedness-md` (0.375rem). The header of the card should use a subtle top-to-bottom gradient (Surface Bright to Surface High) to ground the team names.

### Progress Bars (Probability)
*   **Track:** `surface-container-lowest`.
*   **Fill:** `primary` (#54E245). 
*   **Style:** Height should be thin (4px or `Spacing 1`). For 50/50 splits, use a 2px "gap" in the center to signify the "pivot point" of the match.

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_container`). `roundedness-sm`. No border.
*   **Secondary:** `surface-container-highest` fill with `on-surface` text.
*   **Tertiary:** Transparent background, `label-md` uppercase text with `Spacing 2` letter spacing.

### Input Fields & Search
*   **Style:** "Inset" look. Use `surface-container-lowest` with a 1px `outline-variant` at 10% opacity. 
*   **Focus State:** The border transitions to 100% `primary` opacity, and the background gets a 2% `primary` tint.

---

## 6. Do’s and Don’ts

### Do
*   **Use Asymmetry:** Place the "Win %" display off-center to create visual interest.
*   **Data Density:** Use `body-sm` for secondary stats. High-end users want more data, not more whitespace.
*   **Color as Meaning:** Use `tertiary` (Orange) only for "High Risk" or "Live Now" indicators.

### Don’t
*   **No Rounded Corners > 0.75rem:** Keep the app feeling "sharp" and professional. Avoid "bubbly" buttons.
*   **No Pure Black:** Never use #000000. Use `surface` (#111318) to maintain the "ink-bleed" depth.
*   **No Solid Dividers:** If you feel the need to draw a line, increase the spacing by `Spacing 2` instead.