# LeadSource

Lead sources. `onChange` reports the local control state.

```tsx
import { LeadSource } from 'netaspid-ui-kit'

export const example = (
  <LeadSource
    label={"Marketing"}
    options={["Website","Meetings","Advertising"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
