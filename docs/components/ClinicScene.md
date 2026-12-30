# ClinicScene

**Admission timing** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { ClinicScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Clinic",
  type: "slots",
  name: "Enrollment in the clinic",
  ic: "clinic",
  names: ["Reception","Diagnostics","Consultation"],
  stages: ["Request","Confirmed","Appointed"],
  measure: "Duration",
  unit: "min",
  base: 30,
  verb: "Write down",
}

export const example = (
  <ClinicScene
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
