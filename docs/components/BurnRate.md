# BurnRate

Budget expenditure speed. `onChange` reports the local control state.

```tsx
import { BurnRate } from 'netaspid-ui-kit'

export const example = (
  <BurnRate
    label={"Multiplier"}
    options={["9","×"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
