# DocumentReview

**Editing and harmonization** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { DocumentReview } from 'netaspid-ui-kit'

export const example = (
  <DocumentReview
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

The initial scenario state includes `id: number`, `done: array`, `notes: array`, `approved: boolean`, `drafts: array`.

`onAction?(command: string)` receives the command identifier on activation. Examples include `approveL`, `section:0`, `resolve`.
