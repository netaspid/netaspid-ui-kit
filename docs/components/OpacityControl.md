# OpacityControl

Layer transparency. `vals` holds the current input values.

```tsx
import { OpacityControl } from 'netaspid-ui-kit'

export const example = (
  <OpacityControl
    label={"Visibility"}
    options={["65","%"]}
    onChange={state => console.log(state)}
  />
)
```
