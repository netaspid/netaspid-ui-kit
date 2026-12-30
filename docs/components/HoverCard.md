# HoverCard

Pointing card. `onChange` reports the selected index in `i`.

```tsx
import { HoverCard } from 'netaspid-ui-kit'

export const example = (
  <HoverCard
    label={"Profile"}
    options={["Lev Orlov","Anna Belova"]}
    onChange={state => console.log(state)}
  />
)
```
