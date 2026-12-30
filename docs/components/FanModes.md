# FanModes

Extract. `onChange` reports the selected index in `i`.

```tsx
import { FanModes } from 'netaspid-ui-kit'

export const example = (
  <FanModes
    label={"Speed"}
    options={["Quietly","Norma","Turbo"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
