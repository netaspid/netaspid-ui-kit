# SearchableMultiSelect

Search and a few meanings. `onChange` reports the selected indices in `set`.

```tsx
import { SearchableMultiSelect } from 'netaspid-ui-kit'

export const example = (
  <SearchableMultiSelect
    label={"Labels"}
    options={["Office","Home","Team","Media"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
