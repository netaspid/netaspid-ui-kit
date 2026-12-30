# Field

Wrap a control with a required label and an optional hint or error. Pass the same ID to Field and the child control to associate the label. With no child, Field renders an input with a generated ID. Attach input events to the control.

[Props and types](../../src/Field.tsx)

## Usage

```tsx
import { Field } from 'netaspid-ui-kit'

export const example = <Field label="Title:" id="title" hint="Do 40 symbolism">
  <input id="title" maxLength={40} aria-describedby="title-hint" />
</Field>
```
