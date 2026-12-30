# DevicePair

Connecting the device. `vals` holds the current input values.

```tsx
import { DevicePair } from 'netaspid-ui-kit'

export const example = (
  <DevicePair
    label={"Lamp"}
    options={["Search","Connection","Done"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
