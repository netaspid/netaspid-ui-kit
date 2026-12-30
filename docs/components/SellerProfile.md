# SellerProfile

Shop representative. `onChange` reports the selected index in `i`.

```tsx
import { SellerProfile } from 'netaspid-ui-kit'

export const example = (
  <SellerProfile
    label={"Support"}
    options={["Wadim Lee","Mira Snowy"]}
    onChange={state => console.log(state)}
  />
)
```
