# DashboardStudio

**Dashboard designer** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { DashboardStudio } from 'netaspid-ui-kit'

export const example = (
  <DashboardStudio
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`series?: { read: readonly number[], write: readonly number[] }` supplies the read and write series. Both arrays must have the same length and contain at least two finite numbers. Omitted series default to zeros. Some charts use only a portion of the series or only `read`.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

The initial scenario state includes `past: array`, `future: array`, `values: array`, `period: number`.

`onAction?(command: string)` receives the command identifier on activation. Examples include `period:0`, `zoomreset`, `undo`, `json`.

`onExport?(file: { name: string, content: string, type: string })` receives the filename, text and MIME type. The application saves the file.
