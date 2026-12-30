# PromoCode

Promo code. Set `promotion` with a code and percentage. Submission reports `promo` and `bad` in `onChange`.

```tsx
import { PromoCode } from 'netaspid-ui-kit'

export const example = (
  <PromoCode
    promotion={{ code: 'WELCOME', percent: 10 }}
    onChange={state => console.log(state)}
  />
)
```
