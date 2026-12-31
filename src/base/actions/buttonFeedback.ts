import type { ButtonProps } from './types'
import type { MouseEvent } from 'react'

function playButtonFeedback(event: MouseEvent<HTMLButtonElement>) {
  const button = event.currentTarget
  if (!button.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

  const style = getComputedStyle(button)
  const effect = style.getPropertyValue('--ui-motion-effect')
  const duration = parseFloat(style.getPropertyValue('--ui-feedback-duration'))
  if (!duration) return

  const options = { duration, easing: style.getPropertyValue('--ui-motion-standard') }
  if (effect === 'ripple') {
    const { left, top, width, height } = button.getBoundingClientRect()
    const x = event.detail ? event.clientX - left : width / 2
    const y = event.detail ? event.clientY - top : height / 2
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
    const circle = (r: number) => `circle(${r}px at ${x}px ${y}px)`
    button.animate(
      [
        { clipPath: circle(0), opacity: style.getPropertyValue('--ui-feedback-opacity') },
        { clipPath: circle(radius), opacity: 0 },
      ],
      { ...options, pseudoElement: '::after' },
    )
    return
  }

  const peak: Keyframe = { offset: 0.34 }
  if (effect === 'fade') {
    peak.opacity = style.getPropertyValue('--ui-feedback-opacity')
  } else {
    peak.transform = `scale(${style.getPropertyValue('--ui-feedback-pressed-scale')})`
    if (effect === 'glow') {
      peak.borderRadius = style.getPropertyValue('--ui-feedback-peak-radius')
      const opacity = Number(style.getPropertyValue('--ui-feedback-glow-opacity')) * 100
      peak.boxShadow = `0 0 var(--ui-feedback-blur) color-mix(in srgb, var(--ui-color-accent) ${opacity}%, transparent)`
    }
  }
  button.animate([{}, peak, {}], options)
}

export function buttonActivation(busy: boolean, onClick: ButtonProps['onClick']) {
  return function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (busy) {
      event.preventDefault()
      event.stopPropagation()
      return
    }

    playButtonFeedback(event)
    onClick?.(event)
  }
}
