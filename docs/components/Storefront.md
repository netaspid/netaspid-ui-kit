# Storefront

**Showcase and basket** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { Storefront } from 'netaspid-ui-kit'

export const example = (
  <Storefront
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

The initial scenario state includes `type: number`, `cart: array`.

`onAction?(command: string)` receives the command identifier on activation. Examples include `type:0`, `add:0`, `subtract:0`, `download`.

`onExport?(file: { name: string, content: string, type: string })` receives the filename, text and MIME type. The application saves the file.
