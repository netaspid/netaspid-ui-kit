# RecruitProjection

**Period forecast · Staff selection** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { RecruitProjection, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Recruit",
  type: "flow",
  name: "Staff selection",
  ic: "badge-id",
  names: ["Analyst","Engineer","Designer"],
  stages: ["Questionnaire","Meeting","Offer"],
  measure: "Responses",
  unit: "people.",
  base: 46,
  verb: "Translate",
}

export const example = (
  <RecruitProjection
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

`q` stores the number of periods, from 1 to 12. The forecast equals the item value multiplied by `q`.

The initial snapshot includes indices `i: 0` and `k: 0`, quantity `q: 1`, toggle `x: false`, selection `set: [0]`, input values `vals: {}` and `items: null`. Each action updates its own fields.

`onAction?(command: string)` receives the command identifier on activation. Examples include `dec`, `inc`.
