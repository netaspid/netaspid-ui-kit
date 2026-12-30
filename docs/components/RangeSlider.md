# RangeSlider

Two limiters. `vals` holds the current input values.

```tsx
import { RangeSlider } from 'netaspid-ui-kit'

export const example = (
  <RangeSlider
    label={"Cost"}
    options={["20","72"]}
    onChange={state => console.log(state)}
  />
)
```
