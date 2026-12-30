# ConsentCenter

Consent centre. `onChange` reports the selected indices in `set`.

```tsx
import { ConsentCenter } from 'netaspid-ui-kit'

export const example = (
  <ConsentCenter
    label={"Parameters"}
    options={["Settings","Analytics","Advertising"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
