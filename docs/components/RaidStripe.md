# RaidStripe

Layout of the strip. `onChange` reports the local control state.

```tsx
import { RaidStripe } from 'netaspid-ui-kit'

export const example = (
  <RaidStripe
    label={"RAID 6"}
    options={["drive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
