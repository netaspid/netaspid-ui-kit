# RackElevation

Stack pattern. `onChange` reports the local control state.

```tsx
import { RackElevation } from 'netaspid-ui-kit'

export const example = (
  <RackElevation
    label={"Stand A8"}
    options={["server","server","network","ups"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
