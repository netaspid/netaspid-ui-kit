# CalendarAgenda

Schedule. `onChange` reports the local control state.

```tsx
import { CalendarAgenda } from 'netaspid-ui-kit'

export const example = (
  <CalendarAgenda
    label={"Meetings"}
    options={["Call","Bridging","Presentation","Report","Dinner"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
