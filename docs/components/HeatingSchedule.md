# HeatingSchedule

Heating mode. `onChange` reports the local control state.

```tsx
import { HeatingSchedule } from 'netaspid-ui-kit'

export const example = (
  <HeatingSchedule
    label={"Start"}
    options={["6:30","8:00","10:00","12:30"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
