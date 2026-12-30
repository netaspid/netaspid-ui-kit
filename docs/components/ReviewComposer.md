# ReviewComposer

Order evaluation. `onChange` reports the local control state.

```tsx
import { ReviewComposer } from 'netaspid-ui-kit'

export const example = (
  <ReviewComposer
    label={"Your grade"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
