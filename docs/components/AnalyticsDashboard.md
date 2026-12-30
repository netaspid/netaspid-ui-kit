# AnalyticsDashboard

**Analytics** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { AnalyticsDashboard } from 'netaspid-ui-kit'

export const example = (
  <AnalyticsDashboard
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`series?: { read: readonly number[], write: readonly number[] }` supplies the read and write series. Both arrays must have the same length and contain at least two finite numbers. Omitted series default to zeros. Some charts use only a portion of the series or only `read`.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

This component stores its state in the DOM. By default, `onChange` returns an empty object even when the displayed value changes.

`onAction?(command: string)` receives the command identifier on activation. Examples include `series`, `unzoom`.
