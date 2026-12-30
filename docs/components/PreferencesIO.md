# PreferencesIO

**Profile settings** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { PreferencesIO } from 'netaspid-ui-kit'

export const example = (
  <PreferencesIO
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Use the optional handlers to respond to interactions.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

This component stores its state in the DOM. By default, `onChange` returns an empty object even when the displayed value changes.

`onAction?(command: string)` receives the command identifier on activation. Examples include `prefSave`.

`onExport?(file: { name: string, content: string, type: string })` receives the filename, text and MIME type. The application saves the file.
