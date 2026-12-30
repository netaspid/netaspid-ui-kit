# SlaClock

Application timer. `onChange` reports the local control state.

```tsx
import { SlaClock } from 'netaspid-ui-kit'

export const example = (
  <SlaClock
    label={"Before I answer"}
    options={["24","min"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
