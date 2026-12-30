# YearPicker

Year of report. `onChange` reports the local control state.

```tsx
import { YearPicker } from 'netaspid-ui-kit'

export const example = (
  <YearPicker
    label={"Fiscal year"}
    options={["2024","2025","2026","2027","2028"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
