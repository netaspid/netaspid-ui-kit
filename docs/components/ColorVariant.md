# ColorVariant

Colour of goods. `onChange` reports the local control state.

```tsx
import { ColorVariant } from 'netaspid-ui-kit'

export const example = (
  <ColorVariant
    label={"Coverage"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
