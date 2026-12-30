# ForecastCard

Sales forecast. `onChange` reports the local control state.

```tsx
import { ForecastCard } from 'netaspid-ui-kit'

export const example = (
  <ForecastCard
    label={"Deals"}
    options={["Probably","Plan","Fact"]}
    onChange={state => console.log(state)}
  />
)
```
