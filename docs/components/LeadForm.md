# LeadForm

**Form of application** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { LeadForm } from 'netaspid-ui-kit'

export const example = (
  <LeadForm
    onChange={state => console.log(state)}
  />
)
```

## Props

Use the optional handlers to respond to interactions.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

After form confirmation, `onChange` receives the `email: string` field. The application sends the data.
