# SizeScale

Height scale. `onChange` reports the local control state.

```tsx
import { SizeScale } from 'netaspid-ui-kit'

export const example = (
  <SizeScale
    label={"Action"}
    options={["20","24","32","40","48","56","64"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
