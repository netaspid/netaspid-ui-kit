# IconWell

Sign container. `onChange` reports the local control state.

```tsx
import { IconWell } from 'netaspid-ui-kit'

export const example = (
  <IconWell
    label={"Marker"}
    options={["flag","star","pin","heart"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
