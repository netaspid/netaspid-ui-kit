# WatchList

Observation procedures. `onChange` reports the local control state.

```tsx
import { WatchList } from 'netaspid-ui-kit'

export const example = (
  <WatchList
    label={"In focus"}
    options={["API","Billing","Authorization"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
