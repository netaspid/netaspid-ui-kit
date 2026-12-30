# MegaMenu

**Megamenu** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { MegaMenu } from 'netaspid-ui-kit'

export const example = (
  <MegaMenu
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Use the optional handlers to respond to interactions.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

This component stores its state in the DOM. By default, `onChange` returns an empty object even when the displayed value changes.

`onAction?(command: string)` receives the command identifier on activation. Examples include `1`.

`onNavigate?(target: string)` receives an internal link target without the leading hash, such as `item-KnowledgeSite`. The application handles navigation.
