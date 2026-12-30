# GlossarySearch

Dictionary of terms. `onChange` reports the selected index in `i`.

```tsx
import { GlossarySearch } from 'netaspid-ui-kit'

export const example = (
  <GlossarySearch
    label={"Concepts"}
    options={["Track","Rhythm","Contrast","Module"]}
    onChange={state => console.log(state)}
  />
)
```
