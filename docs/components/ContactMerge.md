# ContactMerge

Consolidation. `onChange` reports the local control state.

```tsx
import { ContactMerge } from 'netaspid-ui-kit'

export const example = (
  <ContactMerge
    label={"Company"}
    options={["Lighthouse","Lighthouse Plus"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
