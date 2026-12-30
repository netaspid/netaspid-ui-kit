# ServiceDesk

Service centre. `onChange` reports the local control state.

```tsx
import { ServiceDesk } from 'netaspid-ui-kit'

export const example = (
  <ServiceDesk
    label={"Appeals"}
    options={["Incoming","At work","Resolved"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
