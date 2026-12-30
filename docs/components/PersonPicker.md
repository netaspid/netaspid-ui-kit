# PersonPicker

Selection of staff. `onChange` reports the selected index in `i`.

```tsx
import { PersonPicker } from 'netaspid-ui-kit'

export const example = (
  <PersonPicker
    label={"Responsible"}
    options={["Anna Belova","Mira Lee","Ilya Mironov","Lev Orlov"]}
    onChange={state => console.log(state)}
  />
)
```
