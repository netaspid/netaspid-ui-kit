# MunicipalScene

**Processing of the city application** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { MunicipalScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Municipal",
  type: "flow",
  name: "Urban services",
  ic: "pin-map",
  names: ["Lighting","Park","Sidewalk"],
  stages: ["Request","Work","Acceptance"],
  measure: "Claimants",
  unit: "people.",
  base: 34,
  verb: "Translate",
}

export const example = (
  <MunicipalScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

**Required** `profile: DomainProfile`. Supply the code, name, process type, icon, three items in `names` and three stages in `stages`. The `measure`, `unit` and `base` fields define the metric, unit and baseline. The `verb` field labels the action.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

The snapshot includes the item index `ix`, selection `sel`, records in `rows` with fields `id`, `name`, `v`, `p` and `owner`, history in `track` and `hist`, and completion flags in `done`. The process type determines the additional fields `unit`, `checks`, `busy`, `assigned`, `cap` and `cut`.

`onAction?(command: string)` receives the command identifier on activation. Examples include `obj:0`.
