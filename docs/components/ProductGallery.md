# ProductGallery

Merchandise gallery. `onChange` reports the local control state.

```tsx
import { ProductGallery } from 'netaspid-ui-kit'

export const example = (
  <ProductGallery
    label={"Set"}
    options={["lamp","sofa","bed"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
