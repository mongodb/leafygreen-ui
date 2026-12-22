---
'@leafygreen-ui/popover': minor
'@leafygreen-ui/tooltip': minor
'@leafygreen-ui/guide-cue': minor
---

Adds `shouldFlip` prop (default `true`) to `Popover`, `Tooltip`, and `GuideCue`. When set to `false`, the `flip` positioning middleware is disabled so the element stays at its provided `align`/`justify` placement instead of flipping to stay in view (e.g. while scrolling). In this case, the element is also no longer shrunk to fit the available space; only `maxHeight`/`maxWidth` are applied.
