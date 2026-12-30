# SectionMenu

Section menu. `onChange` reports the local control state.

```tsx
import { SectionMenu } from 'netaspid-ui-kit'

export const example = (
  <SectionMenu
    label={"Blog"}
    options={["Practice","Releases","Authors"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
