# StepMarker

Position marker. `onChange` reports the local control state.

```tsx
import { StepMarker } from 'netaspid-ui-kit'

export const example = (
  <StepMarker
    label={"Phase"}
    options={["A","B","C"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
