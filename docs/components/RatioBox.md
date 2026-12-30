# RatioBox

Container of proportions. `onChange` reports the local control state.

```tsx
import { RatioBox } from 'netaspid-ui-kit'

export const example = (
  <RatioBox
    label={"Cover"}
    options={["16∶9","4∶3","1∶1"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
