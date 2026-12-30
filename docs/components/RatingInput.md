# RatingInput

Estimation by stars. `onChange` reports the local control state.

```tsx
import { RatingInput } from 'netaspid-ui-kit'

export const example = (
  <RatingInput
    label={"Impression"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
