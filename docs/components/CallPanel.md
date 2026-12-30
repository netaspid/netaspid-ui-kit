# CallPanel

Call panel. `onChange` reports the selected index in `i`.

```tsx
import { CallPanel } from 'netaspid-ui-kit'

export const example = (
  <CallPanel
    label={"Contact"}
    options={["Oleg Belov","Mira Lee","Jan Serov"]}
    onChange={state => console.log(state)}
  />
)
```
