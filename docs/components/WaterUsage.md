# WaterUsage

Water consumption. `onChange` reports the local control state.

```tsx
import { WaterUsage } from 'netaspid-ui-kit'

export const example = (
  <WaterUsage
    label={"A month"}
    options={["Kitchen","Bathroom","Garden"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
