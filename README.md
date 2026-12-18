# Dynamic Resolution v0.2.0

This prototype adds numeric MakeCode Arcade blocks:

- `set virtual resolution width [number] height [number]`
- `virtual screen width`
- `virtual screen height`
- `reset virtual resolution`

## Important limitation

These blocks store virtual width and height values. They do **not** change MakeCode Arcade's native 160x120 framebuffer, and they do not automatically resize sprites, tilemaps, or the built-in renderer. A full custom rendering system would be needed to draw a genuinely different-sized virtual screen.

## Install as a GitHub extension

1. Upload `pxt.json`, `main.ts`, and `README.md` to the root of a public GitHub repository.
2. In MakeCode Arcade, open **Extensions**.
3. Paste the repository URL.

## Example

```ts
DynamicResolution.setVirtualResolution(800, 600)
game.splash(
    "Virtual width: " + DynamicResolution.getVirtualWidth(),
    "Virtual height: " + DynamicResolution.getVirtualHeight()
)
```

This stores arbitrary numeric values; it does not change the actual game framebuffer.
