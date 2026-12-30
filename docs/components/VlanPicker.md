# VlanPicker

Network segment. `onChange` reports the selected index in `i`.

```tsx
import { VlanPicker } from 'netaspid-ui-kit'

export const example = (
  <VlanPicker
    label={"Segment"}
    options={["120 | Service","225 | Office","510 | Laboratory"]}
    onChange={state => console.log(state)}
  />
)
```
