import { StrictMode, useState } from 'react'
import {
  Account,
  Autocomplete,
  Button,
  CheckoutFlow,
  ContextMenu,
  EquipmentMap,
  DataGrid,
  Drive,
  Icon,
  LocaleProvider,
  Menu,
  Modal,
  RobotAnomalyMap,
  Select,
  Switch,
  TimeSeries,
  Tooltip,
  AccessMatrix,
  ResourcePlanner,
  PanelEditor,
  ProductCard,
  QuantityStepper,
  Tabs,
} from 'netaspid-ui-kit'

const choices = [
  { value: 'a', label: 'Apple' },
  { value: 'b', label: 'Blueberry' },
  { value: 'c', label: 'Cherry' },
]
const rows = [
  { id: 'p', name: 'Paper', stage: 0, owner: 0, amount: 0, pct: 0, date: 1 },
  { id: 'r', name: 'Relay', stage: 1, owner: 2, amount: 5, pct: 50, date: 2 },
]
export function App() {
  const [language, set] = useState(false)
  const [result, display] = useState('')
  const [attempts, count] = useState(0)
  return (
    <StrictMode>
      <LocaleProvider
        locale={language ? 'de' : 'en'}
        messages={
          language
            ? {
                'Name of operator': 'Vollständiger Name der Kontoinhaberin oder des Kontoinhabers',
                Notifications: 'Hinweise',
              }
            : {}
        }
      >
        <h1>Components</h1>
        <aside id="sibling">Application</aside>
        <section data-style="minimal" data-theme="paper" data-density="compact" id="nested">
          <Button>Nested</Button>
        </section>
        <div className="ns-stack">
          <div className="ns-row">
            <Button onClick={() => set(!language)}>Language</Button>
            <Tooltip content="Assistance">
              <Button>Help</Button>
            </Tooltip>
            <Modal label="Dialog">
              <Button>Inside</Button>
            </Modal>
            <Icon name="drive" label="Drive" />
            <Menu items={choices} onSelect={display} />
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              display(String(new FormData(event.currentTarget).get('fruit')))
            }}
            className="ns-stack"
          >
            <Account
              initialState={{ name: 'Anna', notifications: false }}
              onChange={(next) => display(JSON.stringify(next))}
            />
            <Select name="fruit" options={choices} defaultValue="a" label="Fruit" />
            <Autocomplete options={choices} label="Find" onChange={display} />
            <div className="ns-row">
              <Button type="submit">Submit</Button>
              <Button type="reset">Reset</Button>
            </div>
          </form>
          <output id="result">{result}</output>
          <Tabs
            label="Pages"
            items={[
              { id: 'a', label: 'Files', content: 'Resources' },
              { id: 'b', label: 'Tools', content: 'Settings' },
            ]}
          />
          <QuantityStepper label="Amount" defaultValue={0} onChange={(value) => display(String(value))} />
          <DataGrid
            rows={rows}
            onChange={(state) => display(state.selectedIds.join(','))}
            onExport={(file) => display(file.content)}
          />
          <RobotAnomalyMap
            profile={{
              code: 'Robot',
              type: 'watch',
              name: 'Lab',
              measure: 'Load',
              unit: 'W',
              verb: 'Check',
              stages: ['Open', 'Closed'],
              records: [{ id: 'm', name: 'Motor', amount: 0 }],
            }}
            options={['Voltage', 'Speed']}
            onChange={(state) => display(state.detail)}
            onNavigate={display}
          />
          <TimeSeries
            label="Throughput"
            series={{ read: [0, 1, 3], write: [3, 2, 1] }}
            onChange={(v) => display(String(v))}
          />
          <Drive device={{ id: 'd', name: 'Storage', status: 'online', used: 3, capacity: 10 }} />
          <Switch label="Automatic" />
          <ProductCard
            currency="USD"
            product={{ id: 'p', name: 'Pump', price: 4 }}
            onAdd={(product) => display(product.id)}
          />
          <PanelEditor label="Heading" />
          <ContextMenu
            label="Row actions"
            items={[
              { value: 'duplicate', label: 'Duplicate' },
              { value: 'archive', label: 'Archive' },
            ]}
            onSelect={display}
          />
          <EquipmentMap
            label="Drive bays"
            columns={2}
            defaultValue={[
              { id: 'slot-1', name: 'Bay 1', status: 'online', pathB: true },
              { id: 'slot-2', name: 'Bay 2', status: 'warning', pathB: true },
            ]}
            onSelect={display}
          />
          <ResourcePlanner resources={['Room']} slots={['09:30', '10:00']} />
          <AccessMatrix roles={['Editor']} permissions={['Write']} />
          <CheckoutFlow
            items={[{ id: 's', name: 'Sensor', price: 12, quantity: 1 }]}
            currency="USD"
            promotion={{ code: 'SALE', percent: 25 }}
            onOrder={async (order) => {
              count((n) => n + 1)
              if (!attempts) throw Error('Retry')
              display(String(order.total))
            }}
          />
        </div>
      </LocaleProvider>
    </StrictMode>
  )
}
