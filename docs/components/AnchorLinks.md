# AnchorLinks

Anchor references. `onChange` reports the local control state.

```tsx
import { AnchorLinks } from 'netaspid-ui-kit'

export const example = (
  <AnchorLinks
    label={"Navigation"}
    options={["Review","Details","References"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
