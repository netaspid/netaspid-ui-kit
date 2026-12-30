# BundleBuilder

Set. `onChange` reports the selected indices in `set`.

```tsx
import { BundleBuilder } from 'netaspid-ui-kit'

export const example = (
  <BundleBuilder
    label={"Set"}
    options={["Base","Cover","Belt"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
