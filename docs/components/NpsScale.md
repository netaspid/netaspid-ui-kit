# NpsScale

Scale of recommendation. `onChange` reports the local control state.

```tsx
import { NpsScale } from 'netaspid-ui-kit'

export const example = (
  <NpsScale
    label={"Readiness to recommend"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
