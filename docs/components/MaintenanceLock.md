# MaintenanceLock

Mode of service. `onAction` reports the command. `x` tracks activation.

```tsx
import { MaintenanceLock } from 'netaspid-ui-kit'

export const example = (
  <MaintenanceLock
    label={"Go to the service"}
    options={["maintenance"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
