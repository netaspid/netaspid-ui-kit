# Field

A label and control with optional hint or error. Match the field ID to the child control ID.

```tsx
import { Field } from 'netaspid-ui-kit'

export const example = <Field label="Title:" id="title" hint="Do 40 symbolism">
  <input id="title" maxLength={40} aria-describedby="title-hint" />
</Field>
```
