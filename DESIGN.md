# Design notes

What to keep when you change the look of the page. The values live at the top of `docs/assets/styles.css`.

The page is drawn like a sheet from an architect's set: a grey frame, a white sheet with a thin line around it, and the cover page as the title block of the drawing, with the coverage where a drawing carries its number.

## Colour

| Use | Value |
|---|---|
| Frame | `#e4e8ec` |
| Sheet and cells | `#ffffff` |
| Text, filled marks and bars | `#1b2430` |
| Secondary text | `#5b6670` |
| Lines | `#c9d0d6`, lighter between rows `#dde2e7` |
| Open items | `#b3261e` |

Red is for the non-compliant mark and for the number of a control that is still open. It is not used on headings, buttons or bars.

## Status marks

A status is told by the shape of its square before its colour: an outline for not assessed, filled for compliant, filled red for non-compliant, half filled for not applicable, hatched for an exception and dotted for inherited. A new status gets a new shape first.

## Type and spacing

- Readex Pro for Arabic and Latin, with the digits of IBM Plex Sans so that columns of numbers line up.
- Sizes: 12, 13, 15, 18, 22, 28 and 36 pixels. 36 is kept for the coverage.
- Arabic lines are set at 1.75 and English at 1.5. Arabic letters are never spaced apart or pulled together.
- Spacing: 4, 8, 12, 16, 20, 24, 32 and 40 pixels.
- Square corners, lines of one pixel, controls 38 pixels high. No shadows and no gradients.

## Layout

- The sidebar holds the choice of checklist, the views and the coverage. Under 900 pixels it becomes a menu, and the coverage moves under the header.
- A count is written with its total, such as 12 of 147, and its percentage stands in a column of its own.
- Changing a status changes its row in place, so the list does not move under the reader.
- Printing gives the cover page and the score, with every label in both languages.
