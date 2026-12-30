# AvailabilityGrid

Availability grid. `onChange` reports the local control state.

```tsx
import { AvailabilityGrid } from 'netaspid-ui-kit'

export const example = (
  <AvailabilityGrid
    label={"Workplaces"}
    options={["user"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
