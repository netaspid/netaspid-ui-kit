# SmartAttributes

Disc readings. `onChange` reports the local control state.

```tsx
import { SmartAttributes } from 'netaspid-ui-kit'

export const example = (
  <SmartAttributes
    label={"Resource"}
    options={["Depreciation","Mistakes","Temperature"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
