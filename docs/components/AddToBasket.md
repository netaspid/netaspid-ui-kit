# AddToBasket

Addition to the basket. `onChange` reports the quantity in `q`.

```tsx
import { AddToBasket } from 'netaspid-ui-kit'

export const example = (
  <AddToBasket
    label={"In the basket"}
    options={["cart"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
