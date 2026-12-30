# TrustMarkers

Signs of trust. `onChange` reports the selected index in `i`.

```tsx
import { TrustMarkers } from 'netaspid-ui-kit'

export const example = (
  <TrustMarkers
    label={"Community"}
    options={["Art Lab","Line","South Wind"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
