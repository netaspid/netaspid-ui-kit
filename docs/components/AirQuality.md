# AirQuality

Air quality. `onChange` reports the local control state.

```tsx
import { AirQuality } from 'netaspid-ui-kit'

export const example = (
  <AirQuality
    label={"CO₂"}
    options={["512","ppm"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
