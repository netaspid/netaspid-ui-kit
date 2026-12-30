# BrandLockup

Product mark. `onChange` reports the local control state.

```tsx
import { BrandLockup } from 'netaspid-ui-kit'

export const example = (
  <BrandLockup
    label={"Contour"}
    options={["layers","bolt"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
