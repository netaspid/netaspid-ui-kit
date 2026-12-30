# RuleGraph

Visual graph of rules. `onChange` reports the local control state.

```tsx
import { RuleGraph } from 'netaspid-ui-kit'

export const example = (
  <RuleGraph
    label={"Rules"}
    options={["flow"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
