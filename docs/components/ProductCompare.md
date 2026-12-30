# ProductCompare

Differences in options. `onChange` reports the local control state.

```tsx
import { ProductCompare } from 'netaspid-ui-kit'

export const example = (
  <ProductCompare
    label={"Power"}
    options={["12 Tue","18 Tue"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
