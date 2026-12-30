# Combobox

Search field of choice. Pass a label and ordered options. `onChange` reports the selected index in `state.i`.

```tsx
import { Combobox } from 'netaspid-ui-kit'

export const example = (
  <Combobox
    label={"Project"}
    options={["Sphere","Lighthouse","Vertical","Quartz"]}
    onChange={state => console.log(state)}
  />
)
```
