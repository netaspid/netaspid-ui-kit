# Dimmer

Brightness of the lamp. `vals` holds the current input values.

```tsx
import { Dimmer } from 'netaspid-ui-kit'

export const example = (
  <Dimmer
    label={"Torsher"}
    options={["72","%"]}
    onChange={state => console.log(state)}
  />
)
```
