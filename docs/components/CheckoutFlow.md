# CheckoutFlow

Checkout. Set `promotion` with a code and discount percentage. `onChange` reports quantity, delivery, discount and order step. Handle the `order` command in the application.

```tsx
import { CheckoutFlow } from 'netaspid-ui-kit'

export const example = (
  <CheckoutFlow
    promotion={{ code: 'WELCOME', percent: 10 }}
    initialState={{ qty: 2 }}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
