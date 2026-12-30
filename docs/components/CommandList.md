# CommandList

List of teams. `onChange` reports the selected index in `i`.

```tsx
import { CommandList } from 'netaspid-ui-kit'

export const example = (
  <CommandList
    label={"Palitra"}
    options={["Create","Rename","Close","Export"]}
    onChange={state => console.log(state)}
  />
)
```
