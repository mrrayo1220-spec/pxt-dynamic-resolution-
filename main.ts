// Dynamic Resolution for MakeCode Arcade
//
// IMPORTANT:
// Arcade's true screen dimensions are fixed when the game starts.
// Change these two constants to choose your startup resolution.
// Runtime controls below change zoom, NOT the native pixel resolution.

namespace userconfig {
    // Change these values to your preferred startup resolution.
    export const ARCADE_SCREEN_WIDTH = 320
    export const ARCADE_SCREEN_HEIGHT = 240
}

//% color="#5B6EE1" weight=100 icon="\uf108"
namespace DynamicResolution {
    let currentZoom = 1
    const MIN_ZOOM = 0.25
    const MAX_ZOOM = 4
    const DEFAULT_STEP = 0.25

    /**
     * Set the zoom level. 1 = normal, 2 = twice as close, 0.5 = zoomed out.
     * This changes the view scale during gameplay, not the actual resolution.
     */
    //% block="set view zoom to $scale"
    //% scale.min=0.25 scale.max=4 scale.defl=1
    //% group="Zoom"
    export function setZoom(scale: number): void {
        currentZoom = Math.constrain(scale, MIN_ZOOM, MAX_ZOOM)
        Zoom.SetZoomFilter(currentZoom, Mode.Center, 150)
    }

    /**
     * Increase the zoom by an optional amount.
     */
    //% block="increase view zoom by $amount"
    //% amount.min=0.05 amount.max=2 amount.defl=0.25
    //% group="Zoom"
    export function increaseZoom(amount: number = DEFAULT_STEP): void {
        setZoom(currentZoom + Math.abs(amount))
    }

    /**
     * Decrease the zoom by an optional amount.
     */
    //% block="decrease view zoom by $amount"
    //% amount.min=0.05 amount.max=2 amount.defl=0.25
    //% group="Zoom"
    export function decreaseZoom(amount: number = DEFAULT_STEP): void {
        setZoom(currentZoom - Math.abs(amount))
    }

    /**
     * Restore the normal view scale.
     */
    //% block="reset view zoom"
    //% group="Zoom"
    export function resetZoom(): void {
        setZoom(1)
    }

    /**
     * Return the current zoom multiplier.
     */
    //% block="current view zoom"
    //% group="Zoom"
    export function getZoom(): number {
        return currentZoom
    }
}
