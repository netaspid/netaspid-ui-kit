# WeekdayPicker

Days of the week. `onChange` reports the selected indices in `set`.

```tsx
import { WeekdayPicker } from 'netaspid-ui-kit'

export const example = (
  <WeekdayPicker
    label={"Schedule"}
    options={["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
