# CitySuggest

Cities’ clues. `onChange` reports the selected index in `i`.

```tsx
import { CitySuggest } from 'netaspid-ui-kit'

export const example = (
  <CitySuggest
    label={"City"}
    options={["Lipetsk","Moscow","Kazan","Tula","St. Petersburg"]}
    onChange={state => console.log(state)}
  />
)
```
