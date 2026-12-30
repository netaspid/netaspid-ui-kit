# MultiCursor

Participants in the session. `onChange` reports the selected index in `i`.

```tsx
import { MultiCursor } from 'netaspid-ui-kit'

export const example = (
  <MultiCursor
    label={"Editing"}
    options={["Mira Lee","Jan Serov","Anna Belova"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
