# FacetPrice

Price filter. `vals` holds the current input values.

```tsx
import { FacetPrice } from 'netaspid-ui-kit'

export const example = (
  <FacetPrice
    label={"Budget"}
    options={["15","85"]}
    onChange={state => console.log(state)}
  />
)
```
