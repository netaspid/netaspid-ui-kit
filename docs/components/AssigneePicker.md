# AssigneePicker

Executive. `onChange` reports the selected index in `i`.

```tsx
import { AssigneePicker } from 'netaspid-ui-kit'

export const example = (
  <AssigneePicker
    label={"The challenge"}
    options={["Ilya Mironov","Anna Belova","Lev Orlov"]}
    onChange={state => console.log(state)}
  />
)
```
