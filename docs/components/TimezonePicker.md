# TimezonePicker

Time zone. `onChange` reports the selected index in `i`.

```tsx
import { TimezonePicker } from 'netaspid-ui-kit'

export const example = (
  <TimezonePicker
    label={"Meeting time"}
    options={["Moscow UTC+3","Samara UTC+4","Omsk UTC+6","Irkutsk UTC+8"]}
    onChange={state => console.log(state)}
  />
)
```
