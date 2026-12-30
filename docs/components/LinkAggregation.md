# LinkAggregation

Line aggregation. `onChange` reports the local control state.

```tsx
import { LinkAggregation } from 'netaspid-ui-kit'

export const example = (
  <LinkAggregation
    label={"Canal"}
    options={["Line A","Line B"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
