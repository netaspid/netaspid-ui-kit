# HomeModes

House modes. `onChange` reports the selected index in `i`.

```tsx
import { HomeModes } from 'netaspid-ui-kit'

export const example = (
  <HomeModes
    label={"Scene"}
    options={["Home","Gone","Sleep"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
