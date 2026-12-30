# DurationInput

Duration. `vals` holds the current input values.

```tsx
import { DurationInput } from 'netaspid-ui-kit'

export const example = (
  <DurationInput
    label={"Time of session"}
    options={["45","min"]}
    onChange={state => console.log(state)}
  />
)
```
