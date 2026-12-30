# VisuallyHidden

Available signature. `onChange` reports the local control state.

```tsx
import { VisuallyHidden } from 'netaspid-ui-kit'

export const example = (
  <VisuallyHidden
    label={"Open the archives"}
    options={["archive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
