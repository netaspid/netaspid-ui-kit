# LoyaltyWallet

Bonus bill. `onChange` reports the local control state.

```tsx
import { LoyaltyWallet } from 'netaspid-ui-kit'

export const example = (
  <LoyaltyWallet
    label={"Balls"}
    options={["Available","Accrued","Write off"]}
    onChange={state => console.log(state)}
  />
)
```
