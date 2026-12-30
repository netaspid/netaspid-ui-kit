# OfferTimer

Time limit for the proposal. `vals` holds the current input values.

```tsx
import { OfferTimer } from 'netaspid-ui-kit'

export const example = (
  <OfferTimer
    label={"There’s time left"}
    options={["68","%"]}
    onChange={state => console.log(state)}
  />
)
```
