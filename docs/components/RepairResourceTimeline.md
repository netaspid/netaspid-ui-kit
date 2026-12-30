# RepairResourceTimeline

**Deadline · Repair of machinery** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { RepairResourceTimeline, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Repair",
  type: "flow",
  name: "Repair of machinery",
  ic: "maintenance",
  names: ["Laptop","Tablet","Monitor"],
  stages: ["Examination","Repairs","Extradition"],
  measure: "Labour costs",
  unit: "h",
  base: 4,
  verb: "Pass it on",
}

export const example = (
  <RepairResourceTimeline
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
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

`i` stores the item index. The nested control records selection and input in `inner`, including `i`, `k`, `set`, `vals` and `options`.

The initial snapshot includes indices `i: 0` and `k: 0`, quantity `q: 1`, toggle `x: false`, selection `set: [0]`, input values `vals: {}` and `items: null`. Each action updates its own fields.

`onAction?(command: string)` receives the command identifier on activation. Examples include `i:0`, `i:-1`.

`onNavigate?(target: string)` receives an internal link target without the leading hash, such as `item-RepairScene`. The application handles navigation.
