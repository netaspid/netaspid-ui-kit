import { useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'

/** The browser top layer avoids clipping inside scrolling and modal containers. */
export function usePanelPosition(
  anchor: RefObject<HTMLElement | null>,
  popover: 'auto' | 'manual',
  minWidth?: number,
) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<CSSProperties>()
  useLayoutEffect(() => {
    const panel = ref.current
    const trigger = anchor.current
    if (!panel || !trigger) return
    panel.showPopover?.()
    function position() {
      if (!panel || !trigger) return
      const box = trigger.getBoundingClientRect()
      const width =
        minWidth === undefined ? undefined : Math.min(window.innerWidth - 24, Math.max(minWidth, box.width))
      const left = Math.max(12, Math.min(box.left, window.innerWidth - (width ?? panel.offsetWidth) - 12))
      const top =
        box.bottom + panel.offsetHeight + 8 < window.innerHeight
          ? box.bottom + 6
          : Math.max(8, box.top - panel.offsetHeight - 6)
      setStyle((previous) =>
        previous?.left === left && previous.top === top && previous.width === width
          ? previous
          : { left, top, width },
      )
    }
    position()
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(position)
    resize?.observe(panel)
    resize?.observe(trigger)
    window.addEventListener('scroll', position, true)
    window.addEventListener('resize', position)
    return () => {
      resize?.disconnect()
      window.removeEventListener('scroll', position, true)
      window.removeEventListener('resize', position)
    }
  }, [anchor, minWidth])
  const supported =
    typeof HTMLElement !== 'undefined' && typeof HTMLElement.prototype.showPopover === 'function'
  return { ref, style, popover: supported ? popover : undefined }
}
