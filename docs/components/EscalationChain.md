# EscalationChain

Escalation. `onChange` reports the local control state.

```tsx
import { EscalationChain } from 'netaspid-ui-kit'

export const example = (
  <EscalationChain
    label={"Shift duty"}
    options={["L1","L2","L3"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
