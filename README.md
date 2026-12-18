# Dynamic Resolution (MakeCode Arcade)

A community extension starter project that combines:

- **Custom startup dimensions** through MakeCode Arcade's `userconfig` constants.
- **Runtime zoom controls** through the community `pxt-zoom` extension.

## Important limitation

MakeCode Arcade's actual screen width and height are compile-time/startup settings. They cannot be changed while a game is running. The runtime blocks in this package change the camera/view zoom instead; they do not change the number of pixels in the game framebuffer.

## Choose a startup resolution

Open `main.ts` and edit:

```ts
namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 320
    export const ARCADE_SCREEN_HEIGHT = 240
}
```

For example, use `256` and `240` for a 256x240 startup screen. Save and rebuild the game after changing these values. Larger dimensions may affect performance and may not work well on all hardware.

## Runtime blocks

The **Dynamic Resolution** toolbox category provides:

- `set view zoom to`
- `increase view zoom by`
- `decrease view zoom by`
- `reset view zoom`
- `current view zoom`

A zoom value of `1` is normal, `2` is twice as close, and `0.5` is zoomed out.

## Dependency

This project uses the community `pxt-zoom` extension for runtime view scaling:

https://github.com/kiwiphoenix364/pxt-zoom

The `pxt.json` declares it as a GitHub dependency. If MakeCode does not resolve the dependency automatically in your editor, add that extension separately from the Extensions menu.

## Import

After publishing this folder as a GitHub repository, add its repository URL in MakeCode Arcade:
1. Open a project.
2. Open **Extensions**.
3. Paste the GitHub repository URL.
