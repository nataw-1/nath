# Pending Kinetic Center Build integration

## Saved component requirements

Source: [SmoothUI Kinetic Center Build](https://smoothui.dev/docs/components/kinetic-center-build)

The component should build a phrase word by word from right to left, reflowing as words arrive and animating the group toward center. Words should enter with a soft blur and exit cleanly. It must respect `prefers-reduced-motion`, show the full phrase and swap instantly when reduced motion is enabled, and announce the current phrase through `aria-live="polite"`.

## Installation references

- `npx shadcn@latest add @smoothui/kinetic-center-build`
- `npx smoothui-cli add kinetic-center-build`

## Confirmed placement

Use the component for the Home page’s Selected Work heading, replacing the static “Ideas, made tangible.” heading with the two factual phrases already present in that section’s copy. Keep the hero’s existing Anime.js headline animation unchanged.
