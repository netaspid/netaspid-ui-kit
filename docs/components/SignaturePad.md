# SignaturePad

Signed by hand. `onChange` reports the local control state.

```tsx
import { SignaturePad } from 'netaspid-ui-kit'

export const example = (
  <SignaturePad
    label={"Sketch"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
