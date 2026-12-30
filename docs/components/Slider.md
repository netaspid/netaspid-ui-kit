# Slider

A numeric range with a unit label. The default is 50%. Read `event.target.valueAsNumber` on change.

```tsx
import { Slider } from 'netaspid-ui-kit'

export const example = <Slider label="Brightness" min={0} max={100} onChange={event => console.log(event.target.valueAsNumber)} />
```
