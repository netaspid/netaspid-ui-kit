# NetworkChooser

Available networks. `onChange` reports the selected index in `i`.

```tsx
import { NetworkChooser } from 'netaspid-ui-kit'

export const example = (
  <NetworkChooser
    label={"Wi-Fi"}
    options={["Studio","Guest","Mobile"]}
    onChange={state => console.log(state)}
  />
)
```
