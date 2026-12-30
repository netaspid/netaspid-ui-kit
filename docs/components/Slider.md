# Slider

A labeled native range input with a current-value readout. Use a controlled numeric value or a default value (50). The unit defaults to %. Supports min, max, step and standard range attributes. Read the number from `event.target.valueAsNumber`.

[Props and types](../../src/Slider.tsx)

## Usage

```tsx
import { Slider } from 'netaspid-ui-kit'

export const example = <Slider label="Brightness" min={0} max={100} onChange={event => console.log(event.target.valueAsNumber)} />
```
