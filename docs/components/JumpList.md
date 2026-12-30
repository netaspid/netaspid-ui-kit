# JumpList

Quick transition. `onChange` reports the selected index in `i`.

```tsx
import { JumpList } from 'netaspid-ui-kit'

export const example = (
  <JumpList
    label={"Facilities"}
    options={["Calendar","Schedule","Places"]}
    onChange={state => console.log(state)}
  />
)
```
