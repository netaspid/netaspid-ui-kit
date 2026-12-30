# ProductZoom

Area of increase. `onChange` reports the local control state.

```tsx
import { ProductZoom } from 'netaspid-ui-kit'

export const example = (
  <ProductZoom
    label={"Fragment"}
    options={["1∶1","3∶2","4∶3"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
