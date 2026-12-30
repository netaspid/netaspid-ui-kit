# UnsavedChanges

Unsaved changes. `onAction` reports the command. `x` tracks activation.

```tsx
import { UnsavedChanges } from 'netaspid-ui-kit'

export const example = (
  <UnsavedChanges
    label={"Close down the editor"}
    options={["edit"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
