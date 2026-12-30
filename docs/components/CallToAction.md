# CallToAction

**Call to action** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { CallToAction } from 'netaspid-ui-kit'

export const example = (
  <CallToAction
    onNavigate={target => console.log(target)}
  />
)
```

## Props

Use the optional handlers to respond to interactions.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

This component stores its state in the DOM. By default, `onChange` returns an empty object even when the displayed value changes.

`onNavigate?(target: string)` receives an internal link target without the leading hash, such as `item-LaunchPage`. The application handles navigation.
