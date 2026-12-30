# ScrollSpy

Section tracking. `onChange` reports the local control state.

```tsx
import { ScrollSpy } from 'netaspid-ui-kit'

export const example = (
  <ScrollSpy
    label={"Contents"}
    options={["Start","Examples","Outcome"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
