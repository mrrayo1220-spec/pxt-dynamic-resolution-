// Dynamic Resolution v0.2.0
//
// This version accepts custom numeric width and height at runtime.
// IMPORTANT: These are virtual-resolution settings only.
// MakeCode Arcade's native framebuffer remains fixed at 160x120.
// This does not change the native framebuffer or automatically resize
// built-in sprites, tilemaps, or effects.

namespace DynamicResolution {
    let virtualWidth = 160
    let virtualHeight = 120

    /**
     * Store a custom virtual width and height.
     */
    //% block="set virtual resolution width $width height $height"
    //% width.defl=320 width.min=1
    //% height.defl=240 height.min=1
    //% blockId=dynamicresolution_set_virtual_resolution
    //% weight=100
    export function setVirtualResolution(width: number, height: number): void {
        virtualWidth = Math.max(1, Math.floor(width))
        virtualHeight = Math.max(1, Math.floor(height))
    }

    /**
     * Return the configured virtual width.
     */
    //% block="virtual screen width"
    //% blockId=dynamicresolution_virtual_width
    //% weight=90
    export function getVirtualWidth(): number {
        return virtualWidth
    }

    /**
     * Return the configured virtual height.
     */
    //% block="virtual screen height"
    //% blockId=dynamicresolution_virtual_height
    //% weight=80
    export function getVirtualHeight(): number {
        return virtualHeight
    }

    /**
     * Reset virtual dimensions to Arcade's standard dimensions.
     */
    //% block="reset virtual resolution"
    //% blockId=dynamicresolution_reset_virtual_resolution
    //% weight=70
    export function resetVirtualResolution(): void {
        virtualWidth = 160
        virtualHeight = 120
    }
}
