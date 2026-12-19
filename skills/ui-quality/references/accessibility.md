# Accessibility

## By component

| Component | Needs |
| --- | --- |
| Icon button | An accessible name. The icon itself is hidden from assistive technology |
| Link or button | A link goes somewhere, a button does something |
| Dialog | Focus moves in, stays in, and returns. Escape closes it. It has a title |
| Menu, tabs, combobox | The keyboard pattern from the ARIA Authoring Practices, or a tested library |
| Form error | Text tied to the field with `aria-describedby`, and `aria-invalid` |
| Toast or live result | A polite live region. Never the only place for something important |
| Table | Real `th` with scope. Sort state announced |
| Image | Text that gives its meaning, or an empty `alt` if decorative |
| Canvas, chart | A text or table alternative |
| Drag and drop | Another way to do the same with keyboard and single clicks |

## WCAG 2.2 points that are often missed

- Focus is not hidden behind sticky headers or bars (2.4.11).
- Targets are at least 24 by 24 CSS pixels, or have enough space around them (2.5.8).
- Information already given is not asked for again in the same process (3.3.7).
- Sign-in does not depend on memory or a puzzle without an alternative (3.3.8).

## Manual pass

1. Unplug the mouse. Finish the main task.
2. Zoom to 200%. Finish it again.
3. Listen with a screen reader (NVDA on Windows, VoiceOver on macOS): names, roles, errors.
4. Turn on reduced motion, and forced colors on Windows.

No ARIA is better than wrong ARIA.

## Sources

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
