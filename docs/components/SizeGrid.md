# SizeGrid

Size availability. `onChange` reports the local control state.

```tsx
import { SizeGrid } from 'netaspid-ui-kit'

export const example = (
  <SizeGrid
    label={"Size"}
    options={["XS","S","M","L","XL"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
