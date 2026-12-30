# MonthPicker

Choice of the month. `onChange` reports the local control state.

```tsx
import { MonthPicker } from 'netaspid-ui-kit'

export const example = (
  <MonthPicker
    label={"Start of the season"}
    options={["January","February","March","April","May","June"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
