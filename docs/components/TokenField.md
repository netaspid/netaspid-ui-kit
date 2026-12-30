# TokenField

Value line. `vals` holds the current input values.

```tsx
import { TokenField } from 'netaspid-ui-kit'

export const example = (
  <TokenField
    label={"Categories"}
    options={["Type","Mark"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
