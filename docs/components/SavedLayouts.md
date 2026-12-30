# SavedLayouts

Layout profiles. `onChange` reports the local control state.

```tsx
import { SavedLayouts } from 'netaspid-ui-kit'

export const example = (
  <SavedLayouts
    label={"Layout"}
    options={["List","Tiles","Lines"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
