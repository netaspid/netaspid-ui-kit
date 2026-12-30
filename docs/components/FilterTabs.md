# FilterTabs

Section filters. `onChange` reports the selected index in `i`.

```tsx
import { FilterTabs } from 'netaspid-ui-kit'

export const example = (
  <FilterTabs
    label={"Show me"}
    options={["All","Current","Archive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
