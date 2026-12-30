# CustomerQuote

Author of review. `onChange` reports the selected index in `i`.

```tsx
import { CustomerQuote } from 'netaspid-ui-kit'

export const example = (
  <CustomerQuote
    label={"Clients"}
    options={["Mira Lee","Jan Serov","Ilya Fomin"]}
    onChange={state => console.log(state)}
  />
)
```
