# CountryPicker

Choice of country. `onChange` reports the selected index in `i`.

```tsx
import { CountryPicker } from 'netaspid-ui-kit'

export const example = (
  <CountryPicker
    label={"Country"}
    options={["Russia","Kazakhstan","Armenia","Serbia","Georgia"]}
    onChange={state => console.log(state)}
  />
)
```
