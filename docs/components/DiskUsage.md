# DiskUsage

Filling the disk. `onChange` reports the local control state.

```tsx
import { DiskUsage } from 'netaspid-ui-kit'

export const example = (
  <DiskUsage
    label={"Disc"}
    options={["Annexes","Data","Available"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
