# FirmwareQueue

Firmware line. `onChange` reports the local control state.

```tsx
import { FirmwareQueue } from 'netaspid-ui-kit'

export const example = (
  <FirmwareQueue
    label={"Updates"}
    options={["Fees","Controller","Module"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
