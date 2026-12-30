# IncidentBridge

Participants in the incident. `onChange` reports the selected index in `i`.

```tsx
import { IncidentBridge } from 'netaspid-ui-kit'

export const example = (
  <IncidentBridge
    label={"On the line"}
    options={["Shift A","Shift B","Engineers"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
