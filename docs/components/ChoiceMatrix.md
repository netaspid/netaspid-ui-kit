# ChoiceMatrix

Cell coordinates. `onChange` reports the local control state.

```tsx
import { ChoiceMatrix } from 'netaspid-ui-kit'

export const example = (
  <ChoiceMatrix
    label={"Zone"}
    options={["grid"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
