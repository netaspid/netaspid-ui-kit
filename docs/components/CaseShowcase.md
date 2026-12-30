# CaseShowcase

Case cover. `onChange` reports the local control state.

```tsx
import { CaseShowcase } from 'netaspid-ui-kit'

export const example = (
  <CaseShowcase
    label={"New delivery route"}
    options={["truck"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
