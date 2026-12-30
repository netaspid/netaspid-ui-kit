# IncidentSeverity

Criticism. `onChange` reports the selected index in `i`.

```tsx
import { IncidentSeverity } from 'netaspid-ui-kit'

export const example = (
  <IncidentSeverity
    label={"Priority"}
    options={["P1","P2","P3","P4"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
