# TimeSlots

Time slots. `onChange` reports the local control state.

```tsx
import { TimeSlots } from 'netaspid-ui-kit'

export const example = (
  <TimeSlots
    label={"Meeting"}
    options={["10:00","10:30","11:00","13:00","14:30","15:30"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
