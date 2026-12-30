# IncidentReview

Discussion of the incident. `onChange` reports `point`, `ack`, `closed`.

```tsx
import { IncidentReview } from 'netaspid-ui-kit'

export const example = (
  <IncidentReview
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
