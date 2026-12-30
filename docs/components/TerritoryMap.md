# TerritoryMap

Sales zones. `onChange` reports the local control state.

```tsx
import { TerritoryMap } from 'netaspid-ui-kit'

export const example = (
  <TerritoryMap
    label={"Region"}
    options={["Centre","North","East"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
