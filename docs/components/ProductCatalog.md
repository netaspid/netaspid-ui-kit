# ProductCatalog

Shop catalogue. `onChange` reports the local control state.

```tsx
import { ProductCatalog } from 'netaspid-ui-kit'

export const example = (
  <ProductCatalog
    label={"Design of the house"}
    options={["lamp","sofa","bed"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
