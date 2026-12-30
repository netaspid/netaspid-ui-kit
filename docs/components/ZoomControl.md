# ZoomControl

Scale of the canvas. `vals` holds the current input values.

```tsx
import { ZoomControl } from 'netaspid-ui-kit'

export const example = (
  <ZoomControl
    label={"Size"}
    options={["75","%"]}
    onChange={state => console.log(state)}
  />
)
```
