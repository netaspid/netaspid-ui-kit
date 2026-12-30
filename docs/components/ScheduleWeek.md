# ScheduleWeek

Weekly regime. `onChange` reports the selected indices in `set`.

```tsx
import { ScheduleWeek } from 'netaspid-ui-kit'

export const example = (
  <ScheduleWeek
    label={"Watering"}
    options={["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
