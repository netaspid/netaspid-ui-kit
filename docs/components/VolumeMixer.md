# VolumeMixer

Micksher. `onChange` reports the local control state.

```tsx
import { VolumeMixer } from 'netaspid-ui-kit'

export const example = (
  <VolumeMixer
    label={"Exits"}
    options={["Storage system","Calls","Media"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
