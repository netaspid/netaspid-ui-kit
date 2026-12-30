# ShapeSample

Corner shape. `onChange` reports the local control state.

```tsx
import { ShapeSample } from 'netaspid-ui-kit'

export const example = (
  <ShapeSample
    label={"Card"}
    options={["4","12","24"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
