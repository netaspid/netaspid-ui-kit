# RangePreset

Ready intervals. `onChange` reports the local control state.

```tsx
import { RangePreset } from 'netaspid-ui-kit'

export const example = (
  <RangePreset
    label={"Period"}
    options={["Today","7 days","30 days","Year"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
