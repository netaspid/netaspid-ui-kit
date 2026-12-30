# TagInput

Labeling. `vals` holds the current input values.

```tsx
import { TagInput } from 'netaspid-ui-kit'

export const example = (
  <TagInput
    label={"Specialization"}
    options={["UX","UI","Analytics"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
