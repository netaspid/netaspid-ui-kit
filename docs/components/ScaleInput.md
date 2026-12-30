# ScaleInput

Input on a scale. `vals` holds the current input values.

```tsx
import { ScaleInput } from 'netaspid-ui-kit'

export const example = (
  <ScaleInput
    label={"Coefficient"}
    options={["20","%"]}
    onChange={state => console.log(state)}
  />
)
```
