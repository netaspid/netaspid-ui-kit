# UnitInput

Size by unit. `vals` holds the current input values.

```tsx
import { UnitInput } from 'netaspid-ui-kit'

export const example = (
  <UnitInput
    label={"Massa"}
    options={["85","kilogram"]}
    onChange={state => console.log(state)}
  />
)
```
