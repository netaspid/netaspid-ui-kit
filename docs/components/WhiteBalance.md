# WhiteBalance

Warmth of light. `vals` holds the current input values.

```tsx
import { WhiteBalance } from 'netaspid-ui-kit'

export const example = (
  <WhiteBalance
    label={"Lamp"}
    options={["45","%"]}
    onChange={state => console.log(state)}
  />
)
```
