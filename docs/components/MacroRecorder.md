# MacroRecorder

Recording of macro-team. `onChange` reports the local control state.

```tsx
import { MacroRecorder } from 'netaspid-ui-kit'

export const example = (
  <MacroRecorder
    label={"Steps"}
    options={["Recording","Pause","Save"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
