# MetricSelector

Choosing a metric. `onChange` reports the selected index in `i`.

```tsx
import { MetricSelector } from 'netaspid-ui-kit'

export const example = (
  <MetricSelector
    label={"Request"}
    options={["Delay","Traffic","Mistakes"]}
    onChange={state => console.log(state)}
  />
)
```
