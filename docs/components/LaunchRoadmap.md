# LaunchRoadmap

Launch plan. `onChange` reports the local control state.

```tsx
import { LaunchRoadmap } from 'netaspid-ui-kit'

export const example = (
  <LaunchRoadmap
    label={"Stages"}
    options={["Test","Access","Release"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
