import type { PatternProps, PatternDefinition, RenderView } from './Pattern'
import type { useLocale } from '../LocaleProvider'
import { createSurface } from './layers/surface'
import { createGraphics } from './layers/graphics'
import { createCharts } from './layers/charts'
import { createEquipment } from './layers/equipment'
import { createWidgets } from './layers/widgets'
import { createPanels } from './layers/panels'
import { createEvents } from './layers/events'
import { createCards } from './layers/cards'
import { createScenes } from './layers/scenes'
import { createObjectExplorer } from './layers/objectExplorer'
import { createEquipmentMap } from './layers/equipmentMap'
import { createWarehouseMap } from './layers/warehouseMap'
import { createBoards } from './layers/boards'
import { createAccessMatrix } from './layers/accessMatrix'
import { createPipelineMonitor } from './layers/pipelineMonitor'
import { createDocumentReview } from './layers/documentReview'
import { createStorefront } from './layers/storefront'
import { createIncidentReview } from './layers/incidentReview'
import { createDashboardStudio } from './layers/dashboardStudio'
import { createWorkspaceStudio } from './layers/workspaceStudio'
import { createSceneEvents } from './layers/sceneEvents'
import { createSections } from './layers/sections'
import { createDesktopShell } from './layers/desktopShell'
import { createSalesDesk } from './layers/salesDesk'
import { createAlertConsole } from './layers/alertConsole'
import { createKnowledgeSite } from './layers/knowledgeSite'
import { createLaunchPage } from './layers/launchPage'
import { createSmartHome } from './layers/smartHome'
import { createCheckoutFlow } from './layers/checkoutFlow'
import { createSceneHelpers } from './layers/sceneHelpers'
import { createPrimitives } from './layers/primitives'
import { createPicker } from './layers/picker'
import { createRecordModel } from './layers/recordModel'
import { createRecordViews } from './layers/recordViews'
import { createRecordActions } from './layers/recordActions'
import { createGraphs } from './layers/graphs'
import { createInputs } from './layers/inputs'
import { createInputActions } from './layers/inputActions'
import { createCompositions } from './layers/compositions'
import { createWorkflows } from './layers/workflows'
import { createMount } from './layers/mount'

export class Runtime {
  readonly surface: ReturnType<typeof createSurface>
  readonly graphics: ReturnType<typeof createGraphics>
  readonly charts: ReturnType<typeof createCharts>
  readonly equipment: ReturnType<typeof createEquipment>
  readonly widgets: ReturnType<typeof createWidgets>
  readonly panels: ReturnType<typeof createPanels>
  readonly events: ReturnType<typeof createEvents>
  readonly cards: ReturnType<typeof createCards>
  readonly scenes: ReturnType<typeof createScenes>
  readonly objectExplorer: ReturnType<typeof createObjectExplorer>
  readonly equipmentMap: ReturnType<typeof createEquipmentMap>
  readonly warehouseMap: ReturnType<typeof createWarehouseMap>
  readonly boards: ReturnType<typeof createBoards>
  readonly accessMatrix: ReturnType<typeof createAccessMatrix>
  readonly pipelineMonitor: ReturnType<typeof createPipelineMonitor>
  readonly documentReview: ReturnType<typeof createDocumentReview>
  readonly storefront: ReturnType<typeof createStorefront>
  readonly incidentReview: ReturnType<typeof createIncidentReview>
  readonly dashboardStudio: ReturnType<typeof createDashboardStudio>
  readonly workspaceStudio: ReturnType<typeof createWorkspaceStudio>
  readonly sceneEvents: ReturnType<typeof createSceneEvents>
  readonly sections: ReturnType<typeof createSections>
  readonly desktopShell: ReturnType<typeof createDesktopShell>
  readonly salesDesk: ReturnType<typeof createSalesDesk>
  readonly alertConsole: ReturnType<typeof createAlertConsole>
  readonly knowledgeSite: ReturnType<typeof createKnowledgeSite>
  readonly launchPage: ReturnType<typeof createLaunchPage>
  readonly smartHome: ReturnType<typeof createSmartHome>
  readonly checkoutFlow: ReturnType<typeof createCheckoutFlow>
  readonly sceneHelpers: ReturnType<typeof createSceneHelpers>
  readonly primitives: ReturnType<typeof createPrimitives>
  readonly picker: ReturnType<typeof createPicker>
  readonly recordModel: ReturnType<typeof createRecordModel>
  readonly recordViews: ReturnType<typeof createRecordViews>
  readonly recordActions: ReturnType<typeof createRecordActions>
  readonly graphs: ReturnType<typeof createGraphs>
  readonly inputs: ReturnType<typeof createInputs>
  readonly inputActions: ReturnType<typeof createInputActions>
  readonly compositions: ReturnType<typeof createCompositions>
  readonly workflows: ReturnType<typeof createWorkflows>
  readonly mount: ReturnType<typeof createMount>

  constructor(
    root: ShadowRoot,
    definition: PatternDefinition,
    props: PatternProps,
    events: { current: PatternProps },
    appearance: { style: string; theme: string; density: string },
    localization: ReturnType<typeof useLocale>,
    readonly render: RenderView,
  ) {
    this.surface = createSurface(this, root, definition, props, events, appearance, localization)
    this.graphics = createGraphics(this)
    this.charts = createCharts(this)
    this.equipment = createEquipment(this)
    this.widgets = createWidgets(this)
    this.panels = createPanels(this)
    this.events = createEvents(this)
    this.cards = createCards(this)
    this.scenes = createScenes(this)
    this.objectExplorer = createObjectExplorer(this)
    this.equipmentMap = createEquipmentMap(this)
    this.warehouseMap = createWarehouseMap(this)
    this.boards = createBoards(this)
    this.accessMatrix = createAccessMatrix(this)
    this.pipelineMonitor = createPipelineMonitor(this)
    this.documentReview = createDocumentReview(this)
    this.storefront = createStorefront(this)
    this.incidentReview = createIncidentReview(this)
    this.dashboardStudio = createDashboardStudio(this)
    this.workspaceStudio = createWorkspaceStudio(this)
    this.sceneEvents = createSceneEvents(this)
    this.sections = createSections(this)
    this.desktopShell = createDesktopShell(this)
    this.salesDesk = createSalesDesk(this)
    this.alertConsole = createAlertConsole(this)
    this.knowledgeSite = createKnowledgeSite(this)
    this.launchPage = createLaunchPage(this)
    this.smartHome = createSmartHome(this)
    this.checkoutFlow = createCheckoutFlow(this)
    this.sceneHelpers = createSceneHelpers(this)
    this.primitives = createPrimitives(this)
    this.picker = createPicker(this)
    this.recordModel = createRecordModel(this)
    this.recordViews = createRecordViews(this)
    this.recordActions = createRecordActions(this)
    this.graphs = createGraphs(this)
    this.inputs = createInputs(this)
    this.inputActions = createInputActions(this)
    this.compositions = createCompositions(this)
    this.workflows = createWorkflows(this)
    this.mount = createMount(this)
  }
}

export function mountPattern(...args: ConstructorParameters<typeof Runtime>) {
  const runtime = new Runtime(...args)
  runtime.mount.renderResults()
  return runtime.mount
}
