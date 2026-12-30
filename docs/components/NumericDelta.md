# NumericDelta

Differences in values. `onChange` reports the local control state.

```tsx
import { NumericDelta } from 'netaspid-ui-kit'

export const example = (
  <NumericDelta
    label={"Dynamics"}
    options={["3","9","16"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
