# CatalogSort

Sorting of extradition. `onChange` reports the selected index in `i`.

```tsx
import { CatalogSort } from 'netaspid-ui-kit'

export const example = (
  <CatalogSort
    label={"All right"}
    options={["Ranked","It’s cheaper first","Novelty"]}
    onChange={state => console.log(state)}
  />
)
```
