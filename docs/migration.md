# Migrating from 0.3.0

Install React 19 and use the same named imports. Each link below opens the signature guide and a TypeScript example. The implementation column identifies the source module under src and the exported function. Multiple names can point to the same implementation. The preset column identifies the previous configuration.

## Values and events

Use value and onChange for a controlled field. Return the updated value in the next render to accept it. Use defaultValue for an initial local value. A defined false, zero, empty string or empty list is a real value. Change the React key to restart an uncontrolled component. Native fields also respond to form resets.

Replace initialState.i and initialState.k with the typed selection. Choices take options from the application. Provide a label explicitly. Commands now have individual callbacks. For example, pass onRun to a retry button, onOrder to CheckoutFlow and onEdit to an editable grid. Supply application data even when the previous view displayed a built-in example.

## Source migration

From a checkout, run node scripts/migrate.mjs Input.tsx and write its output to a different file for review. The transform only changes single literal q or x initializers on named quantity and toggle imports. It skips existing value bindings, object spreads, multi-field snapshots and computed values. Review labels and handler signatures manually.

## Selection

Select and MultiSelect open a search field from a button. Autocomplete is an editable combobox. Use onInputChange for typed text and onChange for the selected key. Typing, Escape and blur leave the committed key unchanged. Applications using role-based queries should locate the combobox by its label.

## Records

Rows keep their own string IDs. Use activeId and selectedIds instead of indices. Pass sort as an ordered array of column and direction pairs. Page numbers start at zero. The application owns the row data and applies edits and deletions. Export uses the filtered rows and preserves Unicode, embedded quotes and line breaks. CSV files contain raw values. Handle spreadsheet formula interpretation in your export policy.

## Domain components

Move measurements, assignees and history into profile.records. Names alone supply labels and IDs. Set profile.code to the prefix in the table for scenario navigation. Use defaultValue or value with activeId and detail for selections. The detail type depends on the control. Domain scenes now expose records, reservations and a log. The review family takes checks, quota scenes take capacity, and time slots come from profile.slots.

## Charts and devices

Pass named series of equal length or a read and write pair. Use zero-based indices for the selected sample. Pass price data in open, high, low, close order. Supply limits and units explicitly. Device views take live status and capacity. Pass progress to Rebuild and use value or defaultValue for the running state.

## Rendering

Components render into the surrounding document. Replace shadow-root queries with accessible names and roles. Set data-style and data-theme together on the nearest theme boundary. Browser imports load the stylesheet. For Node rendering include the exported stylesheet through your application build.

## Export reference

| Import and example | Module and implementation | Original group or preset | Props type |
| --- | --- | --- | --- |
| [Button](Button.md) | base/actions/Button · Button | basic | ButtonProps |
| [Icon](components/Icon.md) | base/icons/Icon · Icon | basic | IconProps |
| [IconButton](components/IconButton.md) | base/actions/IconButton · IconButton | basic | IconButtonProps |
| [ButtonGroup](components/ButtonGroup.md) | base/actions/ButtonGroup · ButtonGroup | basic | ButtonGroupProps |
| [Menu](components/Menu.md) | base/actions/Menu · Menu | navigation | MenuProps |
| [SplitButton](components/SplitButton.md) | base/actions/SplitButton · SplitButton | basic | SplitButtonProps |
| [Link](components/Link.md) | base/actions/Link · Link | basic | LinkProps |
| [Chip](components/Chip.md) | base/actions/Chip · Chip | basic | ChipProps |
| [Tag](components/Tag.md) | base/actions/Tag · Tag | basic | TagProps |
| [Badge](components/Badge.md) | base/display/Badge · Badge | basic | BadgeProps |
| [Avatar](components/Avatar.md) | base/display/Avatar · Avatar | basic | AvatarProps |
| [Divider](components/Divider.md) | base/display/Divider · Divider | basic | DividerProps |
| [Status](components/Status.md) | base/display/Status · Status | basic | StatusProps |
| [Spinner](components/Spinner.md) | base/display/Spinner · Spinner | basic | SpinnerProps |
| [Skeleton](components/Skeleton.md) | base/display/Skeleton · Skeleton | basic | SkeletonProps |
| [Progress](components/Progress.md) | base/display/Progress · Progress | basic | ProgressProps |
| [Tooltip](components/Tooltip.md) | base/display/Tooltip · Tooltip | basic | TooltipProps |
| [Field](components/Field.md) | base/fields/Field · Field | forms | FieldProps |
| [Input](components/Input.md) | base/fields/Input · Input | forms | InputProps |
| [Password](components/Password.md) | base/fields/Password · Password | forms | PasswordProps |
| [NumberInput](components/NumberInput.md) | base/fields/NumberInput · NumberInput | forms | NumberInputProps |
| [Search](components/Search.md) | base/fields/Search · Search | forms | SearchProps |
| [TextArea](components/TextArea.md) | base/fields/TextArea · TextArea | forms | TextAreaProps |
| [Mask](components/Mask.md) | base/fields/Mask · Mask | forms | MaskProps |
| [Checkbox](components/Checkbox.md) | base/fields/Checkbox · Checkbox | forms | CheckboxProps |
| [Radio](components/Radio.md) | base/fields/Radio · Radio | forms | RadioProps |
| [Switch](components/Switch.md) | base/fields/Switch · Switch | forms | SwitchProps |
| [SelectOption](components/SelectOption.md) | base/selection/SelectOption · SelectOption | forms | SelectOptionProps |
| [OptionList](components/OptionList.md) | base/selection/OptionList · OptionList | forms | OptionListProps |
| [Select](components/Select.md) | base/selection/Select · Select | forms | SelectProps |
| [MultiSelect](components/MultiSelect.md) | base/selection/MultiSelect · MultiSelect | forms | MultiSelectProps |
| [Autocomplete](components/Autocomplete.md) | base/selection/Autocomplete · Autocomplete | forms | AutocompleteProps |
| [DatePicker](components/DatePicker.md) | base/fields/DatePicker · DatePicker | forms | DatePickerProps |
| [TimePicker](components/TimePicker.md) | base/fields/TimePicker · TimePicker | forms | TimePickerProps |
| [RangePicker](components/RangePicker.md) | base/fields/RangePicker · RangePicker | forms | RangePickerProps |
| [Slider](components/Slider.md) | base/fields/Slider · Slider | forms | SliderProps |
| [FileUpload](components/FileUpload.md) | base/fields/FileUpload · FileUpload | forms | FileUploadProps |
| [Validation](components/Validation.md) | base/fields/Validation · Validation | forms | ValidationProps |
| [ColorPicker](components/ColorPicker.md) | base/fields/ColorPicker · ColorPicker | forms | ColorPickerProps |
| [TopBar](components/TopBar.md) | navigation/Navigation · TopBar | navigation | TopBarProps |
| [Sidebar](components/Sidebar.md) | navigation/Navigation · Sidebar | navigation | SidebarProps |
| [AppShell](components/AppShell.md) | navigation/Navigation · AppShell | navigation | AppShellProps |
| [Tabs](components/Tabs.md) | navigation/Navigation · Tabs | navigation | TabsProps |
| [Breadcrumbs](components/Breadcrumbs.md) | navigation/Navigation · Breadcrumbs | navigation | BreadcrumbsProps |
| [ContextMenu](components/ContextMenu.md) | controls/ContextMenu · ContextMenu | navigation | ContextMenuProps |
| [Pagination](components/Pagination.md) | navigation/Navigation · Pagination | navigation | PaginationProps |
| [Stepper](components/Stepper.md) | controls/Choices · Steps | navigation | StepperProps |
| [CommandPalette](components/CommandPalette.md) | navigation/Overlays · CommandPalette | navigation | CommandPaletteProps |
| [TreeNavigation](components/TreeNavigation.md) | navigation/Navigation · TreeNavigation | navigation | TreeNavigationProps |
| [List](components/List.md) | records/Tables · List | data | ListProps |
| [OperatorSelect](components/OperatorSelect.md) | controls/Choices · SingleChoice | select | OperatorSelectProps |
| [UnitInput](components/UnitInput.md) | controls/Numbers · Measure | unit | UnitInputProps |
| [FilterCondition](components/FilterCondition.md) | controls/Filter · FilterCondition | condition | FilterConditionProps |
| [SegmentedControl](components/SegmentedControl.md) | controls/Choices · Segments | seg | SegmentedControlProps |
| [FilterBuilder](components/FilterBuilder.md) | records/Filters · FilterBuilder | data | FilterBuilderProps |
| [ColumnChooser](components/ColumnChooser.md) | records/Filters · ColumnChooser | data | ColumnChooserProps |
| [PersonPicker](components/PersonPicker.md) | controls/Choices · SingleChoice | person | PersonPickerProps |
| [BulkActions](components/BulkActions.md) | records/Selection · BulkActions | data | BulkActionsProps |
| [InlineEdit](components/InlineEdit.md) | records/Grid · DataGrid | data | InlineEditProps |
| [Details](components/Details.md) | records/Details · Details | data | DetailsProps |
| [DataGrid](components/DataGrid.md) | records/Grid · DataGrid | data | DataGridProps |
| [VirtualTable](components/VirtualTable.md) | records/Tables · VirtualTable | data | VirtualTableProps |
| [TreeGrid](components/TreeGrid.md) | records/Tables · TreeGrid | data | TreeGridProps |
| [EmptyState](components/EmptyState.md) | records/Tables · EmptyState | data | EmptyStateProps |
| [Timeline](components/Timeline.md) | records/Audit · Timeline | data | TimelineProps |
| [LogViewer](components/LogViewer.md) | records/Audit · LogViewer | data | LogViewerProps |
| [Toast](components/Toast.md) | controls/Actions · Notice | feedback | ToastProps |
| [Banner](components/Banner.md) | controls/Actions · Notice | feedback | BannerProps |
| [Alert](components/Alert.md) | controls/Actions · Notice | feedback | AlertProps |
| [Modal](components/Modal.md) | navigation/Overlays · Modal | feedback | ModalProps |
| [Confirmation](components/Confirmation.md) | controls/Actions · Confirm | feedback | ConfirmationProps |
| [Popover](components/Popover.md) | navigation/Overlays · Popover | feedback | PopoverProps |
| [Drawer](components/Drawer.md) | navigation/Overlays · Drawer | feedback | DrawerProps |
| [ErrorState](components/ErrorState.md) | controls/Actions · Run | feedback | ErrorStateProps |
| [OfflineState](components/OfflineState.md) | controls/Actions · Run | feedback | OfflineStateProps |
| [LoadingState](components/LoadingState.md) | controls/Actions · Run | feedback | LoadingStateProps |
| [Legend](components/Legend.md) | charts/Series · TimeSeries | charts | LegendProps |
| [Crosshair](components/Crosshair.md) | charts/Series · TimeSeries | charts | CrosshairProps |
| [TimeSeries](components/TimeSeries.md) | charts/Series · TimeSeries | charts | TimeSeriesProps |
| [Area](components/Area.md) | charts/Series · Area | charts | AreaProps |
| [StackedBar](components/StackedBar.md) | charts/Bars · StackedBar | charts | StackedBarProps |
| [GroupedBar](components/GroupedBar.md) | charts/Bars · GroupedBar | charts | GroupedBarProps |
| [Histogram](components/Histogram.md) | charts/Distributions · Histogram | charts | HistogramProps |
| [Heatmap](components/Heatmap.md) | charts/Heatmap · Heatmap | charts | HeatmapProps |
| [Pie](components/Pie.md) | charts/Radial · Pie | charts | PieProps |
| [Donut](components/Donut.md) | charts/Radial · Donut | charts | DonutProps |
| [Gauge](components/Gauge.md) | charts/Radial · Gauge | charts | GaugeProps |
| [BarGauge](components/BarGauge.md) | charts/Bars · GroupedBar | charts | BarGaugeProps |
| [Stat](components/Stat.md) | charts/Series · Stat | charts | StatProps |
| [Sparkline](components/Sparkline.md) | charts/Series · TimeSeries | charts | SparklineProps |
| [Scatter](components/Scatter.md) | charts/Ranges · Scatter | charts | ScatterProps |
| [Bubble](components/Bubble.md) | charts/Ranges · Scatter | charts | BubbleProps |
| [BoxPlot](components/BoxPlot.md) | charts/Ranges · BoxPlot | charts | BoxPlotProps |
| [Waterfall](components/Waterfall.md) | charts/Bars · Waterfall | charts | WaterfallProps |
| [Treemap](components/Treemap.md) | charts/Hierarchy · Treemap | charts | TreemapProps |
| [Sankey](components/Sankey.md) | charts/Hierarchy · Sankey | charts | SankeyProps |
| [StateTimeline](components/StateTimeline.md) | charts/Heatmap · Heatmap | charts | StateTimelineProps |
| [Candlestick](components/Candlestick.md) | charts/Ranges · Candlestick | charts | CandlestickProps |
| [TimeBrush](components/TimeBrush.md) | charts/TimeBrush · TimeBrush | charts | TimeBrushProps |
| [Annotations](components/Annotations.md) | charts/Series · Annotations | charts | AnnotationsProps |
| [Thresholds](components/Thresholds.md) | charts/Series · Thresholds | charts | ThresholdsProps |
| [Drive](components/Drive.md) | equipment/Devices · DeviceInfo | infrastructure | DriveProps |
| [SlotMatrix](components/SlotMatrix.md) | controls/Choices · Tiles | patterns | SlotMatrixProps |
| [Enclosure](components/Enclosure.md) | equipment/Devices · Enclosure | infrastructure | EnclosureProps |
| [Controller](components/Controller.md) | equipment/Devices · Enclosure | infrastructure | ControllerProps |
| [Port](components/Port.md) | equipment/Devices · Enclosure | infrastructure | PortProps |
| [NetworkLink](components/NetworkLink.md) | equipment/Devices · Topology | infrastructure | NetworkLinkProps |
| [Multipath](components/Multipath.md) | equipment/Devices · Topology | infrastructure | MultipathProps |
| [RAID](components/RAID.md) | equipment/Devices · RAID | infrastructure | RAIDProps |
| [CapacitySegments](components/CapacitySegments.md) | controls/Display · Totals | patterns | CapacitySegmentsProps |
| [StoragePool](components/StoragePool.md) | equipment/Devices · DeviceInfo | infrastructure | StoragePoolProps |
| [LUN](components/LUN.md) | equipment/Devices · DeviceInfo | infrastructure | LUNProps |
| [Volume](components/Volume.md) | equipment/Devices · DeviceInfo | infrastructure | VolumeProps |
| [Snapshot](components/Snapshot.md) | navigation/Navigation · TreeNavigation | infrastructure | SnapshotProps |
| [Topology](components/Topology.md) | equipment/Devices · Topology | infrastructure | TopologyProps |
| [Replication](components/Replication.md) | equipment/Devices · Replication | infrastructure | ReplicationProps |
| [Rebuild](components/Rebuild.md) | equipment/Rebuild · Rebuild | infrastructure | RebuildProps |
| [Health](components/Health.md) | equipment/Devices · Health | infrastructure | HealthProps |
| [PanelEditor](components/PanelEditor.md) | panels/Preferences · PanelEditor | advanced | PanelEditorProps |
| [ResizablePane](components/ResizablePane.md) | panels/Layout · ResizablePane | advanced | ResizablePaneProps |
| [DragDrop](components/DragDrop.md) | controls/Choices · Reorder | advanced | DragDropProps |
| [DashboardGrid](components/DashboardGrid.md) | panels/Layout · DashboardGrid | advanced | DashboardGridProps |
| [TimeRange](components/TimeRange.md) | charts/Series · TimeSeries | advanced | TimeRangeProps |
| [SharedCursor](components/SharedCursor.md) | panels/Layout · SharedCursor | advanced | SharedCursorProps |
| [WorkspaceSwitcher](components/WorkspaceSwitcher.md) | controls/Choices · Segments | advanced | WorkspaceSwitcherProps |
| [UndoRedo](components/UndoRedo.md) | panels/Preferences · PanelEditor | advanced | UndoRedoProps |
| [ShortcutEditor](components/ShortcutEditor.md) | controls/Editors · Hotkey | advanced | ShortcutEditorProps |
| [ThemeEditor](components/ThemeEditor.md) | panels/Preferences · PanelEditor | advanced | ThemeEditorProps |
| [PreferencesIO](components/PreferencesIO.md) | panels/Preferences · PreferencesIO | advanced | PreferencesIOProps |
| [Terminal](components/Terminal.md) | panels/Terminal · Terminal | advanced | TerminalProps |
| [Wizard](components/Wizard.md) | controls/Choices · Steps | advanced | WizardProps |
| [StorageConsole](components/StorageConsole.md) | equipment/Devices · Enclosure | templates | StorageConsoleProps |
| [MonitoringWall](components/MonitoringWall.md) | panels/Layout · SharedCursor | templates | MonitoringWallProps |
| [AnalyticsDashboard](components/AnalyticsDashboard.md) | charts/Series · TimeSeries | templates | AnalyticsDashboardProps |
| [AdminConsole](components/AdminConsole.md) | controls/Choices · CheckGroup | templates | AdminConsoleProps |
| [ProductSite](components/ProductSite.md) | sections/Content · ArticleCard | templates | ProductSiteProps |
| [Account](components/Account.md) | sections/Account · Account | templates | AccountProps |
| [MetricToken](components/MetricToken.md) | controls/Display · Meter | patterns | MetricTokenProps |
| [PathMatrix](components/PathMatrix.md) | equipment/Devices · Topology | patterns | PathMatrixProps |
| [SensorBank](components/SensorBank.md) | equipment/Devices · Enclosure | patterns | SensorBankProps |
| [CompareTable](components/CompareTable.md) | records/Grid · DataGrid | patterns | CompareTableProps |
| [PropertyGrid](components/PropertyGrid.md) | sections/Content · PropertyGrid | patterns | PropertyGridProps |
| [RelationMap](components/RelationMap.md) | equipment/Devices · Topology | patterns | RelationMapProps |
| [EventRibbon](components/EventRibbon.md) | controls/Choices · Steps | patterns | EventRibbonProps |
| [ActivityFeed](components/ActivityFeed.md) | sections/Content · ActivityFeed | patterns | ActivityFeedProps |
| [ChangeSet](components/ChangeSet.md) | controls/Display · Comparison | patterns | ChangeSetProps |
| [PermissionCell](components/PermissionCell.md) | controls/Actions · Toggle | patterns | PermissionCellProps |
| [QueueCard](components/QueueCard.md) | controls/Choices · Reorder | patterns | QueueCardProps |
| [BookingLane](components/BookingLane.md) | controls/Choices · Steps | patterns | BookingLaneProps |
| [StepGraph](components/StepGraph.md) | controls/Choices · Steps | patterns | StepGraphProps |
| [ProductPrice](components/ProductPrice.md) | sections/Commerce · ProductPrice | patterns | ProductPriceProps |
| [ItemStepper](components/ItemStepper.md) | controls/Numbers · Measure | patterns | ItemStepperProps |
| [ApprovalCard](components/ApprovalCard.md) | controls/Actions · Confirm | patterns | ApprovalCardProps |
| [ReviewThread](components/ReviewThread.md) | sections/Content · ReviewThread | patterns | ReviewThreadProps |
| [MultiFacet](components/MultiFacet.md) | controls/Choices · CheckGroup | patterns | MultiFacetProps |
| [ObjectExplorer](components/ObjectExplorer.md) | equipment/ObjectExplorer · ObjectExplorer | scenarios | ObjectExplorerProps |
| [EquipmentMap](components/EquipmentMap.md) | equipment/EquipmentMap · EquipmentMap | scenarios | EquipmentMapProps |
| [WarehouseMap](components/WarehouseMap.md) | scenes/WarehouseMap · WarehouseMap | scenarios | WarehouseMapProps |
| [ServiceBoard](components/ServiceBoard.md) | scenes/ServiceBoard · ServiceBoard | scenarios | ServiceBoardProps |
| [ResourcePlanner](components/ResourcePlanner.md) | scenes/ResourcePlanner · ResourcePlanner | scenarios | ResourcePlannerProps |
| [AccessMatrix](components/AccessMatrix.md) | scenes/AccessMatrix · AccessMatrix | scenarios | AccessMatrixProps |
| [PipelineMonitor](components/PipelineMonitor.md) | scenes/PipelineMonitor · PipelineMonitor | scenarios | PipelineMonitorProps |
| [DocumentReview](components/DocumentReview.md) | scenes/DocumentReview · DocumentReview | scenarios | DocumentReviewProps |
| [Storefront](components/Storefront.md) | scenes/Storefront · Storefront | scenarios | StorefrontProps |
| [IncidentReview](components/IncidentReview.md) | scenes/AlertConsole · AlertConsole | scenarios | IncidentReviewProps |
| [DashboardStudio](components/DashboardStudio.md) | panels/DashboardStudio · DashboardStudio | scenarios | DashboardStudioProps |
| [WorkspaceStudio](components/WorkspaceStudio.md) | panels/WorkspaceStudio · WorkspaceStudio | scenarios | WorkspaceStudioProps |
| [WindowFrame](components/WindowFrame.md) | sections/Content · WindowFrame | os | WindowFrameProps |
| [Taskbar](components/Taskbar.md) | controls/Choices · Segments | os | TaskbarProps |
| [AppLauncher](components/AppLauncher.md) | controls/Choices · Tiles | os | AppLauncherProps |
| [SystemTray](components/SystemTray.md) | controls/Actions · Notice | os | SystemTrayProps |
| [QuickSettings](components/QuickSettings.md) | controls/Choices · CheckGroup | os | QuickSettingsProps |
| [FileBrowser](components/FileBrowser.md) | navigation/Navigation · TreeNavigation | os | FileBrowserProps |
| [ProcessList](components/ProcessList.md) | records/Grid · DataGrid | os | ProcessListProps |
| [NotificationCenter](components/NotificationCenter.md) | controls/Actions · Notice | os | NotificationCenterProps |
| [SnapLayout](components/SnapLayout.md) | controls/Choices · Tiles | os | SnapLayoutProps |
| [DesktopSwitcher](components/DesktopSwitcher.md) | controls/Choices · Segments | os | DesktopSwitcherProps |
| [DesktopShell](components/DesktopShell.md) | scenes/DesktopShell · DesktopShell | scenarios | DesktopShellProps |
| [LeadCard](components/LeadCard.md) | sections/Content · ArticleCard | crm | LeadCardProps |
| [DealCard](components/DealCard.md) | sections/Content · ArticleCard | crm | DealCardProps |
| [ContactCard](components/ContactCard.md) | sections/Content · ArticleCard | crm | ContactCardProps |
| [CompanyProfile](components/CompanyProfile.md) | sections/Content · ArticleCard | crm | CompanyProfileProps |
| [SalesFunnel](components/SalesFunnel.md) | charts/Bars · FunnelChart | crm | SalesFunnelProps |
| [StageRail](components/StageRail.md) | controls/Choices · Steps | crm | StageRailProps |
| [TouchpointLog](components/TouchpointLog.md) | sections/Content · ActivityFeed | crm | TouchpointLogProps |
| [NextAction](components/NextAction.md) | controls/Numbers · CalendarDay | crm | NextActionProps |
| [SalesDesk](components/SalesDesk.md) | scenes/SalesDesk · SalesDesk | scenarios | SalesDeskProps |
| [AlertInbox](components/AlertInbox.md) | scenes/AlertConsole · AlertConsole | monitoring | AlertInboxProps |
| [ThresholdBand](components/ThresholdBand.md) | charts/Series · Thresholds | monitoring | ThresholdBandProps |
| [DataFreshness](components/DataFreshness.md) | controls/Display · Meter | monitoring | DataFreshnessProps |
| [OnCallRoster](components/OnCallRoster.md) | controls/Choices · SingleChoice | monitoring | OnCallRosterProps |
| [SilenceRule](components/SilenceRule.md) | controls/Numbers · Interval | monitoring | SilenceRuleProps |
| [SloBudget](components/SloBudget.md) | controls/Display · Meter | monitoring | SloBudgetProps |
| [UptimeStrip](components/UptimeStrip.md) | sections/Content · ActivityFeed | monitoring | UptimeStripProps |
| [ServiceMap](components/ServiceMap.md) | equipment/Devices · Topology | monitoring | ServiceMapProps |
| [TraceWaterfall](components/TraceWaterfall.md) | charts/Ranges · RangeBars | monitoring | TraceWaterfallProps |
| [AlertConsole](components/AlertConsole.md) | scenes/AlertConsole · AlertConsole | scenarios | AlertConsoleProps |
| [SiteHeader](components/SiteHeader.md) | navigation/Navigation · TopBar | web | SiteHeaderProps |
| [SiteSearch](components/SiteSearch.md) | controls/Choices · FilterList | web | SiteSearchProps |
| [ArticleCard](components/ArticleCard.md) | sections/Content · ArticleCard | web | ArticleCardProps |
| [PageContents](components/PageContents.md) | navigation/Navigation · Sidebar | web | PageContentsProps |
| [ReadingProgress](components/ReadingProgress.md) | controls/Display · Meter | web | ReadingProgressProps |
| [SiteFooter](components/SiteFooter.md) | navigation/Navigation · Sidebar | web | SiteFooterProps |
| [KnowledgeSite](components/KnowledgeSite.md) | scenes/KnowledgeSite · KnowledgeSite | scenarios | KnowledgeSiteProps |
| [HeroSection](components/HeroSection.md) | sections/Content · ArticleCard | landing | HeroSectionProps |
| [FeatureGrid](components/FeatureGrid.md) | sections/Content · FeatureGrid | landing | FeatureGridProps |
| [PricingCard](components/PricingCard.md) | sections/Commerce · ProductCard | landing | PricingCardProps |
| [BillingCycle](components/BillingCycle.md) | controls/Choices · Segments | landing | BillingCycleProps |
| [PlanComparison](components/PlanComparison.md) | records/Grid · DataGrid | landing | PlanComparisonProps |
| [LeadForm](components/LeadForm.md) | sections/Commerce · LeadForm | landing | LeadFormProps |
| [CallToAction](components/CallToAction.md) | controls/Actions · Toggle | landing | CallToActionProps |
| [FaqList](components/FaqList.md) | sections/Content · FaqList | landing | FaqListProps |
| [LaunchPage](components/LaunchPage.md) | scenes/LaunchPage · LaunchPage | scenarios | LaunchPageProps |
| [RoomCard](components/RoomCard.md) | sections/Content · RoomCard | home | RoomCardProps |
| [FloorPlan](components/FloorPlan.md) | controls/Choices · Tiles | home | FloorPlanProps |
| [Thermostat](components/Thermostat.md) | controls/Numbers · Measure | home | ThermostatProps |
| [LightControl](components/LightControl.md) | controls/Numbers · Range | home | LightControlProps |
| [BlindControl](components/BlindControl.md) | controls/Numbers · Range | home | BlindControlProps |
| [OutletTile](components/OutletTile.md) | controls/Actions · Toggle | home | OutletTileProps |
| [ClimateSensor](components/ClimateSensor.md) | controls/Display · Meter | home | ClimateSensorProps |
| [ScenePreset](components/ScenePreset.md) | controls/Choices · Segments | home | ScenePresetProps |
| [EnergyMeter](components/EnergyMeter.md) | controls/Display · Meter | home | EnergyMeterProps |
| [SmartHome](components/SmartHome.md) | scenes/SmartHome · SmartHome | scenarios | SmartHomeProps |
| [ProductCard](components/ProductCard.md) | sections/Commerce · ProductCard | shop | ProductCardProps |
| [VariantPicker](components/VariantPicker.md) | controls/Choices · Segments | shop | VariantPickerProps |
| [PromoCode](components/PromoCode.md) | sections/Commerce · PromoCode | shop | PromoCodeProps |
| [DeliveryChoice](components/DeliveryChoice.md) | controls/Choices · Segments | shop | DeliveryChoiceProps |
| [PickupPoint](components/PickupPoint.md) | controls/Choices · Segments | shop | PickupPointProps |
| [OrderSummary](components/OrderSummary.md) | sections/Commerce · OrderSummary | shop | OrderSummaryProps |
| [OrderTracker](components/OrderTracker.md) | controls/Choices · Steps | shop | OrderTrackerProps |
| [CheckoutFlow](components/CheckoutFlow.md) | scenes/CheckoutFlow · CheckoutFlow | scenarios | CheckoutFlowProps |
| [LeadScore](components/LeadScore.md) | controls/Display · Meter | crm | LeadScoreProps |
| [DuplicateReview](components/DuplicateReview.md) | controls/Display · Comparison | crm | DuplicateReviewProps |
| [MetricQuery](components/MetricQuery.md) | controls/Fields · TextEntry | monitoring | MetricQueryProps |
| [MegaMenu](components/MegaMenu.md) | navigation/Navigation · Sidebar | web | MegaMenuProps |
| [LanguageMenu](components/LanguageMenu.md) | controls/Choices · SingleChoice | web | LanguageMenuProps |
| [MediaCarousel](components/MediaCarousel.md) | sections/Content · MediaCarousel | web | MediaCarouselProps |
| [CookiePreferences](components/CookiePreferences.md) | controls/Choices · CheckGroup | web | CookiePreferencesProps |
| [BentoFeature](components/BentoFeature.md) | sections/Content · FeatureGrid | landing | BentoFeatureProps |
| [Testimonial](components/Testimonial.md) | sections/Content · ArticleCard | landing | TestimonialProps |
| [AutomationRule](components/AutomationRule.md) | controls/Filter · FilterCondition | home | AutomationRuleProps |
| [RatingBreakdown](components/RatingBreakdown.md) | controls/Display · Totals | shop | RatingBreakdownProps |
| [WishlistButton](components/WishlistButton.md) | controls/Actions · Toggle | shop | WishlistButtonProps |
| [MiniCart](components/MiniCart.md) | sections/Commerce · MiniCart | shop | MiniCartProps |
| [TextButton](components/TextButton.md) | controls/Actions · TextButton | text | TextButtonProps |
| [FloatingAction](components/FloatingAction.md) | controls/Actions · FloatingAction | fab | FloatingActionProps |
| [ToggleButton](components/ToggleButton.md) | controls/Actions · Toggle | toggle | ToggleButtonProps |
| [ActionTile](components/ActionTile.md) | controls/Actions · Toggle | tile | ActionTileProps |
| [LoadingButton](components/LoadingButton.md) | controls/Actions · Run | busy | LoadingButtonProps |
| [IconLabel](components/IconLabel.md) | controls/Accessibility · IconLabel | tile | IconLabelProps |
| [ConfirmButton](components/ConfirmButton.md) | controls/Actions · Confirm | confirm | ConfirmButtonProps |
| [CopyButton](components/CopyButton.md) | controls/Actions · Copy | copy | CopyButtonProps |
| [CounterButton](components/CounterButton.md) | controls/Numbers · Measure | qty | CounterButtonProps |
| [DropdownButton](components/DropdownButton.md) | controls/Choices · SingleChoice | menu | DropdownButtonProps |
| [Toolbar](components/Toolbar.md) | controls/Actions · Commands | tool | ToolbarProps |
| [ActionRail](components/ActionRail.md) | controls/Actions · Commands | rail | ActionRailProps |
| [ToggleGroup](components/ToggleGroup.md) | controls/Choices · ToggleList | multi | ToggleGroupProps |
| [AvatarGroup](components/AvatarGroup.md) | controls/Display · Avatars | team | AvatarGroupProps |
| [PresenceDot](components/PresenceDot.md) | controls/Accessibility · PresenceDot | presence | PresenceDotProps |
| [BadgeCounter](components/BadgeCounter.md) | base/display/Badge · Badge | badge | BadgeCounterProps |
| [NotificationDot](components/NotificationDot.md) | controls/Accessibility · NotificationDot | dot | NotificationDotProps |
| [DismissibleChip](components/DismissibleChip.md) | controls/Editors · Tokens | tags | DismissibleChipProps |
| [Keycap](components/Keycap.md) | controls/Display · Keys | key | KeycapProps |
| [KeyboardHint](components/KeyboardHint.md) | controls/Display · Keys | key | KeyboardHintProps |
| [KbdSequence](components/KbdSequence.md) | controls/Display · Keys | key | KbdSequenceProps |
| [ColorSwatch](components/ColorSwatch.md) | controls/Display · Swatches | colors | ColorSwatchProps |
| [ColorRamp](components/ColorRamp.md) | controls/Display · Gradient | ramp | ColorRampProps |
| [IconStack](components/IconStack.md) | controls/Display · Icons | glyph | IconStackProps |
| [RatioBox](components/RatioBox.md) | controls/Display · Aspect | aspect | RatioBoxProps |
| [TruncateText](components/TruncateText.md) | controls/Display · Quote | quote | TruncateTextProps |
| [VisuallyHidden](components/VisuallyHidden.md) | controls/Accessibility · VisuallyHidden | a11y | VisuallyHiddenProps |
| [SeparatorLabel](components/SeparatorLabel.md) | base/display/Divider · Divider | divider | SeparatorLabelProps |
| [DragHandle](components/DragHandle.md) | controls/Choices · Reorder | reorder | DragHandleProps |
| [FocusRing](components/FocusRing.md) | controls/Accessibility · FocusRing | focus | FocusRingProps |
| [SurfaceLayer](components/SurfaceLayer.md) | controls/Display · Aspect | layers | SurfaceLayerProps |
| [Combobox](components/Combobox.md) | controls/Choices · SingleChoice | select | ComboboxProps |
| [TeamPicker](components/TeamPicker.md) | controls/Choices · ToggleList | multi | TeamPickerProps |
| [CountryPicker](components/CountryPicker.md) | controls/Choices · SingleChoice | select | CountryPickerProps |
| [CitySuggest](components/CitySuggest.md) | controls/Choices · FilterList | search | CitySuggestProps |
| [TimezonePicker](components/TimezonePicker.md) | controls/Choices · SingleChoice | select | TimezonePickerProps |
| [CurrencyInput](components/CurrencyInput.md) | controls/Numbers · Measure | unit | CurrencyInputProps |
| [PercentInput](components/PercentInput.md) | controls/Numbers · Range | range | PercentInputProps |
| [QuantityStepper](components/QuantityStepper.md) | controls/Numbers · Measure | qty | QuantityStepperProps |
| [OtpInput](components/OtpInput.md) | controls/Fields · Digits | otp | OtpInputProps |
| [PinPad](components/PinPad.md) | controls/Fields · PinPad | keypad | PinPadProps |
| [PhoneInput](components/PhoneInput.md) | controls/Fields · Phone | phone | PhoneInputProps |
| [EmailInput](components/EmailInput.md) | controls/Fields · Email | email | EmailInputProps |
| [UrlInput](components/UrlInput.md) | controls/Fields · Url | url | UrlInputProps |
| [IpAddressInput](components/IpAddressInput.md) | controls/Fields · AddressIP | ip | IpAddressInputProps |
| [DurationInput](components/DurationInput.md) | controls/Numbers · Measure | unit | DurationInputProps |
| [MonthPicker](components/MonthPicker.md) | controls/Choices · SingleChoice | picker | MonthPickerProps |
| [YearPicker](components/YearPicker.md) | controls/Choices · SingleChoice | picker | YearPickerProps |
| [WeekdayPicker](components/WeekdayPicker.md) | controls/Choices · ToggleList | multi | WeekdayPickerProps |
| [CalendarGrid](components/CalendarGrid.md) | controls/Numbers · CalendarDay | calendar | CalendarGridProps |
| [TimeSlots](components/TimeSlots.md) | controls/Choices · SingleChoice | picker | TimeSlotsProps |
| [RangeSlider](components/RangeSlider.md) | controls/Numbers · Interval | dual | RangeSliderProps |
| [RatingInput](components/RatingInput.md) | controls/Actions · Score | rate | RatingInputProps |
| [NpsScale](components/NpsScale.md) | controls/Actions · NpsScale | nps | NpsScaleProps |
| [ChoiceCards](components/ChoiceCards.md) | controls/Choices · Tiles | choice | ChoiceCardsProps |
| [TriStateCheckbox](components/TriStateCheckbox.md) | controls/Choices · CheckGroup | tri | TriStateCheckboxProps |
| [TreeSelect](components/TreeSelect.md) | navigation/Navigation · TreeNavigation | hierarchy | TreeSelectProps |
| [TagInput](components/TagInput.md) | controls/Editors · Tokens | tags | TagInputProps |
| [Mentions](components/Mentions.md) | controls/Choices · Suggestion | mention | MentionsProps |
| [SearchTokens](components/SearchTokens.md) | controls/Editors · Tokens | tokens | SearchTokensProps |
| [PasswordMeter](components/PasswordMeter.md) | controls/Fields · PasswordStrength | strength | PasswordMeterProps |
| [FileDropzone](components/FileDropzone.md) | controls/Editors · FileDrop | upload | FileDropzoneProps |
| [FileQueue](components/FileQueue.md) | controls/Choices · Reorder | queue | FileQueueProps |
| [SignaturePad](components/SignaturePad.md) | controls/Editors · Signature | draw | SignaturePadProps |
| [RichTextToolbar](components/RichTextToolbar.md) | controls/Choices · ToggleList | format | RichTextToolbarProps |
| [MarkdownPreview](components/MarkdownPreview.md) | controls/Editors · Markdown | markdown | MarkdownPreviewProps |
| [StepMarker](components/StepMarker.md) | controls/Choices · Steps | history | StepMarkerProps |
| [FormStepper](components/FormStepper.md) | controls/Choices · Steps | wizard | FormStepperProps |
| [RepeaterField](components/RepeaterField.md) | controls/Editors · Repeater | repeat | RepeaterFieldProps |
| [AddressInput](components/AddressInput.md) | controls/Editors · Repeater | address | AddressInputProps |
| [NavigationRail](components/NavigationRail.md) | controls/Actions · Commands | rail | NavigationRailProps |
| [BottomNavigation](components/BottomNavigation.md) | controls/Actions · Commands | dock | BottomNavigationProps |
| [SideMenuGroups](components/SideMenuGroups.md) | navigation/Navigation · TreeNavigation | hierarchy | SideMenuGroupsProps |
| [MegaNavigation](components/MegaNavigation.md) | controls/Choices · SingleChoice | menu | MegaNavigationProps |
| [TabOverflow](components/TabOverflow.md) | controls/Choices · Segments | overflow | TabOverflowProps |
| [ClosableTabs](components/ClosableTabs.md) | controls/Editors · Tokens | tags | ClosableTabsProps |
| [VerticalTabs](components/VerticalTabs.md) | controls/Choices · Segments | nav | VerticalTabsProps |
| [ScrollSpy](components/ScrollSpy.md) | controls/Choices · Segments | nav | ScrollSpyProps |
| [AnchorLinks](components/AnchorLinks.md) | controls/Choices · Segments | trail | AnchorLinksProps |
| [PathBar](components/PathBar.md) | navigation/Navigation · Breadcrumbs | crumb | PathBarProps |
| [BreadcrumbOverflow](components/BreadcrumbOverflow.md) | navigation/Navigation · Breadcrumbs | crumb | BreadcrumbOverflowProps |
| [PageJumper](components/PageJumper.md) | navigation/Navigation · Pagination | pager | PageJumperProps |
| [CursorPagination](components/CursorPagination.md) | navigation/Navigation · Pagination | pager | CursorPaginationProps |
| [LoadMore](components/LoadMore.md) | controls/Actions · Feed | feed | LoadMoreProps |
| [WizardRail](components/WizardRail.md) | controls/Choices · Steps | steps | WizardRailProps |
| [ViewSwitcher](components/ViewSwitcher.md) | controls/Choices · Segments | views | ViewSwitcherProps |
| [ProjectSwitcher](components/ProjectSwitcher.md) | controls/Choices · SingleChoice | select | ProjectSwitcherProps |
| [HistoryMenu](components/HistoryMenu.md) | controls/Choices · SingleChoice | menu | HistoryMenuProps |
| [QuickLinks](components/QuickLinks.md) | controls/Choices · Tiles | tiles | QuickLinksProps |
| [SkipLink](components/SkipLink.md) | controls/Accessibility · SkipLink | focus | SkipLinkProps |
| [CommandList](components/CommandList.md) | controls/Choices · FilterList | search | CommandListProps |
| [SplitNavigation](components/SplitNavigation.md) | controls/Choices · Segments | nav | SplitNavigationProps |
| [Snackbar](components/Snackbar.md) | controls/Actions · Notice | undo | SnackbarProps |
| [InlineAlert](components/InlineAlert.md) | controls/Actions · Notice | banner | InlineAlertProps |
| [Callout](components/Callout.md) | controls/Actions · Notice | banner | CalloutProps |
| [StatusBanner](components/StatusBanner.md) | controls/Actions · Notice | banner | StatusBannerProps |
| [RetryPanel](components/RetryPanel.md) | controls/Actions · Run | retry | RetryPanelProps |
| [ProgressRing](components/ProgressRing.md) | controls/Display · ProgressRing | ring | ProgressRingProps |
| [StepProgress](components/StepProgress.md) | controls/Choices · Steps | steps | StepProgressProps |
| [IndeterminateProgress](components/IndeterminateProgress.md) | controls/Display · IndeterminateProgress | busy | IndeterminateProgressProps |
| [UploadProgress](components/UploadProgress.md) | controls/UploadProgress · UploadProgress | queue | UploadProgressProps |
| [TaskCenter](components/TaskCenter.md) | controls/Choices · ToggleList | tasks | TaskCenterProps |
| [SkeletonTable](components/SkeletonTable.md) | base/display/Skeleton · Skeleton | loading | SkeletonTableProps |
| [SkeletonCard](components/SkeletonCard.md) | base/display/Skeleton · Skeleton | loading | SkeletonCardProps |
| [EmptySearch](components/EmptySearch.md) | controls/Choices · FilterList | search | EmptySearchProps |
| [AccessDenied](components/AccessDenied.md) | controls/Actions · Notice | denied | AccessDeniedProps |
| [UnsavedChanges](components/UnsavedChanges.md) | controls/Actions · Confirm | confirm | UnsavedChangesProps |
| [ErrorSummary](components/ErrorSummary.md) | controls/Actions · Notice | errors | ErrorSummaryProps |
| [Coachmark](components/Coachmark.md) | controls/Actions · Notice | stepHint | CoachmarkProps |
| [TourSteps](components/TourSteps.md) | controls/Choices · Steps | wizard | TourStepsProps |
| [HoverCard](components/HoverCard.md) | controls/Choices · SingleChoice | person | HoverCardProps |
| [ActionSheet](components/ActionSheet.md) | controls/Choices · SingleChoice | menu | ActionSheetProps |
| [Radar](components/Radar.md) | charts/Radial · Radar | radar | RadarProps |
| [PolarArea](components/PolarArea.md) | charts/Radial · PolarArea | polar | PolarAreaProps |
| [RadialBar](components/RadialBar.md) | charts/Radial · Gauge | radial | RadialBarProps |
| [Sunburst](components/Sunburst.md) | charts/Radial · Donut | sun | SunburstProps |
| [Chord](components/Chord.md) | charts/Hierarchy · Chord | chord | ChordProps |
| [RoseWind](components/RoseWind.md) | charts/Radial · PolarArea | rose | RoseWindProps |
| [CircularProgress](components/CircularProgress.md) | charts/Radial · Gauge | concentric | CircularProgressProps |
| [SemiDonut](components/SemiDonut.md) | charts/Radial · SemiDonut | semi | SemiDonutProps |
| [Waffle](components/Waffle.md) | charts/Heatmap · Waffle | waffle | WaffleProps |
| [CalendarHeatmap](components/CalendarHeatmap.md) | charts/Heatmap · Heatmap | calendarHeat | CalendarHeatmapProps |
| [DotMatrix](components/DotMatrix.md) | charts/Heatmap · DotMatrix | dots | DotMatrixProps |
| [UnitChart](components/UnitChart.md) | charts/Heatmap · Waffle | unitChart | UnitChartProps |
| [Hexbin](components/Hexbin.md) | charts/Heatmap · Hexbin | hex | HexbinProps |
| [CorrelationMatrix](components/CorrelationMatrix.md) | charts/Heatmap · Heatmap | corr | CorrelationMatrixProps |
| [ConfusionMatrix](components/ConfusionMatrix.md) | charts/Heatmap · Heatmap | confusion | ConfusionMatrixProps |
| [Marimekko](components/Marimekko.md) | charts/Hierarchy · Treemap | mekko | MarimekkoProps |
| [Streamgraph](components/Streamgraph.md) | charts/Comparisons · Streamgraph | stream | StreamgraphProps |
| [Ridgeline](components/Ridgeline.md) | charts/Distributions · Ridgeline | ridges | RidgelineProps |
| [ViolinPlot](components/ViolinPlot.md) | charts/Distributions · ViolinPlot | violin | ViolinPlotProps |
| [DensityCurve](components/DensityCurve.md) | charts/Distributions · DensityCurve | density | DensityCurveProps |
| [ConfidenceBand](components/ConfidenceBand.md) | charts/Ranges · ConfidenceBand | band | ConfidenceBandProps |
| [ForecastFan](components/ForecastFan.md) | charts/Ranges · ConfidenceBand | fan | ForecastFanProps |
| [StepChart](components/StepChart.md) | charts/Series · StepChart | stair | StepChartProps |
| [Lollipop](components/Lollipop.md) | charts/Bars · Lollipop | lollipop | LollipopProps |
| [Dumbbell](components/Dumbbell.md) | charts/Ranges · ErrorBars | dumbbell | DumbbellProps |
| [BumpChart](components/BumpChart.md) | charts/Comparisons · BumpChart | bump | BumpChartProps |
| [SlopeChart](components/SlopeChart.md) | charts/Series · TimeSeries | slope | SlopeChartProps |
| [ConnectedScatter](components/ConnectedScatter.md) | charts/Comparisons · ConnectedScatter | trace | ConnectedScatterProps |
| [ParallelCoordinates](components/ParallelCoordinates.md) | charts/Comparisons · ParallelCoordinates | parallel | ParallelCoordinatesProps |
| [BulletChart](components/BulletChart.md) | charts/Comparisons · BulletChart | bullet | BulletChartProps |
| [FunnelChart](components/FunnelChart.md) | charts/Bars · FunnelChart | funnel | FunnelChartProps |
| [Pyramid](components/Pyramid.md) | charts/Bars · FunnelChart | pyramid | PyramidProps |
| [PopulationMirror](components/PopulationMirror.md) | charts/Comparisons · PopulationMirror | mirror | PopulationMirrorProps |
| [DivergingBar](components/DivergingBar.md) | charts/Bars · GroupedBar | diverge | DivergingBarProps |
| [RangeBars](components/RangeBars.md) | charts/Ranges · RangeBars | intervals | RangeBarsProps |
| [ParetoChart](components/ParetoChart.md) | charts/Distributions · ParetoChart | pareto | ParetoChartProps |
| [MosaicPlot](components/MosaicPlot.md) | charts/Hierarchy · Treemap | mosaic | MosaicPlotProps |
| [GanttChart](components/GanttChart.md) | charts/Ranges · RangeBars | gantt | GanttChartProps |
| [SwimlaneChart](components/SwimlaneChart.md) | charts/Ranges · RangeBars | swim | SwimlaneChartProps |
| [OHLC](components/OHLC.md) | charts/Comparisons · OHLC | ticks | OHLCProps |
| [DepthChart](components/DepthChart.md) | charts/Series · Area | depth | DepthChartProps |
| [SparkBars](components/SparkBars.md) | charts/Bars · GroupedBar | spark | SparkBarsProps |
| [WinLoss](components/WinLoss.md) | charts/Comparisons · WinLoss | wins | WinLossProps |
| [HorizonChart](components/HorizonChart.md) | charts/Series · Area | horizon | HorizonChartProps |
| [CyclePlot](components/CyclePlot.md) | charts/Series · TimeSeries | cycle | CyclePlotProps |
| [CumulativeFlow](components/CumulativeFlow.md) | charts/Comparisons · CumulativeFlow | cumulative | CumulativeFlowProps |
| [ControlChart](components/ControlChart.md) | charts/Series · Thresholds | control | ControlChartProps |
| [ErrorBars](components/ErrorBars.md) | charts/Ranges · ErrorBars | errorbar | ErrorBarsProps |
| [DistributionStrip](components/DistributionStrip.md) | charts/Distributions · DistributionStrip | strip | DistributionStripProps |
| [EventRaster](components/EventRaster.md) | charts/Heatmap · Heatmap | raster | EventRasterProps |
| [RackElevation](components/RackElevation.md) | controls/Choices · Tiles | rack | RackElevationProps |
| [PortBank](components/PortBank.md) | controls/Choices · Tiles | matrix | PortBankProps |
| [CableTrace](components/CableTrace.md) | controls/Choices · Steps | path | CableTraceProps |
| [VlanPicker](components/VlanPicker.md) | controls/Choices · SingleChoice | select | VlanPickerProps |
| [RouteTrace](components/RouteTrace.md) | controls/Choices · Steps | path | RouteTraceProps |
| [LatencyProbe](components/LatencyProbe.md) | controls/Display · Meter | scan | LatencyProbeProps |
| [TrafficPair](components/TrafficPair.md) | controls/Display · Comparison | compare | TrafficPairProps |
| [ReplicationLag](components/ReplicationLag.md) | controls/Display · Meter | scan | ReplicationLagProps |
| [PoolQuota](components/PoolQuota.md) | controls/Numbers · Range | range | PoolQuotaProps |
| [CacheTiers](components/CacheTiers.md) | controls/Display · Totals | stacks | CacheTiersProps |
| [DiskWear](components/DiskWear.md) | controls/Display · Meter | ring | DiskWearProps |
| [RaidStripe](components/RaidStripe.md) | controls/Choices · Tiles | matrix | RaidStripeProps |
| [SmartAttributes](components/SmartAttributes.md) | controls/Choices · ToggleList | tasks | SmartAttributesProps |
| [HostMapping](components/HostMapping.md) | controls/Choices · Tiles | matrix | HostMappingProps |
| [SnapshotLine](components/SnapshotLine.md) | controls/Choices · Steps | history | SnapshotLineProps |
| [FailoverSwitch](components/FailoverSwitch.md) | controls/Choices · Tiles | choice | FailoverSwitchProps |
| [QuorumPanel](components/QuorumPanel.md) | controls/Display · Avatars | team | QuorumPanelProps |
| [PowerRedundancy](components/PowerRedundancy.md) | controls/Display · Comparison | compare | PowerRedundancyProps |
| [ThermalMap](components/ThermalMap.md) | controls/Choices · Tiles | matrix | ThermalMapProps |
| [FanSpeed](components/FanSpeed.md) | controls/Numbers · Range | dial | FanSpeedProps |
| [BatteryRuntime](components/BatteryRuntime.md) | controls/Display · Meter | ring | BatteryRuntimeProps |
| [Hypervisor](components/Hypervisor.md) | controls/Choices · Tiles | rack | HypervisorProps |
| [ContainerStack](components/ContainerStack.md) | controls/Display · Totals | stacks | ContainerStackProps |
| [BackupWindow](components/BackupWindow.md) | controls/Numbers · CalendarDay | calendar | BackupWindowProps |
| [ClusterTopology](components/ClusterTopology.md) | controls/Choices · Tiles | net | ClusterTopologyProps |
| [NetworkFabric](components/NetworkFabric.md) | controls/Choices · Tiles | net | NetworkFabricProps |
| [LinkAggregation](components/LinkAggregation.md) | controls/Display · Comparison | compare | LinkAggregationProps |
| [ProvisioningForm](components/ProvisioningForm.md) | controls/Choices · Steps | wizard | ProvisioningFormProps |
| [FirmwareQueue](components/FirmwareQueue.md) | controls/Choices · Reorder | queue | FirmwareQueueProps |
| [MaintenanceLock](components/MaintenanceLock.md) | controls/Actions · Confirm | confirm | MaintenanceLockProps |
| [RuleGraph](components/RuleGraph.md) | controls/Choices · Tiles | net | RuleGraphProps |
| [WorkflowBuilder](components/WorkflowBuilder.md) | controls/Choices · Steps | path | WorkflowBuilderProps |
| [NodePalette](components/NodePalette.md) | controls/Choices · Tiles | tiles | NodePaletteProps |
| [LayerManager](components/LayerManager.md) | controls/Choices · Reorder | reorder | LayerManagerProps |
| [SnapGrid](components/SnapGrid.md) | controls/Choices · Tiles | matrix | SnapGridProps |
| [ZoomControl](components/ZoomControl.md) | controls/Numbers · Range | range | ZoomControlProps |
| [MiniMap](components/MiniMap.md) | controls/Choices · Tiles | map | MiniMapProps |
| [DiffViewer](components/DiffViewer.md) | controls/Display · Comparison | diff | DiffViewerProps |
| [MergeConflict](components/MergeConflict.md) | controls/Choices · Tiles | choice | MergeConflictProps |
| [JsonTree](components/JsonTree.md) | navigation/Navigation · TreeNavigation | hierarchy | JsonTreeProps |
| [CodeEditor](components/CodeEditor.md) | controls/Editors · Markdown | markdown | CodeEditorProps |
| [QueryEditor](components/QueryEditor.md) | controls/Editors · Tokens | tokens | QueryEditorProps |
| [MacroRecorder](components/MacroRecorder.md) | controls/Choices · Steps | steps | MacroRecorderProps |
| [GlobalSearch](components/GlobalSearch.md) | controls/Choices · FilterList | search | GlobalSearchProps |
| [SavedLayouts](components/SavedLayouts.md) | controls/Choices · Segments | views | SavedLayoutsProps |
| [RoleDesigner](components/RoleDesigner.md) | controls/Choices · CheckGroup | tri | RoleDesignerProps |
| [TokenEditor](components/TokenEditor.md) | controls/Display · Swatches | colors | TokenEditorProps |
| [FontInspector](components/FontInspector.md) | controls/Numbers · Range | range | FontInspectorProps |
| [PanelDock](components/PanelDock.md) | controls/Actions · Commands | dock | PanelDockProps |
| [HotkeyCapture](components/HotkeyCapture.md) | controls/Editors · Hotkey | key | HotkeyCaptureProps |
| [UndoHistory](components/UndoHistory.md) | controls/Choices · Steps | history | UndoHistoryProps |
| [MultiCursor](components/MultiCursor.md) | controls/Display · Avatars | team | MultiCursorProps |
| [CommentPin](components/CommentPin.md) | controls/Choices · Suggestion | mention | CommentPinProps |
| [IntegrationSetup](components/IntegrationSetup.md) | controls/Choices · Steps | wizard | IntegrationSetupProps |
| [SessionManager](components/SessionManager.md) | controls/Choices · ToggleList | tasks | SessionManagerProps |
| [LogTail](components/LogTail.md) | controls/Actions · Feed | feed | LogTailProps |
| [WorkloadGauge](components/WorkloadGauge.md) | controls/Display · Meter | ring | WorkloadGaugeProps |
| [ProjectMilestone](components/ProjectMilestone.md) | controls/Choices · Steps | path | ProjectMilestoneProps |
| [TeamDashboard](components/TeamDashboard.md) | controls/Display · Totals | sheet | TeamDashboardProps |
| [ExpenseSplit](components/ExpenseSplit.md) | controls/Display · Totals | stacks | ExpenseSplitProps |
| [ProfitDelta](components/ProfitDelta.md) | controls/Display · Comparison | compare | ProfitDeltaProps |
| [FinanceOverview](components/FinanceOverview.md) | controls/Display · Totals | sheet | FinanceOverviewProps |
| [AssigneePicker](components/AssigneePicker.md) | controls/Choices · SingleChoice | person | AssigneePickerProps |
| [TaskTile](components/TaskTile.md) | controls/Choices · ToggleList | tasks | TaskTileProps |
| [ProjectHome](components/ProjectHome.md) | controls/Display · Totals | sheet | ProjectHomeProps |
| [InvoiceStatus](components/InvoiceStatus.md) | controls/Choices · Steps | steps | InvoiceStatusProps |
| [CreditBalance](components/CreditBalance.md) | controls/Display · Meter | ring | CreditBalanceProps |
| [PaymentPicker](components/PaymentPicker.md) | controls/Choices · Tiles | choice | PaymentPickerProps |
| [CustomerPortal](components/CustomerPortal.md) | controls/Display · Totals | sheet | CustomerPortalProps |
| [IncidentSeverity](components/IncidentSeverity.md) | controls/Choices · Tiles | choice | IncidentSeverityProps |
| [SlaClock](components/SlaClock.md) | controls/Display · Meter | scan | SlaClockProps |
| [EscalationChain](components/EscalationChain.md) | controls/Choices · Steps | path | EscalationChainProps |
| [ServiceDesk](components/ServiceDesk.md) | controls/Display · Totals | sheet | ServiceDeskProps |
| [RoomSelector](components/RoomSelector.md) | controls/Choices · Tiles | map | RoomSelectorProps |
| [CapacityPicker](components/CapacityPicker.md) | controls/Numbers · Measure | qty | CapacityPickerProps |
| [BookingPage](components/BookingPage.md) | controls/Numbers · CalendarDay | calendar | BookingPageProps |
| [UserSwitcher](components/UserSwitcher.md) | controls/Choices · SingleChoice | person | UserSwitcherProps |
| [SignInPage](components/SignInPage.md) | controls/Choices · Steps | wizard | SignInPageProps |
| [InviteField](components/InviteField.md) | controls/Fields · Email | email | InviteFieldProps |
| [WelcomePage](components/WelcomePage.md) | controls/Display · Aspect | cover | WelcomePageProps |
| [CatalogSort](components/CatalogSort.md) | controls/Choices · SingleChoice | select | CatalogSortProps |
| [ColorVariant](components/ColorVariant.md) | controls/Display · Swatches | colors | ColorVariantProps |
| [AddToBasket](components/AddToBasket.md) | controls/Numbers · Measure | qty | AddToBasketProps |
| [ProductCatalog](components/ProductCatalog.md) | controls/Choices · Tiles | gallery | ProductCatalogProps |
| [TopicChips](components/TopicChips.md) | controls/Choices · ToggleList | multi | TopicChipsProps |
| [FileTypePicker](components/FileTypePicker.md) | controls/Choices · SingleChoice | select | FileTypePickerProps |
| [MediaLibrary](components/MediaLibrary.md) | controls/Choices · Tiles | gallery | MediaLibraryProps |
| [LearningHub](components/LearningHub.md) | controls/Display · Totals | sheet | LearningHubProps |
| [HomeModes](components/HomeModes.md) | controls/Choices · Tiles | choice | HomeModesProps |
| [Dimmer](components/Dimmer.md) | controls/Numbers · Range | dial | DimmerProps |
| [HumidityGauge](components/HumidityGauge.md) | controls/Display · Meter | ring | HumidityGaugeProps |
| [HomeDashboard](components/HomeDashboard.md) | controls/Choices · Tiles | gallery | HomeDashboardProps |
| [KanbanLane](components/KanbanLane.md) | controls/Choices · Reorder | reorder | KanbanLaneProps |
| [PriorityPicker](components/PriorityPicker.md) | controls/Choices · Tiles | choice | PriorityPickerProps |
| [TimeBudget](components/TimeBudget.md) | controls/Numbers · Range | range | TimeBudgetProps |
| [TaskDependency](components/TaskDependency.md) | controls/Choices · Tiles | net | TaskDependencyProps |
| [ReleaseChecklist](components/ReleaseChecklist.md) | controls/Choices · CheckGroup | tri | ReleaseChecklistProps |
| [CostEstimator](components/CostEstimator.md) | controls/Numbers · Measure | unit | CostEstimatorProps |
| [PaymentRoute](components/PaymentRoute.md) | controls/Choices · Steps | path | PaymentRouteProps |
| [TaxSelector](components/TaxSelector.md) | controls/Choices · SingleChoice | select | TaxSelectorProps |
| [CurrencyPair](components/CurrencyPair.md) | controls/Display · Comparison | compare | CurrencyPairProps |
| [LedgerDiff](components/LedgerDiff.md) | controls/Display · Comparison | diff | LedgerDiffProps |
| [ReceiptField](components/ReceiptField.md) | controls/Numbers · Measure | unit | ReceiptFieldProps |
| [CalendarAgenda](components/CalendarAgenda.md) | controls/Actions · Feed | feed | CalendarAgendaProps |
| [AvailabilityGrid](components/AvailabilityGrid.md) | controls/Choices · Tiles | matrix | AvailabilityGridProps |
| [ShiftRoster](components/ShiftRoster.md) | controls/Choices · Tiles | rack | ShiftRosterProps |
| [RecurringRule](components/RecurringRule.md) | controls/Choices · ToggleList | multi | RecurringRuleProps |
| [Waitlist](components/Waitlist.md) | controls/Choices · Reorder | queue | WaitlistProps |
| [CheckIn](components/CheckIn.md) | controls/Fields · Digits | otp | CheckInProps |
| [ResourceTimeline](components/ResourceTimeline.md) | controls/Choices · Steps | history | ResourceTimelineProps |
| [RouteStops](components/RouteStops.md) | controls/Choices · Reorder | reorder | RouteStopsProps |
| [AssetThumbnail](components/AssetThumbnail.md) | controls/Display · Aspect | aspect | AssetThumbnailProps |
| [VersionPicker](components/VersionPicker.md) | controls/Choices · SingleChoice | menu | VersionPickerProps |
| [CompareSlider](components/CompareSlider.md) | controls/Numbers · Interval | dual | CompareSliderProps |
| [FilePermission](components/FilePermission.md) | controls/Choices · Tiles | choice | FilePermissionProps |
| [AttachmentStrip](components/AttachmentStrip.md) | controls/Choices · Tiles | gallery | AttachmentStripProps |
| [MessageComposer](components/MessageComposer.md) | controls/Choices · Suggestion | mention | MessageComposerProps |
| [ReactionBar](components/ReactionBar.md) | controls/Choices · ToggleList | multi | ReactionBarProps |
| [ReadReceipt](components/ReadReceipt.md) | controls/Display · Avatars | team | ReadReceiptProps |
| [NotificationRules](components/NotificationRules.md) | controls/Choices · CheckGroup | tri | NotificationRulesProps |
| [LocalizationPreview](components/LocalizationPreview.md) | controls/Choices · Segments | seg | LocalizationPreviewProps |
| [WorkspaceDock](components/WorkspaceDock.md) | controls/Actions · Commands | dock | WorkspaceDockProps |
| [DesktopIcon](components/DesktopIcon.md) | controls/Actions · Toggle | tile | DesktopIconProps |
| [WindowControls](components/WindowControls.md) | controls/Actions · Commands | tool | WindowControlsProps |
| [WindowSwitcher](components/WindowSwitcher.md) | controls/Choices · Tiles | gallery | WindowSwitcherProps |
| [VolumeMixer](components/VolumeMixer.md) | controls/Choices · ToggleList | tasks | VolumeMixerProps |
| [ScreenBrightness](components/ScreenBrightness.md) | controls/Numbers · Range | range | ScreenBrightnessProps |
| [NetworkChooser](components/NetworkChooser.md) | controls/Choices · SingleChoice | select | NetworkChooserProps |
| [PowerMenu](components/PowerMenu.md) | controls/Choices · SingleChoice | menu | PowerMenuProps |
| [LockScreen](components/LockScreen.md) | controls/Fields · PinPad | keypad | LockScreenProps |
| [DiskUsage](components/DiskUsage.md) | controls/Display · Totals | stacks | DiskUsageProps |
| [FileTransfer](components/FileTransfer.md) | controls/Choices · Reorder | queue | FileTransferProps |
| [AppPermissions](components/AppPermissions.md) | controls/Choices · CheckGroup | tri | AppPermissionsProps |
| [ClipboardHistory](components/ClipboardHistory.md) | controls/Actions · Feed | feed | ClipboardHistoryProps |
| [DisplayLayout](components/DisplayLayout.md) | controls/Choices · Tiles | map | DisplayLayoutProps |
| [SystemMonitor](components/SystemMonitor.md) | controls/Display · Totals | sheet | SystemMonitorProps |
| [UpdatePrompt](components/UpdatePrompt.md) | controls/Actions · Notice | banner | UpdatePromptProps |
| [WallpaperChooser](components/WallpaperChooser.md) | controls/Display · Swatches | colors | WallpaperChooserProps |
| [PrinterQueue](components/PrinterQueue.md) | controls/Choices · Reorder | reorder | PrinterQueueProps |
| [LanguageBar](components/LanguageBar.md) | controls/Choices · Segments | seg | LanguageBarProps |
| [DealPipeline](components/DealPipeline.md) | controls/Choices · Steps | path | DealPipelineProps |
| [ForecastCard](components/ForecastCard.md) | controls/Display · Totals | sheet | ForecastCardProps |
| [SalesTarget](components/SalesTarget.md) | controls/Display · Meter | ring | SalesTargetProps |
| [DealValue](components/DealValue.md) | controls/Numbers · Measure | unit | DealValueProps |
| [FollowUp](components/FollowUp.md) | controls/Choices · SingleChoice | picker | FollowUpProps |
| [CallPanel](components/CallPanel.md) | controls/Choices · SingleChoice | person | CallPanelProps |
| [EmailTemplate](components/EmailTemplate.md) | controls/Choices · SingleChoice | menu | EmailTemplateProps |
| [CompanyTree](components/CompanyTree.md) | navigation/Navigation · TreeNavigation | hierarchy | CompanyTreeProps |
| [AccountTeam](components/AccountTeam.md) | controls/Display · Avatars | team | AccountTeamProps |
| [LeadSource](components/LeadSource.md) | controls/Display · Totals | stacks | LeadSourceProps |
| [ContactMerge](components/ContactMerge.md) | controls/Display · Comparison | diff | ContactMergeProps |
| [CustomerHealth](components/CustomerHealth.md) | controls/Numbers · Range | dial | CustomerHealthProps |
| [ChurnRisk](components/ChurnRisk.md) | controls/Display · Meter | scan | ChurnRiskProps |
| [ClientSegment](components/ClientSegment.md) | controls/Choices · ToggleList | multi | ClientSegmentProps |
| [ProposalWizard](components/ProposalWizard.md) | controls/Choices · Steps | wizard | ProposalWizardProps |
| [DiscountApproval](components/DiscountApproval.md) | controls/Actions · Confirm | confirm | DiscountApprovalProps |
| [CampaignQueue](components/CampaignQueue.md) | controls/Choices · Reorder | queue | CampaignQueueProps |
| [TerritoryMap](components/TerritoryMap.md) | controls/Choices · Tiles | map | TerritoryMapProps |
| [ContactConsent](components/ContactConsent.md) | controls/Choices · CheckGroup | tri | ContactConsentProps |
| [DealLossReason](components/DealLossReason.md) | controls/Choices · SingleChoice | select | DealLossReasonProps |
| [BurnRate](components/BurnRate.md) | controls/Display · Meter | scan | BurnRateProps |
| [ErrorBudget](components/ErrorBudget.md) | controls/Display · Meter | ring | ErrorBudgetProps |
| [LatencyPercentiles](components/LatencyPercentiles.md) | controls/Display · Comparison | compare | LatencyPercentilesProps |
| [IncidentBridge](components/IncidentBridge.md) | controls/Display · Avatars | team | IncidentBridgeProps |
| [AlertTimeline](components/AlertTimeline.md) | controls/Choices · Steps | history | AlertTimelineProps |
| [AnomalyMap](components/AnomalyMap.md) | controls/Choices · Tiles | matrix | AnomalyMapProps |
| [MetricSelector](components/MetricSelector.md) | controls/Choices · SingleChoice | select | MetricSelectorProps |
| [UptimeTarget](components/UptimeTarget.md) | controls/Numbers · Range | range | UptimeTargetProps |
| [ServiceDependency](components/ServiceDependency.md) | controls/Choices · Tiles | net | ServiceDependencyProps |
| [RegionStatus](components/RegionStatus.md) | controls/Choices · Tiles | map | RegionStatusProps |
| [AlertRouting](components/AlertRouting.md) | controls/Choices · ToggleList | multi | AlertRoutingProps |
| [SilenceTimer](components/SilenceTimer.md) | controls/Choices · SingleChoice | picker | SilenceTimerProps |
| [TraceSpan](components/TraceSpan.md) | controls/Display · Comparison | diff | TraceSpanProps |
| [LogFilter](components/LogFilter.md) | controls/Editors · Tokens | tokens | LogFilterProps |
| [DeployMarker](components/DeployMarker.md) | controls/Choices · Steps | history | DeployMarkerProps |
| [ProbeList](components/ProbeList.md) | controls/Choices · ToggleList | tasks | ProbeListProps |
| [CapacityTrend](components/CapacityTrend.md) | controls/Display · Totals | sheet | CapacityTrendProps |
| [WatchList](components/WatchList.md) | controls/Choices · Reorder | reorder | WatchListProps |
| [BrandLockup](components/BrandLockup.md) | controls/Display · Icons | glyph | BrandLockupProps |
| [SectionMenu](components/SectionMenu.md) | controls/Choices · Segments | nav | SectionMenuProps |
| [AuthorByline](components/AuthorByline.md) | controls/Choices · SingleChoice | person | AuthorBylineProps |
| [ArticleCover](components/ArticleCover.md) | controls/Display · Aspect | cover | ArticleCoverProps |
| [PullQuote](components/PullQuote.md) | controls/Display · Quote | quote | PullQuoteProps |
| [Footnote](components/Footnote.md) | controls/Actions · Notice | stepHint | FootnoteProps |
| [ShareMenu](components/ShareMenu.md) | controls/Choices · SingleChoice | menu | ShareMenuProps |
| [RelatedPosts](components/RelatedPosts.md) | controls/Choices · Tiles | gallery | RelatedPostsProps |
| [VideoPoster](components/VideoPoster.md) | controls/Display · Aspect | aspect | VideoPosterProps |
| [AudioChapter](components/AudioChapter.md) | controls/Choices · Steps | history | AudioChapterProps |
| [GlossarySearch](components/GlossarySearch.md) | controls/Choices · FilterList | search | GlossarySearchProps |
| [DocumentationTree](components/DocumentationTree.md) | navigation/Navigation · TreeNavigation | hierarchy | DocumentationTreeProps |
| [CodeSnippet](components/CodeSnippet.md) | controls/Actions · Copy | copy | CodeSnippetProps |
| [DiscussionComposer](components/DiscussionComposer.md) | controls/Choices · Suggestion | mention | DiscussionComposerProps |
| [NewsletterField](components/NewsletterField.md) | controls/Fields · Email | email | NewsletterFieldProps |
| [SocialLinks](components/SocialLinks.md) | controls/Choices · Tiles | tiles | SocialLinksProps |
| [ConsentCenter](components/ConsentCenter.md) | controls/Choices · CheckGroup | tri | ConsentCenterProps |
| [RegionPrompt](components/RegionPrompt.md) | controls/Choices · SingleChoice | select | RegionPromptProps |
| [ThemeToggle](components/ThemeToggle.md) | controls/Choices · Segments | seg | ThemeToggleProps |
| [HeroSplit](components/HeroSplit.md) | controls/Display · Aspect | cover | HeroSplitProps |
| [LogoCloud](components/LogoCloud.md) | controls/Choices · Tiles | tiles | LogoCloudProps |
| [ValueProps](components/ValueProps.md) | controls/Choices · Tiles | gallery | ValuePropsProps |
| [AudienceTabs](components/AudienceTabs.md) | controls/Choices · Segments | seg | AudienceTabsProps |
| [ResultCounter](components/ResultCounter.md) | controls/Display · Meter | scan | ResultCounterProps |
| [BeforeAfter](components/BeforeAfter.md) | controls/Numbers · Interval | dual | BeforeAfterProps |
| [ProductTour](components/ProductTour.md) | controls/Choices · Steps | wizard | ProductTourProps |
| [DemoRequest](components/DemoRequest.md) | controls/Editors · Repeater | address | DemoRequestProps |
| [CaseShowcase](components/CaseShowcase.md) | controls/Display · Aspect | cover | CaseShowcaseProps |
| [SavingsCalculator](components/SavingsCalculator.md) | controls/Numbers · Range | range | SavingsCalculatorProps |
| [PriceSlider](components/PriceSlider.md) | controls/Numbers · Range | range | PriceSliderProps |
| [PlanSelector](components/PlanSelector.md) | controls/Choices · Tiles | choice | PlanSelectorProps |
| [OfferTimer](components/OfferTimer.md) | controls/Display · Meter | ring | OfferTimerProps |
| [FeatureTabs](components/FeatureTabs.md) | controls/Choices · Segments | nav | FeatureTabsProps |
| [IntegrationCloud](components/IntegrationCloud.md) | controls/Choices · Tiles | net | IntegrationCloudProps |
| [CustomerQuote](components/CustomerQuote.md) | controls/Choices · SingleChoice | person | CustomerQuoteProps |
| [LaunchRoadmap](components/LaunchRoadmap.md) | controls/Choices · Steps | path | LaunchRoadmapProps |
| [StickyCta](components/StickyCta.md) | controls/Actions · Toggle | tile | StickyCtaProps |
| [TrustMarkers](components/TrustMarkers.md) | controls/Display · Avatars | team | TrustMarkersProps |
| [RoomSwitcher](components/RoomSwitcher.md) | controls/Choices · Tiles | gallery | RoomSwitcherProps |
| [WhiteBalance](components/WhiteBalance.md) | controls/Numbers · Range | range | WhiteBalanceProps |
| [LightColor](components/LightColor.md) | controls/Display · Swatches | colors | LightColorProps |
| [HeatingSchedule](components/HeatingSchedule.md) | controls/Choices · SingleChoice | picker | HeatingScheduleProps |
| [AirQuality](components/AirQuality.md) | controls/Display · Meter | scan | AirQualityProps |
| [FanModes](components/FanModes.md) | controls/Choices · Segments | seg | FanModesProps |
| [VacuumMap](components/VacuumMap.md) | controls/Choices · Tiles | map | VacuumMapProps |
| [CurtainPosition](components/CurtainPosition.md) | controls/Numbers · Range | range | CurtainPositionProps |
| [DoorSensor](components/DoorSensor.md) | controls/Actions · Toggle | presence | DoorSensorProps |
| [MotionTimeline](components/MotionTimeline.md) | controls/Choices · Steps | history | MotionTimelineProps |
| [LeakDetector](components/LeakDetector.md) | controls/Choices · Tiles | matrix | LeakDetectorProps |
| [EnergyFlow](components/EnergyFlow.md) | controls/Choices · Tiles | net | EnergyFlowProps |
| [SolarGeneration](components/SolarGeneration.md) | controls/Display · Comparison | compare | SolarGenerationProps |
| [WaterUsage](components/WaterUsage.md) | controls/Display · Totals | stacks | WaterUsageProps |
| [DevicePair](components/DevicePair.md) | controls/Choices · Steps | wizard | DevicePairProps |
| [AutomationChain](components/AutomationChain.md) | controls/Choices · Steps | path | AutomationChainProps |
| [ScheduleWeek](components/ScheduleWeek.md) | controls/Choices · ToggleList | multi | ScheduleWeekProps |
| [ProductGallery](components/ProductGallery.md) | controls/Choices · Tiles | gallery | ProductGalleryProps |
| [ProductZoom](components/ProductZoom.md) | controls/Display · Aspect | aspect | ProductZoomProps |
| [SizeGrid](components/SizeGrid.md) | controls/Choices · SingleChoice | picker | SizeGridProps |
| [BundleBuilder](components/BundleBuilder.md) | controls/Choices · ToggleList | multi | BundleBuilderProps |
| [StockLevel](components/StockLevel.md) | controls/Display · Meter | ring | StockLevelProps |
| [PriceHistory](components/PriceHistory.md) | controls/Display · Meter | scan | PriceHistoryProps |
| [InstallmentPicker](components/InstallmentPicker.md) | controls/Choices · Tiles | choice | InstallmentPickerProps |
| [SellerProfile](components/SellerProfile.md) | controls/Choices · SingleChoice | person | SellerProfileProps |
| [ReviewComposer](components/ReviewComposer.md) | controls/Actions · Score | rate | ReviewComposerProps |
| [ReviewPhotos](components/ReviewPhotos.md) | controls/Choices · Tiles | gallery | ReviewPhotosProps |
| [FacetPrice](components/FacetPrice.md) | controls/Numbers · Interval | dual | FacetPriceProps |
| [ProductCompare](components/ProductCompare.md) | controls/Display · Comparison | diff | ProductCompareProps |
| [FreeShipping](components/FreeShipping.md) | controls/Numbers · Range | range | FreeShippingProps |
| [ShippingAddress](components/ShippingAddress.md) | controls/Editors · Repeater | address | ShippingAddressProps |
| [ReturnWizard](components/ReturnWizard.md) | controls/Choices · Steps | wizard | ReturnWizardProps |
| [LoyaltyWallet](components/LoyaltyWallet.md) | controls/Display · Totals | sheet | LoyaltyWalletProps |
| [StepperButton](components/StepperButton.md) | controls/Numbers · Measure | qty | StepperButtonProps |
| [LinkPreview](components/LinkPreview.md) | controls/Actions · Toggle | tile | LinkPreviewProps |
| [CountBubble](components/CountBubble.md) | base/display/Badge · Badge | badge | CountBubbleProps |
| [SymbolCluster](components/SymbolCluster.md) | controls/Display · Icons | glyph | SymbolClusterProps |
| [InlineCode](components/InlineCode.md) | controls/Actions · Copy | copy | InlineCodeProps |
| [ShapeSample](components/ShapeSample.md) | controls/Display · Sample | shape | ShapeSampleProps |
| [AspectCrop](components/AspectCrop.md) | controls/Display · Aspect | aspect | AspectCropProps |
| [AlignmentGroup](components/AlignmentGroup.md) | controls/Actions · Commands | tool | AlignmentGroupProps |
| [ShadowSample](components/ShadowSample.md) | controls/Display · Aspect | layers | ShadowSampleProps |
| [SpacingRuler](components/SpacingRuler.md) | controls/Display · Sample | ruler | SpacingRulerProps |
| [SizeScale](components/SizeScale.md) | controls/Display · Sample | scale | SizeScaleProps |
| [BorderStyle](components/BorderStyle.md) | controls/Display · Sample | border | BorderStyleProps |
| [StrokeScale](components/StrokeScale.md) | controls/Display · Sample | stroke | StrokeScaleProps |
| [GradientStops](components/GradientStops.md) | controls/Display · Gradient | gradient | GradientStopsProps |
| [OpacityControl](components/OpacityControl.md) | controls/Display · Sample | opacity | OpacityControlProps |
| [IconWell](components/IconWell.md) | controls/Choices · Tiles | tiles | IconWellProps |
| [NumericDelta](components/NumericDelta.md) | controls/Numbers · Measure | delta | NumericDeltaProps |
| [SampleText](components/SampleText.md) | controls/Display · Sample | sample | SampleTextProps |
| [UnitMark](components/UnitMark.md) | controls/Numbers · Measure | unit | UnitMarkProps |
| [FieldLabel](components/FieldLabel.md) | controls/Fields · TextEntry | note | FieldLabelProps |
| [ClearableInput](components/ClearableInput.md) | controls/Fields · TextEntry | clear | ClearableInputProps |
| [PrefixInput](components/PrefixInput.md) | controls/Fields · TextEntry | prefix | PrefixInputProps |
| [ValidationHint](components/ValidationHint.md) | controls/Fields · TextEntry | validate | ValidationHintProps |
| [ChoicePill](components/ChoicePill.md) | controls/Choices · Tiles | choice | ChoicePillProps |
| [SearchableMultiSelect](components/SearchableMultiSelect.md) | base/selection/MultiSelect · MultiSelect | multicombo | SearchableMultiSelectProps |
| [TokenField](components/TokenField.md) | controls/Editors · Tokens | tokens | TokenFieldProps |
| [ScaleInput](components/ScaleInput.md) | controls/Numbers · Range | range | ScaleInputProps |
| [DateSegments](components/DateSegments.md) | controls/Choices · SingleChoice | picker | DateSegmentsProps |
| [TimezoneOffset](components/TimezoneOffset.md) | controls/Numbers · Measure | unit | TimezoneOffsetProps |
| [ChoiceMatrix](components/ChoiceMatrix.md) | controls/Choices · Tiles | matrix | ChoiceMatrixProps |
| [PathInput](components/PathInput.md) | controls/Editors · Repeater | address | PathInputProps |
| [NameFields](components/NameFields.md) | controls/Editors · Repeater | repeat | NameFieldsProps |
| [ShortcutInput](components/ShortcutInput.md) | controls/Editors · Hotkey | key | ShortcutInputProps |
| [RangePreset](components/RangePreset.md) | controls/Choices · SingleChoice | picker | RangePresetProps |
| [JumpList](components/JumpList.md) | controls/Choices · FilterList | search | JumpListProps |
| [FilterTabs](components/FilterTabs.md) | controls/Choices · Segments | seg | FilterTabsProps |
| [DotPagination](components/DotPagination.md) | controls/Choices · Steps | history | DotPaginationProps |
| [SiteMap](components/SiteMap.md) | navigation/Navigation · TreeNavigation | hierarchy | SiteMapProps |
| [NestedCommand](components/NestedCommand.md) | controls/Choices · SingleChoice | menu | NestedCommandProps |
| [PivotGrid](components/PivotGrid.md) | records/Planning · ResourceMatrix | data | PivotGridProps |
| [GroupedRows](components/GroupedRows.md) | records/Tables · GroupedRows | data | GroupedRowsProps |
| [RowExpansion](components/RowExpansion.md) | records/Details · RowExpansion | data | RowExpansionProps |
| [MasterDetail](components/MasterDetail.md) | records/Details · MasterDetail | data | MasterDetailProps |
| [RecordGallery](components/RecordGallery.md) | records/Details · RecordGallery | data | RecordGalleryProps |
| [SavedViews](components/SavedViews.md) | records/Filters · SavedViews | data | SavedViewsProps |
| [SelectionSummary](components/SelectionSummary.md) | records/Selection · SelectionSummary | data | SelectionSummaryProps |
| [FacetBrowser](components/FacetBrowser.md) | records/Filters · FacetBrowser | data | FacetBrowserProps |
| [SortStack](components/SortStack.md) | records/Filters · SortStack | data | SortStackProps |
| [RowDiff](components/RowDiff.md) | records/Audit · RowDiff | data | RowDiffProps |
| [CellHistory](components/CellHistory.md) | records/Audit · AuditTrail | data | CellHistoryProps |
| [DataQuality](components/DataQuality.md) | records/Audit · DataQuality | data | DataQualityProps |
| [Deduplication](components/Deduplication.md) | records/Audit · Deduplication | data | DeduplicationProps |
| [ImportMapping](components/ImportMapping.md) | records/Transfer · ImportMapping | data | ImportMappingProps |
| [ExportBuilder](components/ExportBuilder.md) | records/Transfer · ExportBuilder | data | ExportBuilderProps |
| [GridTotals](components/GridTotals.md) | records/Planning · GridTotals | data | GridTotalsProps |
| [TransposedGrid](components/TransposedGrid.md) | records/Tables · TransposedGrid | data | TransposedGridProps |
| [RecordBoard](components/RecordBoard.md) | records/Planning · RecordBoard | data | RecordBoardProps |
| [ProgressTable](components/ProgressTable.md) | records/Tables · ProgressTable | data | ProgressTableProps |
| [ResourceMatrix](components/ResourceMatrix.md) | records/Planning · ResourceMatrix | data | ResourceMatrixProps |
| [RangeSelection](components/RangeSelection.md) | records/Selection · RangeSelection | data | RangeSelectionProps |
| [PinnedRows](components/PinnedRows.md) | records/Selection · PinnedRows | data | PinnedRowsProps |
| [AuditTrail](components/AuditTrail.md) | records/Audit · AuditTrail | data | AuditTrailProps |
| [DataCalendar](components/DataCalendar.md) | records/Planning · DataCalendar | data | DataCalendarProps |
| [DrillDown](components/DrillDown.md) | records/Planning · DrillDown | data | DrillDownProps |
| [ClinicLookup](components/ClinicLookup.md) | domain/Records · Lookup | Clinic finder | ClinicLookupProps |
| [ClinicIdentity](components/ClinicIdentity.md) | domain/Records · Identity | Clinic identity | ClinicIdentityProps |
| [ClinicStageFacet](components/ClinicStageFacet.md) | domain/Records · StageFacet | Clinic facet | ClinicStageFacetProps |
| [ClinicStatusAction](components/ClinicStatusAction.md) | domain/Records · StatusAction | Clinic action | ClinicStatusActionProps |
| [ClinicOwner](components/ClinicOwner.md) | domain/Records · Owner | Clinic assign | ClinicOwnerProps |
| [ClinicMetric](components/ClinicMetric.md) | domain/Metrics · Metric | Clinic metric | ClinicMetricProps |
| [ClinicValueField](components/ClinicValueField.md) | domain/Metrics · ValueField | Clinic unit | ClinicValueFieldProps |
| [ClinicThreshold](components/ClinicThreshold.md) | domain/Metrics · Threshold | Clinic limit | ClinicThresholdProps |
| [ClinicRule](components/ClinicRule.md) | domain/Metrics · Rule | Clinic filter | ClinicRuleProps |
| [ClinicBatch](components/ClinicBatch.md) | domain/BatchActions · Batch | Clinic bulk | ClinicBatchProps |
| [ClinicSelectionTotal](components/ClinicSelectionTotal.md) | domain/BatchActions · SelectionTotal | Clinic sum | ClinicSelectionTotalProps |
| [ClinicRank](components/ClinicRank.md) | domain/Analysis · Rank | Clinic rank | ClinicRankProps |
| [ClinicShare](components/ClinicShare.md) | domain/Analysis · Share | Clinic split | ClinicShareProps |
| [ClinicPair](components/ClinicPair.md) | domain/Analysis · Pair | Clinic compare | ClinicPairProps |
| [ClinicRelation](components/ClinicRelation.md) | domain/Analysis · Relation | Clinic relation | ClinicRelationProps |
| [ClinicSignal](components/ClinicSignal.md) | domain/Metrics · Signal | Clinic trend | ClinicSignalProps |
| [ClinicJournal](components/ClinicJournal.md) | domain/Analysis · Journal | Clinic log | ClinicJournalProps |
| [ClinicChanges](components/ClinicChanges.md) | domain/Analysis · Changes | Clinic audit | ClinicChangesProps |
| [ClinicProjection](components/ClinicProjection.md) | domain/Metrics · Projection | Clinic forecast | ClinicProjectionProps |
| [ClinicReport](components/ClinicReport.md) | domain/Analysis · Report | Clinic report | ClinicReportProps |
| [ClinicChecklist](components/ClinicChecklist.md) | domain/BatchActions · Checklist | Clinic quality | ClinicChecklistProps |
| [ClinicBooking](components/ClinicBooking.md) | domain/Assignments · Booking | Clinic plan | ClinicBookingProps |
| [ClinicStageMap](components/ClinicStageMap.md) | domain/Assignments · StageMap | Clinic matrix | ClinicStageMapProps |
| [ClinicTransfer](components/ClinicTransfer.md) | domain/Assignments · Transfer | Clinic handoff | ClinicTransferProps |
| [ClinicTimeSlots](components/ClinicTimeSlots.md) | domain/Scheduling · TimeSlots | Clinic special0 | ClinicTimeSlotsProps |
| [ClinicCalendarGrid](components/ClinicCalendarGrid.md) | domain/Scheduling · CalendarGrid | Clinic special1 | ClinicCalendarGridProps |
| [ClinicWeekdayPicker](components/ClinicWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Clinic special2 | ClinicWeekdayPickerProps |
| [ClinicResourceTimeline](components/ClinicResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Clinic special3 | ClinicResourceTimelineProps |
| [ClinicRoomSelector](components/ClinicRoomSelector.md) | domain/Scheduling · RoomSelector | Clinic special4 | ClinicRoomSelectorProps |
| [ClinicQuantityStepper](components/ClinicQuantityStepper.md) | domain/Capacity · QuantityStepper | Clinic special5 | ClinicQuantityStepperProps |
| [ClinicScene](components/ClinicScene.md) | scenes/Workflow · Schedule | Clinic | ClinicSceneProps |
| [MeetLookup](components/MeetLookup.md) | domain/Records · Lookup | Meet finder | MeetLookupProps |
| [MeetIdentity](components/MeetIdentity.md) | domain/Records · Identity | Meet identity | MeetIdentityProps |
| [MeetStageFacet](components/MeetStageFacet.md) | domain/Records · StageFacet | Meet facet | MeetStageFacetProps |
| [MeetStatusAction](components/MeetStatusAction.md) | domain/Records · StatusAction | Meet action | MeetStatusActionProps |
| [MeetOwner](components/MeetOwner.md) | domain/Records · Owner | Meet assign | MeetOwnerProps |
| [MeetMetric](components/MeetMetric.md) | domain/Metrics · Metric | Meet metric | MeetMetricProps |
| [MeetValueField](components/MeetValueField.md) | domain/Metrics · ValueField | Meet unit | MeetValueFieldProps |
| [MeetThreshold](components/MeetThreshold.md) | domain/Metrics · Threshold | Meet limit | MeetThresholdProps |
| [MeetRule](components/MeetRule.md) | domain/Metrics · Rule | Meet filter | MeetRuleProps |
| [MeetBatch](components/MeetBatch.md) | domain/BatchActions · Batch | Meet bulk | MeetBatchProps |
| [MeetSelectionTotal](components/MeetSelectionTotal.md) | domain/BatchActions · SelectionTotal | Meet sum | MeetSelectionTotalProps |
| [MeetRank](components/MeetRank.md) | domain/Analysis · Rank | Meet rank | MeetRankProps |
| [MeetShare](components/MeetShare.md) | domain/Analysis · Share | Meet split | MeetShareProps |
| [MeetPair](components/MeetPair.md) | domain/Analysis · Pair | Meet compare | MeetPairProps |
| [MeetRelation](components/MeetRelation.md) | domain/Analysis · Relation | Meet relation | MeetRelationProps |
| [MeetSignal](components/MeetSignal.md) | domain/Metrics · Signal | Meet trend | MeetSignalProps |
| [MeetJournal](components/MeetJournal.md) | domain/Analysis · Journal | Meet log | MeetJournalProps |
| [MeetChanges](components/MeetChanges.md) | domain/Analysis · Changes | Meet audit | MeetChangesProps |
| [MeetProjection](components/MeetProjection.md) | domain/Metrics · Projection | Meet forecast | MeetProjectionProps |
| [MeetReport](components/MeetReport.md) | domain/Analysis · Report | Meet report | MeetReportProps |
| [MeetChecklist](components/MeetChecklist.md) | domain/BatchActions · Checklist | Meet quality | MeetChecklistProps |
| [MeetBooking](components/MeetBooking.md) | domain/Assignments · Booking | Meet plan | MeetBookingProps |
| [MeetStageMap](components/MeetStageMap.md) | domain/Assignments · StageMap | Meet matrix | MeetStageMapProps |
| [MeetTransfer](components/MeetTransfer.md) | domain/Assignments · Transfer | Meet handoff | MeetTransferProps |
| [MeetTimeSlots](components/MeetTimeSlots.md) | domain/Scheduling · TimeSlots | Meet special0 | MeetTimeSlotsProps |
| [MeetCalendarGrid](components/MeetCalendarGrid.md) | domain/Scheduling · CalendarGrid | Meet special1 | MeetCalendarGridProps |
| [MeetWeekdayPicker](components/MeetWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Meet special2 | MeetWeekdayPickerProps |
| [MeetResourceTimeline](components/MeetResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Meet special3 | MeetResourceTimelineProps |
| [MeetRoomSelector](components/MeetRoomSelector.md) | domain/Scheduling · RoomSelector | Meet special4 | MeetRoomSelectorProps |
| [MeetQuantityStepper](components/MeetQuantityStepper.md) | domain/Capacity · QuantityStepper | Meet special5 | MeetQuantityStepperProps |
| [MeetScene](components/MeetScene.md) | scenes/Workflow · Schedule | Meet | MeetSceneProps |
| [HotelLookup](components/HotelLookup.md) | domain/Records · Lookup | Hotel finder | HotelLookupProps |
| [HotelIdentity](components/HotelIdentity.md) | domain/Records · Identity | Hotel identity | HotelIdentityProps |
| [HotelStageFacet](components/HotelStageFacet.md) | domain/Records · StageFacet | Hotel facet | HotelStageFacetProps |
| [HotelStatusAction](components/HotelStatusAction.md) | domain/Records · StatusAction | Hotel action | HotelStatusActionProps |
| [HotelOwner](components/HotelOwner.md) | domain/Records · Owner | Hotel assign | HotelOwnerProps |
| [HotelMetric](components/HotelMetric.md) | domain/Metrics · Metric | Hotel metric | HotelMetricProps |
| [HotelValueField](components/HotelValueField.md) | domain/Metrics · ValueField | Hotel unit | HotelValueFieldProps |
| [HotelThreshold](components/HotelThreshold.md) | domain/Metrics · Threshold | Hotel limit | HotelThresholdProps |
| [HotelRule](components/HotelRule.md) | domain/Metrics · Rule | Hotel filter | HotelRuleProps |
| [HotelBatch](components/HotelBatch.md) | domain/BatchActions · Batch | Hotel bulk | HotelBatchProps |
| [HotelSelectionTotal](components/HotelSelectionTotal.md) | domain/BatchActions · SelectionTotal | Hotel sum | HotelSelectionTotalProps |
| [HotelRank](components/HotelRank.md) | domain/Analysis · Rank | Hotel rank | HotelRankProps |
| [HotelShare](components/HotelShare.md) | domain/Analysis · Share | Hotel split | HotelShareProps |
| [HotelPair](components/HotelPair.md) | domain/Analysis · Pair | Hotel compare | HotelPairProps |
| [HotelRelation](components/HotelRelation.md) | domain/Analysis · Relation | Hotel relation | HotelRelationProps |
| [HotelSignal](components/HotelSignal.md) | domain/Metrics · Signal | Hotel trend | HotelSignalProps |
| [HotelJournal](components/HotelJournal.md) | domain/Analysis · Journal | Hotel log | HotelJournalProps |
| [HotelChanges](components/HotelChanges.md) | domain/Analysis · Changes | Hotel audit | HotelChangesProps |
| [HotelProjection](components/HotelProjection.md) | domain/Metrics · Projection | Hotel forecast | HotelProjectionProps |
| [HotelReport](components/HotelReport.md) | domain/Analysis · Report | Hotel report | HotelReportProps |
| [HotelChecklist](components/HotelChecklist.md) | domain/BatchActions · Checklist | Hotel quality | HotelChecklistProps |
| [HotelBooking](components/HotelBooking.md) | domain/Assignments · Booking | Hotel plan | HotelBookingProps |
| [HotelStageMap](components/HotelStageMap.md) | domain/Assignments · StageMap | Hotel matrix | HotelStageMapProps |
| [HotelTransfer](components/HotelTransfer.md) | domain/Assignments · Transfer | Hotel handoff | HotelTransferProps |
| [HotelTimeSlots](components/HotelTimeSlots.md) | domain/Scheduling · TimeSlots | Hotel special0 | HotelTimeSlotsProps |
| [HotelCalendarGrid](components/HotelCalendarGrid.md) | domain/Scheduling · CalendarGrid | Hotel special1 | HotelCalendarGridProps |
| [HotelWeekdayPicker](components/HotelWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Hotel special2 | HotelWeekdayPickerProps |
| [HotelResourceTimeline](components/HotelResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Hotel special3 | HotelResourceTimelineProps |
| [HotelRoomSelector](components/HotelRoomSelector.md) | domain/Scheduling · RoomSelector | Hotel special4 | HotelRoomSelectorProps |
| [HotelQuantityStepper](components/HotelQuantityStepper.md) | domain/Capacity · QuantityStepper | Hotel special5 | HotelQuantityStepperProps |
| [HotelScene](components/HotelScene.md) | scenes/Workflow · Schedule | Hotel | HotelSceneProps |
| [GarageLookup](components/GarageLookup.md) | domain/Records · Lookup | Garage finder | GarageLookupProps |
| [GarageIdentity](components/GarageIdentity.md) | domain/Records · Identity | Garage identity | GarageIdentityProps |
| [GarageStageFacet](components/GarageStageFacet.md) | domain/Records · StageFacet | Garage facet | GarageStageFacetProps |
| [GarageStatusAction](components/GarageStatusAction.md) | domain/Records · StatusAction | Garage action | GarageStatusActionProps |
| [GarageOwner](components/GarageOwner.md) | domain/Records · Owner | Garage assign | GarageOwnerProps |
| [GarageMetric](components/GarageMetric.md) | domain/Metrics · Metric | Garage metric | GarageMetricProps |
| [GarageValueField](components/GarageValueField.md) | domain/Metrics · ValueField | Garage unit | GarageValueFieldProps |
| [GarageThreshold](components/GarageThreshold.md) | domain/Metrics · Threshold | Garage limit | GarageThresholdProps |
| [GarageRule](components/GarageRule.md) | domain/Metrics · Rule | Garage filter | GarageRuleProps |
| [GarageBatch](components/GarageBatch.md) | domain/BatchActions · Batch | Garage bulk | GarageBatchProps |
| [GarageSelectionTotal](components/GarageSelectionTotal.md) | domain/BatchActions · SelectionTotal | Garage sum | GarageSelectionTotalProps |
| [GarageRank](components/GarageRank.md) | domain/Analysis · Rank | Garage rank | GarageRankProps |
| [GarageShare](components/GarageShare.md) | domain/Analysis · Share | Garage split | GarageShareProps |
| [GaragePair](components/GaragePair.md) | domain/Analysis · Pair | Garage compare | GaragePairProps |
| [GarageRelation](components/GarageRelation.md) | domain/Analysis · Relation | Garage relation | GarageRelationProps |
| [GarageSignal](components/GarageSignal.md) | domain/Metrics · Signal | Garage trend | GarageSignalProps |
| [GarageJournal](components/GarageJournal.md) | domain/Analysis · Journal | Garage log | GarageJournalProps |
| [GarageChanges](components/GarageChanges.md) | domain/Analysis · Changes | Garage audit | GarageChangesProps |
| [GarageProjection](components/GarageProjection.md) | domain/Metrics · Projection | Garage forecast | GarageProjectionProps |
| [GarageReport](components/GarageReport.md) | domain/Analysis · Report | Garage report | GarageReportProps |
| [GarageChecklist](components/GarageChecklist.md) | domain/BatchActions · Checklist | Garage quality | GarageChecklistProps |
| [GarageBooking](components/GarageBooking.md) | domain/Assignments · Booking | Garage plan | GarageBookingProps |
| [GarageStageMap](components/GarageStageMap.md) | domain/Assignments · StageMap | Garage matrix | GarageStageMapProps |
| [GarageTransfer](components/GarageTransfer.md) | domain/Assignments · Transfer | Garage handoff | GarageTransferProps |
| [GarageTimeSlots](components/GarageTimeSlots.md) | domain/Scheduling · TimeSlots | Garage special0 | GarageTimeSlotsProps |
| [GarageCalendarGrid](components/GarageCalendarGrid.md) | domain/Scheduling · CalendarGrid | Garage special1 | GarageCalendarGridProps |
| [GarageWeekdayPicker](components/GarageWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Garage special2 | GarageWeekdayPickerProps |
| [GarageResourceTimeline](components/GarageResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Garage special3 | GarageResourceTimelineProps |
| [GarageRoomSelector](components/GarageRoomSelector.md) | domain/Scheduling · RoomSelector | Garage special4 | GarageRoomSelectorProps |
| [GarageQuantityStepper](components/GarageQuantityStepper.md) | domain/Capacity · QuantityStepper | Garage special5 | GarageQuantityStepperProps |
| [GarageScene](components/GarageScene.md) | scenes/Workflow · Schedule | Garage | GarageSceneProps |
| [SalonLookup](components/SalonLookup.md) | domain/Records · Lookup | Salon finder | SalonLookupProps |
| [SalonIdentity](components/SalonIdentity.md) | domain/Records · Identity | Salon identity | SalonIdentityProps |
| [SalonStageFacet](components/SalonStageFacet.md) | domain/Records · StageFacet | Salon facet | SalonStageFacetProps |
| [SalonStatusAction](components/SalonStatusAction.md) | domain/Records · StatusAction | Salon action | SalonStatusActionProps |
| [SalonOwner](components/SalonOwner.md) | domain/Records · Owner | Salon assign | SalonOwnerProps |
| [SalonMetric](components/SalonMetric.md) | domain/Metrics · Metric | Salon metric | SalonMetricProps |
| [SalonValueField](components/SalonValueField.md) | domain/Metrics · ValueField | Salon unit | SalonValueFieldProps |
| [SalonThreshold](components/SalonThreshold.md) | domain/Metrics · Threshold | Salon limit | SalonThresholdProps |
| [SalonRule](components/SalonRule.md) | domain/Metrics · Rule | Salon filter | SalonRuleProps |
| [SalonBatch](components/SalonBatch.md) | domain/BatchActions · Batch | Salon bulk | SalonBatchProps |
| [SalonSelectionTotal](components/SalonSelectionTotal.md) | domain/BatchActions · SelectionTotal | Salon sum | SalonSelectionTotalProps |
| [SalonRank](components/SalonRank.md) | domain/Analysis · Rank | Salon rank | SalonRankProps |
| [SalonShare](components/SalonShare.md) | domain/Analysis · Share | Salon split | SalonShareProps |
| [SalonPair](components/SalonPair.md) | domain/Analysis · Pair | Salon compare | SalonPairProps |
| [SalonRelation](components/SalonRelation.md) | domain/Analysis · Relation | Salon relation | SalonRelationProps |
| [SalonSignal](components/SalonSignal.md) | domain/Metrics · Signal | Salon trend | SalonSignalProps |
| [SalonJournal](components/SalonJournal.md) | domain/Analysis · Journal | Salon log | SalonJournalProps |
| [SalonChanges](components/SalonChanges.md) | domain/Analysis · Changes | Salon audit | SalonChangesProps |
| [SalonProjection](components/SalonProjection.md) | domain/Metrics · Projection | Salon forecast | SalonProjectionProps |
| [SalonReport](components/SalonReport.md) | domain/Analysis · Report | Salon report | SalonReportProps |
| [SalonChecklist](components/SalonChecklist.md) | domain/BatchActions · Checklist | Salon quality | SalonChecklistProps |
| [SalonBooking](components/SalonBooking.md) | domain/Assignments · Booking | Salon plan | SalonBookingProps |
| [SalonStageMap](components/SalonStageMap.md) | domain/Assignments · StageMap | Salon matrix | SalonStageMapProps |
| [SalonTransfer](components/SalonTransfer.md) | domain/Assignments · Transfer | Salon handoff | SalonTransferProps |
| [SalonTimeSlots](components/SalonTimeSlots.md) | domain/Scheduling · TimeSlots | Salon special0 | SalonTimeSlotsProps |
| [SalonCalendarGrid](components/SalonCalendarGrid.md) | domain/Scheduling · CalendarGrid | Salon special1 | SalonCalendarGridProps |
| [SalonWeekdayPicker](components/SalonWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Salon special2 | SalonWeekdayPickerProps |
| [SalonResourceTimeline](components/SalonResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Salon special3 | SalonResourceTimelineProps |
| [SalonRoomSelector](components/SalonRoomSelector.md) | domain/Scheduling · RoomSelector | Salon special4 | SalonRoomSelectorProps |
| [SalonQuantityStepper](components/SalonQuantityStepper.md) | domain/Capacity · QuantityStepper | Salon special5 | SalonQuantityStepperProps |
| [SalonScene](components/SalonScene.md) | scenes/Workflow · Schedule | Salon | SalonSceneProps |
| [TableLookup](components/TableLookup.md) | domain/Records · Lookup | Table finder | TableLookupProps |
| [TableIdentity](components/TableIdentity.md) | domain/Records · Identity | Table identity | TableIdentityProps |
| [TableStageFacet](components/TableStageFacet.md) | domain/Records · StageFacet | Table facet | TableStageFacetProps |
| [TableStatusAction](components/TableStatusAction.md) | domain/Records · StatusAction | Table action | TableStatusActionProps |
| [TableOwner](components/TableOwner.md) | domain/Records · Owner | Table assign | TableOwnerProps |
| [TableMetric](components/TableMetric.md) | domain/Metrics · Metric | Table metric | TableMetricProps |
| [TableValueField](components/TableValueField.md) | domain/Metrics · ValueField | Table unit | TableValueFieldProps |
| [TableThreshold](components/TableThreshold.md) | domain/Metrics · Threshold | Table limit | TableThresholdProps |
| [TableRule](components/TableRule.md) | domain/Metrics · Rule | Table filter | TableRuleProps |
| [TableBatch](components/TableBatch.md) | domain/BatchActions · Batch | Table bulk | TableBatchProps |
| [TableSelectionTotal](components/TableSelectionTotal.md) | domain/BatchActions · SelectionTotal | Table sum | TableSelectionTotalProps |
| [TableRank](components/TableRank.md) | domain/Analysis · Rank | Table rank | TableRankProps |
| [TableShare](components/TableShare.md) | domain/Analysis · Share | Table split | TableShareProps |
| [TablePair](components/TablePair.md) | domain/Analysis · Pair | Table compare | TablePairProps |
| [TableRelation](components/TableRelation.md) | domain/Analysis · Relation | Table relation | TableRelationProps |
| [TableSignal](components/TableSignal.md) | domain/Metrics · Signal | Table trend | TableSignalProps |
| [TableJournal](components/TableJournal.md) | domain/Analysis · Journal | Table log | TableJournalProps |
| [TableChanges](components/TableChanges.md) | domain/Analysis · Changes | Table audit | TableChangesProps |
| [TableProjection](components/TableProjection.md) | domain/Metrics · Projection | Table forecast | TableProjectionProps |
| [TableReport](components/TableReport.md) | domain/Analysis · Report | Table report | TableReportProps |
| [TableChecklist](components/TableChecklist.md) | domain/BatchActions · Checklist | Table quality | TableChecklistProps |
| [TableBooking](components/TableBooking.md) | domain/Assignments · Booking | Table plan | TableBookingProps |
| [TableStageMap](components/TableStageMap.md) | domain/Assignments · StageMap | Table matrix | TableStageMapProps |
| [TableTransfer](components/TableTransfer.md) | domain/Assignments · Transfer | Table handoff | TableTransferProps |
| [TableTimeSlots](components/TableTimeSlots.md) | domain/Scheduling · TimeSlots | Table special0 | TableTimeSlotsProps |
| [TableCalendarGrid](components/TableCalendarGrid.md) | domain/Scheduling · CalendarGrid | Table special1 | TableCalendarGridProps |
| [TableWeekdayPicker](components/TableWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Table special2 | TableWeekdayPickerProps |
| [TableResourceTimeline](components/TableResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Table special3 | TableResourceTimelineProps |
| [TableRoomSelector](components/TableRoomSelector.md) | domain/Scheduling · RoomSelector | Table special4 | TableRoomSelectorProps |
| [TableQuantityStepper](components/TableQuantityStepper.md) | domain/Capacity · QuantityStepper | Table special5 | TableQuantityStepperProps |
| [TableScene](components/TableScene.md) | scenes/Workflow · Schedule | Table | TableSceneProps |
| [StudioLookup](components/StudioLookup.md) | domain/Records · Lookup | Studio finder | StudioLookupProps |
| [StudioIdentity](components/StudioIdentity.md) | domain/Records · Identity | Studio identity | StudioIdentityProps |
| [StudioStageFacet](components/StudioStageFacet.md) | domain/Records · StageFacet | Studio facet | StudioStageFacetProps |
| [StudioStatusAction](components/StudioStatusAction.md) | domain/Records · StatusAction | Studio action | StudioStatusActionProps |
| [StudioOwner](components/StudioOwner.md) | domain/Records · Owner | Studio assign | StudioOwnerProps |
| [StudioMetric](components/StudioMetric.md) | domain/Metrics · Metric | Studio metric | StudioMetricProps |
| [StudioValueField](components/StudioValueField.md) | domain/Metrics · ValueField | Studio unit | StudioValueFieldProps |
| [StudioThreshold](components/StudioThreshold.md) | domain/Metrics · Threshold | Studio limit | StudioThresholdProps |
| [StudioRule](components/StudioRule.md) | domain/Metrics · Rule | Studio filter | StudioRuleProps |
| [StudioBatch](components/StudioBatch.md) | domain/BatchActions · Batch | Studio bulk | StudioBatchProps |
| [StudioSelectionTotal](components/StudioSelectionTotal.md) | domain/BatchActions · SelectionTotal | Studio sum | StudioSelectionTotalProps |
| [StudioRank](components/StudioRank.md) | domain/Analysis · Rank | Studio rank | StudioRankProps |
| [StudioShare](components/StudioShare.md) | domain/Analysis · Share | Studio split | StudioShareProps |
| [StudioPair](components/StudioPair.md) | domain/Analysis · Pair | Studio compare | StudioPairProps |
| [StudioRelation](components/StudioRelation.md) | domain/Analysis · Relation | Studio relation | StudioRelationProps |
| [StudioSignal](components/StudioSignal.md) | domain/Metrics · Signal | Studio trend | StudioSignalProps |
| [StudioJournal](components/StudioJournal.md) | domain/Analysis · Journal | Studio log | StudioJournalProps |
| [StudioChanges](components/StudioChanges.md) | domain/Analysis · Changes | Studio audit | StudioChangesProps |
| [StudioProjection](components/StudioProjection.md) | domain/Metrics · Projection | Studio forecast | StudioProjectionProps |
| [StudioReport](components/StudioReport.md) | domain/Analysis · Report | Studio report | StudioReportProps |
| [StudioChecklist](components/StudioChecklist.md) | domain/BatchActions · Checklist | Studio quality | StudioChecklistProps |
| [StudioBooking](components/StudioBooking.md) | domain/Assignments · Booking | Studio plan | StudioBookingProps |
| [StudioStageMap](components/StudioStageMap.md) | domain/Assignments · StageMap | Studio matrix | StudioStageMapProps |
| [StudioTransfer](components/StudioTransfer.md) | domain/Assignments · Transfer | Studio handoff | StudioTransferProps |
| [StudioTimeSlots](components/StudioTimeSlots.md) | domain/Scheduling · TimeSlots | Studio special0 | StudioTimeSlotsProps |
| [StudioCalendarGrid](components/StudioCalendarGrid.md) | domain/Scheduling · CalendarGrid | Studio special1 | StudioCalendarGridProps |
| [StudioWeekdayPicker](components/StudioWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Studio special2 | StudioWeekdayPickerProps |
| [StudioResourceTimeline](components/StudioResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Studio special3 | StudioResourceTimelineProps |
| [StudioRoomSelector](components/StudioRoomSelector.md) | domain/Scheduling · RoomSelector | Studio special4 | StudioRoomSelectorProps |
| [StudioQuantityStepper](components/StudioQuantityStepper.md) | domain/Capacity · QuantityStepper | Studio special5 | StudioQuantityStepperProps |
| [StudioScene](components/StudioScene.md) | scenes/Workflow · Schedule | Studio | StudioSceneProps |
| [CourseLookup](components/CourseLookup.md) | domain/Records · Lookup | Course finder | CourseLookupProps |
| [CourseIdentity](components/CourseIdentity.md) | domain/Records · Identity | Course identity | CourseIdentityProps |
| [CourseStageFacet](components/CourseStageFacet.md) | domain/Records · StageFacet | Course facet | CourseStageFacetProps |
| [CourseStatusAction](components/CourseStatusAction.md) | domain/Records · StatusAction | Course action | CourseStatusActionProps |
| [CourseOwner](components/CourseOwner.md) | domain/Records · Owner | Course assign | CourseOwnerProps |
| [CourseMetric](components/CourseMetric.md) | domain/Metrics · Metric | Course metric | CourseMetricProps |
| [CourseValueField](components/CourseValueField.md) | domain/Metrics · ValueField | Course unit | CourseValueFieldProps |
| [CourseThreshold](components/CourseThreshold.md) | domain/Metrics · Threshold | Course limit | CourseThresholdProps |
| [CourseRule](components/CourseRule.md) | domain/Metrics · Rule | Course filter | CourseRuleProps |
| [CourseBatch](components/CourseBatch.md) | domain/BatchActions · Batch | Course bulk | CourseBatchProps |
| [CourseSelectionTotal](components/CourseSelectionTotal.md) | domain/BatchActions · SelectionTotal | Course sum | CourseSelectionTotalProps |
| [CourseRank](components/CourseRank.md) | domain/Analysis · Rank | Course rank | CourseRankProps |
| [CourseShare](components/CourseShare.md) | domain/Analysis · Share | Course split | CourseShareProps |
| [CoursePair](components/CoursePair.md) | domain/Analysis · Pair | Course compare | CoursePairProps |
| [CourseRelation](components/CourseRelation.md) | domain/Analysis · Relation | Course relation | CourseRelationProps |
| [CourseSignal](components/CourseSignal.md) | domain/Metrics · Signal | Course trend | CourseSignalProps |
| [CourseJournal](components/CourseJournal.md) | domain/Analysis · Journal | Course log | CourseJournalProps |
| [CourseChanges](components/CourseChanges.md) | domain/Analysis · Changes | Course audit | CourseChangesProps |
| [CourseProjection](components/CourseProjection.md) | domain/Metrics · Projection | Course forecast | CourseProjectionProps |
| [CourseReport](components/CourseReport.md) | domain/Analysis · Report | Course report | CourseReportProps |
| [CourseChecklist](components/CourseChecklist.md) | domain/BatchActions · Checklist | Course quality | CourseChecklistProps |
| [CourseBooking](components/CourseBooking.md) | domain/Assignments · Booking | Course plan | CourseBookingProps |
| [CourseStageMap](components/CourseStageMap.md) | domain/Assignments · StageMap | Course matrix | CourseStageMapProps |
| [CourseTransfer](components/CourseTransfer.md) | domain/Assignments · Transfer | Course handoff | CourseTransferProps |
| [CourseTimeSlots](components/CourseTimeSlots.md) | domain/Scheduling · TimeSlots | Course special0 | CourseTimeSlotsProps |
| [CourseCalendarGrid](components/CourseCalendarGrid.md) | domain/Scheduling · CalendarGrid | Course special1 | CourseCalendarGridProps |
| [CourseWeekdayPicker](components/CourseWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Course special2 | CourseWeekdayPickerProps |
| [CourseResourceTimeline](components/CourseResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Course special3 | CourseResourceTimelineProps |
| [CourseRoomSelector](components/CourseRoomSelector.md) | domain/Scheduling · RoomSelector | Course special4 | CourseRoomSelectorProps |
| [CourseQuantityStepper](components/CourseQuantityStepper.md) | domain/Capacity · QuantityStepper | Course special5 | CourseQuantityStepperProps |
| [CourseScene](components/CourseScene.md) | scenes/Workflow · Schedule | Course | CourseSceneProps |
| [SportLookup](components/SportLookup.md) | domain/Records · Lookup | Sport finder | SportLookupProps |
| [SportIdentity](components/SportIdentity.md) | domain/Records · Identity | Sport identity | SportIdentityProps |
| [SportStageFacet](components/SportStageFacet.md) | domain/Records · StageFacet | Sport facet | SportStageFacetProps |
| [SportStatusAction](components/SportStatusAction.md) | domain/Records · StatusAction | Sport action | SportStatusActionProps |
| [SportOwner](components/SportOwner.md) | domain/Records · Owner | Sport assign | SportOwnerProps |
| [SportMetric](components/SportMetric.md) | domain/Metrics · Metric | Sport metric | SportMetricProps |
| [SportValueField](components/SportValueField.md) | domain/Metrics · ValueField | Sport unit | SportValueFieldProps |
| [SportThreshold](components/SportThreshold.md) | domain/Metrics · Threshold | Sport limit | SportThresholdProps |
| [SportRule](components/SportRule.md) | domain/Metrics · Rule | Sport filter | SportRuleProps |
| [SportBatch](components/SportBatch.md) | domain/BatchActions · Batch | Sport bulk | SportBatchProps |
| [SportSelectionTotal](components/SportSelectionTotal.md) | domain/BatchActions · SelectionTotal | Sport sum | SportSelectionTotalProps |
| [SportRank](components/SportRank.md) | domain/Analysis · Rank | Sport rank | SportRankProps |
| [SportShare](components/SportShare.md) | domain/Analysis · Share | Sport split | SportShareProps |
| [SportPair](components/SportPair.md) | domain/Analysis · Pair | Sport compare | SportPairProps |
| [SportRelation](components/SportRelation.md) | domain/Analysis · Relation | Sport relation | SportRelationProps |
| [SportSignal](components/SportSignal.md) | domain/Metrics · Signal | Sport trend | SportSignalProps |
| [SportJournal](components/SportJournal.md) | domain/Analysis · Journal | Sport log | SportJournalProps |
| [SportChanges](components/SportChanges.md) | domain/Analysis · Changes | Sport audit | SportChangesProps |
| [SportProjection](components/SportProjection.md) | domain/Metrics · Projection | Sport forecast | SportProjectionProps |
| [SportReport](components/SportReport.md) | domain/Analysis · Report | Sport report | SportReportProps |
| [SportChecklist](components/SportChecklist.md) | domain/BatchActions · Checklist | Sport quality | SportChecklistProps |
| [SportBooking](components/SportBooking.md) | domain/Assignments · Booking | Sport plan | SportBookingProps |
| [SportStageMap](components/SportStageMap.md) | domain/Assignments · StageMap | Sport matrix | SportStageMapProps |
| [SportTransfer](components/SportTransfer.md) | domain/Assignments · Transfer | Sport handoff | SportTransferProps |
| [SportTimeSlots](components/SportTimeSlots.md) | domain/Scheduling · TimeSlots | Sport special0 | SportTimeSlotsProps |
| [SportCalendarGrid](components/SportCalendarGrid.md) | domain/Scheduling · CalendarGrid | Sport special1 | SportCalendarGridProps |
| [SportWeekdayPicker](components/SportWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Sport special2 | SportWeekdayPickerProps |
| [SportResourceTimeline](components/SportResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Sport special3 | SportResourceTimelineProps |
| [SportRoomSelector](components/SportRoomSelector.md) | domain/Scheduling · RoomSelector | Sport special4 | SportRoomSelectorProps |
| [SportQuantityStepper](components/SportQuantityStepper.md) | domain/Capacity · QuantityStepper | Sport special5 | SportQuantityStepperProps |
| [SportScene](components/SportScene.md) | scenes/Workflow · Schedule | Sport | SportSceneProps |
| [VenueLookup](components/VenueLookup.md) | domain/Records · Lookup | Venue finder | VenueLookupProps |
| [VenueIdentity](components/VenueIdentity.md) | domain/Records · Identity | Venue identity | VenueIdentityProps |
| [VenueStageFacet](components/VenueStageFacet.md) | domain/Records · StageFacet | Venue facet | VenueStageFacetProps |
| [VenueStatusAction](components/VenueStatusAction.md) | domain/Records · StatusAction | Venue action | VenueStatusActionProps |
| [VenueOwner](components/VenueOwner.md) | domain/Records · Owner | Venue assign | VenueOwnerProps |
| [VenueMetric](components/VenueMetric.md) | domain/Metrics · Metric | Venue metric | VenueMetricProps |
| [VenueValueField](components/VenueValueField.md) | domain/Metrics · ValueField | Venue unit | VenueValueFieldProps |
| [VenueThreshold](components/VenueThreshold.md) | domain/Metrics · Threshold | Venue limit | VenueThresholdProps |
| [VenueRule](components/VenueRule.md) | domain/Metrics · Rule | Venue filter | VenueRuleProps |
| [VenueBatch](components/VenueBatch.md) | domain/BatchActions · Batch | Venue bulk | VenueBatchProps |
| [VenueSelectionTotal](components/VenueSelectionTotal.md) | domain/BatchActions · SelectionTotal | Venue sum | VenueSelectionTotalProps |
| [VenueRank](components/VenueRank.md) | domain/Analysis · Rank | Venue rank | VenueRankProps |
| [VenueShare](components/VenueShare.md) | domain/Analysis · Share | Venue split | VenueShareProps |
| [VenuePair](components/VenuePair.md) | domain/Analysis · Pair | Venue compare | VenuePairProps |
| [VenueRelation](components/VenueRelation.md) | domain/Analysis · Relation | Venue relation | VenueRelationProps |
| [VenueSignal](components/VenueSignal.md) | domain/Metrics · Signal | Venue trend | VenueSignalProps |
| [VenueJournal](components/VenueJournal.md) | domain/Analysis · Journal | Venue log | VenueJournalProps |
| [VenueChanges](components/VenueChanges.md) | domain/Analysis · Changes | Venue audit | VenueChangesProps |
| [VenueProjection](components/VenueProjection.md) | domain/Metrics · Projection | Venue forecast | VenueProjectionProps |
| [VenueReport](components/VenueReport.md) | domain/Analysis · Report | Venue report | VenueReportProps |
| [VenueChecklist](components/VenueChecklist.md) | domain/BatchActions · Checklist | Venue quality | VenueChecklistProps |
| [VenueBooking](components/VenueBooking.md) | domain/Assignments · Booking | Venue plan | VenueBookingProps |
| [VenueStageMap](components/VenueStageMap.md) | domain/Assignments · StageMap | Venue matrix | VenueStageMapProps |
| [VenueTransfer](components/VenueTransfer.md) | domain/Assignments · Transfer | Venue handoff | VenueTransferProps |
| [VenueTimeSlots](components/VenueTimeSlots.md) | domain/Scheduling · TimeSlots | Venue special0 | VenueTimeSlotsProps |
| [VenueCalendarGrid](components/VenueCalendarGrid.md) | domain/Scheduling · CalendarGrid | Venue special1 | VenueCalendarGridProps |
| [VenueWeekdayPicker](components/VenueWeekdayPicker.md) | domain/Scheduling · WeekdayPicker | Venue special2 | VenueWeekdayPickerProps |
| [VenueResourceTimeline](components/VenueResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Venue special3 | VenueResourceTimelineProps |
| [VenueRoomSelector](components/VenueRoomSelector.md) | domain/Scheduling · RoomSelector | Venue special4 | VenueRoomSelectorProps |
| [VenueQuantityStepper](components/VenueQuantityStepper.md) | domain/Capacity · QuantityStepper | Venue special5 | VenueQuantityStepperProps |
| [VenueScene](components/VenueScene.md) | scenes/Workflow · Schedule | Venue | VenueSceneProps |
| [CourierLookup](components/CourierLookup.md) | domain/Records · Lookup | Courier finder | CourierLookupProps |
| [CourierIdentity](components/CourierIdentity.md) | domain/Records · Identity | Courier identity | CourierIdentityProps |
| [CourierStageFacet](components/CourierStageFacet.md) | domain/Records · StageFacet | Courier facet | CourierStageFacetProps |
| [CourierStatusAction](components/CourierStatusAction.md) | domain/Records · StatusAction | Courier action | CourierStatusActionProps |
| [CourierOwner](components/CourierOwner.md) | domain/Records · Owner | Courier assign | CourierOwnerProps |
| [CourierMetric](components/CourierMetric.md) | domain/Metrics · Metric | Courier metric | CourierMetricProps |
| [CourierValueField](components/CourierValueField.md) | domain/Metrics · ValueField | Courier unit | CourierValueFieldProps |
| [CourierThreshold](components/CourierThreshold.md) | domain/Metrics · Threshold | Courier limit | CourierThresholdProps |
| [CourierRule](components/CourierRule.md) | domain/Metrics · Rule | Courier filter | CourierRuleProps |
| [CourierBatch](components/CourierBatch.md) | domain/BatchActions · Batch | Courier bulk | CourierBatchProps |
| [CourierSelectionTotal](components/CourierSelectionTotal.md) | domain/BatchActions · SelectionTotal | Courier sum | CourierSelectionTotalProps |
| [CourierRank](components/CourierRank.md) | domain/Analysis · Rank | Courier rank | CourierRankProps |
| [CourierShare](components/CourierShare.md) | domain/Analysis · Share | Courier split | CourierShareProps |
| [CourierPair](components/CourierPair.md) | domain/Analysis · Pair | Courier compare | CourierPairProps |
| [CourierRelation](components/CourierRelation.md) | domain/Analysis · Relation | Courier relation | CourierRelationProps |
| [CourierSignal](components/CourierSignal.md) | domain/Metrics · Signal | Courier trend | CourierSignalProps |
| [CourierJournal](components/CourierJournal.md) | domain/Analysis · Journal | Courier log | CourierJournalProps |
| [CourierChanges](components/CourierChanges.md) | domain/Analysis · Changes | Courier audit | CourierChangesProps |
| [CourierProjection](components/CourierProjection.md) | domain/Metrics · Projection | Courier forecast | CourierProjectionProps |
| [CourierReport](components/CourierReport.md) | domain/Analysis · Report | Courier report | CourierReportProps |
| [CourierChecklist](components/CourierChecklist.md) | domain/BatchActions · Checklist | Courier quality | CourierChecklistProps |
| [CourierBooking](components/CourierBooking.md) | domain/Assignments · Booking | Courier plan | CourierBookingProps |
| [CourierStageMap](components/CourierStageMap.md) | domain/Assignments · StageMap | Courier matrix | CourierStageMapProps |
| [CourierTransfer](components/CourierTransfer.md) | domain/Assignments · Transfer | Courier handoff | CourierTransferProps |
| [CourierRouteTrace](components/CourierRouteTrace.md) | domain/Monitoring · RouteTrace | Courier special0 | CourierRouteTraceProps |
| [CourierRouteStops](components/CourierRouteStops.md) | domain/Monitoring · RouteStops | Courier special1 | CourierRouteStopsProps |
| [CourierSlotMatrix](components/CourierSlotMatrix.md) | domain/Scheduling · SlotMatrix | Courier special2 | CourierSlotMatrixProps |
| [CourierPriorityPicker](components/CourierPriorityPicker.md) | domain/Collaboration · PriorityPicker | Courier special3 | CourierPriorityPickerProps |
| [CourierDragHandle](components/CourierDragHandle.md) | domain/Monitoring · OrderQueue | Courier special4 | CourierDragHandleProps |
| [CourierItemStepper](components/CourierItemStepper.md) | domain/Capacity · QuantityStepper | Courier special5 | CourierItemStepperProps |
| [CourierScene](components/CourierScene.md) | scenes/Workflow · Transition | Courier | CourierSceneProps |
| [CargoLookup](components/CargoLookup.md) | domain/Records · Lookup | Cargo finder | CargoLookupProps |
| [CargoIdentity](components/CargoIdentity.md) | domain/Records · Identity | Cargo identity | CargoIdentityProps |
| [CargoStageFacet](components/CargoStageFacet.md) | domain/Records · StageFacet | Cargo facet | CargoStageFacetProps |
| [CargoStatusAction](components/CargoStatusAction.md) | domain/Records · StatusAction | Cargo action | CargoStatusActionProps |
| [CargoOwner](components/CargoOwner.md) | domain/Records · Owner | Cargo assign | CargoOwnerProps |
| [CargoMetric](components/CargoMetric.md) | domain/Metrics · Metric | Cargo metric | CargoMetricProps |
| [CargoValueField](components/CargoValueField.md) | domain/Metrics · ValueField | Cargo unit | CargoValueFieldProps |
| [CargoThreshold](components/CargoThreshold.md) | domain/Metrics · Threshold | Cargo limit | CargoThresholdProps |
| [CargoRule](components/CargoRule.md) | domain/Metrics · Rule | Cargo filter | CargoRuleProps |
| [CargoBatch](components/CargoBatch.md) | domain/BatchActions · Batch | Cargo bulk | CargoBatchProps |
| [CargoSelectionTotal](components/CargoSelectionTotal.md) | domain/BatchActions · SelectionTotal | Cargo sum | CargoSelectionTotalProps |
| [CargoRank](components/CargoRank.md) | domain/Analysis · Rank | Cargo rank | CargoRankProps |
| [CargoShare](components/CargoShare.md) | domain/Analysis · Share | Cargo split | CargoShareProps |
| [CargoPair](components/CargoPair.md) | domain/Analysis · Pair | Cargo compare | CargoPairProps |
| [CargoRelation](components/CargoRelation.md) | domain/Analysis · Relation | Cargo relation | CargoRelationProps |
| [CargoSignal](components/CargoSignal.md) | domain/Metrics · Signal | Cargo trend | CargoSignalProps |
| [CargoJournal](components/CargoJournal.md) | domain/Analysis · Journal | Cargo log | CargoJournalProps |
| [CargoChanges](components/CargoChanges.md) | domain/Analysis · Changes | Cargo audit | CargoChangesProps |
| [CargoProjection](components/CargoProjection.md) | domain/Metrics · Projection | Cargo forecast | CargoProjectionProps |
| [CargoReport](components/CargoReport.md) | domain/Analysis · Report | Cargo report | CargoReportProps |
| [CargoChecklist](components/CargoChecklist.md) | domain/BatchActions · Checklist | Cargo quality | CargoChecklistProps |
| [CargoBooking](components/CargoBooking.md) | domain/Assignments · Booking | Cargo plan | CargoBookingProps |
| [CargoStageMap](components/CargoStageMap.md) | domain/Assignments · StageMap | Cargo matrix | CargoStageMapProps |
| [CargoTransfer](components/CargoTransfer.md) | domain/Assignments · Transfer | Cargo handoff | CargoTransferProps |
| [CargoRouteTrace](components/CargoRouteTrace.md) | domain/Monitoring · RouteTrace | Cargo special0 | CargoRouteTraceProps |
| [CargoRouteStops](components/CargoRouteStops.md) | domain/Monitoring · RouteStops | Cargo special1 | CargoRouteStopsProps |
| [CargoSlotMatrix](components/CargoSlotMatrix.md) | domain/Scheduling · SlotMatrix | Cargo special2 | CargoSlotMatrixProps |
| [CargoPriorityPicker](components/CargoPriorityPicker.md) | domain/Collaboration · PriorityPicker | Cargo special3 | CargoPriorityPickerProps |
| [CargoDragHandle](components/CargoDragHandle.md) | domain/Monitoring · OrderQueue | Cargo special4 | CargoDragHandleProps |
| [CargoItemStepper](components/CargoItemStepper.md) | domain/Capacity · QuantityStepper | Cargo special5 | CargoItemStepperProps |
| [CargoScene](components/CargoScene.md) | scenes/Workflow · Transition | Cargo | CargoSceneProps |
| [RailLookup](components/RailLookup.md) | domain/Records · Lookup | Rail finder | RailLookupProps |
| [RailIdentity](components/RailIdentity.md) | domain/Records · Identity | Rail identity | RailIdentityProps |
| [RailStageFacet](components/RailStageFacet.md) | domain/Records · StageFacet | Rail facet | RailStageFacetProps |
| [RailStatusAction](components/RailStatusAction.md) | domain/Records · StatusAction | Rail action | RailStatusActionProps |
| [RailOwner](components/RailOwner.md) | domain/Records · Owner | Rail assign | RailOwnerProps |
| [RailMetric](components/RailMetric.md) | domain/Metrics · Metric | Rail metric | RailMetricProps |
| [RailValueField](components/RailValueField.md) | domain/Metrics · ValueField | Rail unit | RailValueFieldProps |
| [RailThreshold](components/RailThreshold.md) | domain/Metrics · Threshold | Rail limit | RailThresholdProps |
| [RailRule](components/RailRule.md) | domain/Metrics · Rule | Rail filter | RailRuleProps |
| [RailBatch](components/RailBatch.md) | domain/BatchActions · Batch | Rail bulk | RailBatchProps |
| [RailSelectionTotal](components/RailSelectionTotal.md) | domain/BatchActions · SelectionTotal | Rail sum | RailSelectionTotalProps |
| [RailRank](components/RailRank.md) | domain/Analysis · Rank | Rail rank | RailRankProps |
| [RailShare](components/RailShare.md) | domain/Analysis · Share | Rail split | RailShareProps |
| [RailPair](components/RailPair.md) | domain/Analysis · Pair | Rail compare | RailPairProps |
| [RailRelation](components/RailRelation.md) | domain/Analysis · Relation | Rail relation | RailRelationProps |
| [RailSignal](components/RailSignal.md) | domain/Metrics · Signal | Rail trend | RailSignalProps |
| [RailJournal](components/RailJournal.md) | domain/Analysis · Journal | Rail log | RailJournalProps |
| [RailChanges](components/RailChanges.md) | domain/Analysis · Changes | Rail audit | RailChangesProps |
| [RailProjection](components/RailProjection.md) | domain/Metrics · Projection | Rail forecast | RailProjectionProps |
| [RailReport](components/RailReport.md) | domain/Analysis · Report | Rail report | RailReportProps |
| [RailChecklist](components/RailChecklist.md) | domain/BatchActions · Checklist | Rail quality | RailChecklistProps |
| [RailBooking](components/RailBooking.md) | domain/Assignments · Booking | Rail plan | RailBookingProps |
| [RailStageMap](components/RailStageMap.md) | domain/Assignments · StageMap | Rail matrix | RailStageMapProps |
| [RailTransfer](components/RailTransfer.md) | domain/Assignments · Transfer | Rail handoff | RailTransferProps |
| [RailRouteTrace](components/RailRouteTrace.md) | domain/Monitoring · RouteTrace | Rail special0 | RailRouteTraceProps |
| [RailRouteStops](components/RailRouteStops.md) | domain/Monitoring · RouteStops | Rail special1 | RailRouteStopsProps |
| [RailSlotMatrix](components/RailSlotMatrix.md) | domain/Scheduling · SlotMatrix | Rail special2 | RailSlotMatrixProps |
| [RailPriorityPicker](components/RailPriorityPicker.md) | domain/Collaboration · PriorityPicker | Rail special3 | RailPriorityPickerProps |
| [RailDragHandle](components/RailDragHandle.md) | domain/Monitoring · OrderQueue | Rail special4 | RailDragHandleProps |
| [RailItemStepper](components/RailItemStepper.md) | domain/Capacity · QuantityStepper | Rail special5 | RailItemStepperProps |
| [RailScene](components/RailScene.md) | scenes/Workflow · Transition | Rail | RailSceneProps |
| [FleetLookup](components/FleetLookup.md) | domain/Records · Lookup | Fleet finder | FleetLookupProps |
| [FleetIdentity](components/FleetIdentity.md) | domain/Records · Identity | Fleet identity | FleetIdentityProps |
| [FleetStageFacet](components/FleetStageFacet.md) | domain/Records · StageFacet | Fleet facet | FleetStageFacetProps |
| [FleetStatusAction](components/FleetStatusAction.md) | domain/Records · StatusAction | Fleet action | FleetStatusActionProps |
| [FleetOwner](components/FleetOwner.md) | domain/Records · Owner | Fleet assign | FleetOwnerProps |
| [FleetMetric](components/FleetMetric.md) | domain/Metrics · Metric | Fleet metric | FleetMetricProps |
| [FleetValueField](components/FleetValueField.md) | domain/Metrics · ValueField | Fleet unit | FleetValueFieldProps |
| [FleetThreshold](components/FleetThreshold.md) | domain/Metrics · Threshold | Fleet limit | FleetThresholdProps |
| [FleetRule](components/FleetRule.md) | domain/Metrics · Rule | Fleet filter | FleetRuleProps |
| [FleetBatch](components/FleetBatch.md) | domain/BatchActions · Batch | Fleet bulk | FleetBatchProps |
| [FleetSelectionTotal](components/FleetSelectionTotal.md) | domain/BatchActions · SelectionTotal | Fleet sum | FleetSelectionTotalProps |
| [FleetRank](components/FleetRank.md) | domain/Analysis · Rank | Fleet rank | FleetRankProps |
| [FleetShare](components/FleetShare.md) | domain/Analysis · Share | Fleet split | FleetShareProps |
| [FleetPair](components/FleetPair.md) | domain/Analysis · Pair | Fleet compare | FleetPairProps |
| [FleetRelation](components/FleetRelation.md) | domain/Analysis · Relation | Fleet relation | FleetRelationProps |
| [FleetSignal](components/FleetSignal.md) | domain/Metrics · Signal | Fleet trend | FleetSignalProps |
| [FleetJournal](components/FleetJournal.md) | domain/Analysis · Journal | Fleet log | FleetJournalProps |
| [FleetChanges](components/FleetChanges.md) | domain/Analysis · Changes | Fleet audit | FleetChangesProps |
| [FleetProjection](components/FleetProjection.md) | domain/Metrics · Projection | Fleet forecast | FleetProjectionProps |
| [FleetReport](components/FleetReport.md) | domain/Analysis · Report | Fleet report | FleetReportProps |
| [FleetChecklist](components/FleetChecklist.md) | domain/BatchActions · Checklist | Fleet quality | FleetChecklistProps |
| [FleetBooking](components/FleetBooking.md) | domain/Assignments · Booking | Fleet plan | FleetBookingProps |
| [FleetStageMap](components/FleetStageMap.md) | domain/Assignments · StageMap | Fleet matrix | FleetStageMapProps |
| [FleetTransfer](components/FleetTransfer.md) | domain/Assignments · Transfer | Fleet handoff | FleetTransferProps |
| [FleetRouteTrace](components/FleetRouteTrace.md) | domain/Monitoring · RouteTrace | Fleet special0 | FleetRouteTraceProps |
| [FleetRouteStops](components/FleetRouteStops.md) | domain/Monitoring · RouteStops | Fleet special1 | FleetRouteStopsProps |
| [FleetSlotMatrix](components/FleetSlotMatrix.md) | domain/Scheduling · SlotMatrix | Fleet special2 | FleetSlotMatrixProps |
| [FleetPriorityPicker](components/FleetPriorityPicker.md) | domain/Collaboration · PriorityPicker | Fleet special3 | FleetPriorityPickerProps |
| [FleetDragHandle](components/FleetDragHandle.md) | domain/Monitoring · OrderQueue | Fleet special4 | FleetDragHandleProps |
| [FleetItemStepper](components/FleetItemStepper.md) | domain/Capacity · QuantityStepper | Fleet special5 | FleetItemStepperProps |
| [FleetScene](components/FleetScene.md) | scenes/Workflow · Transition | Fleet | FleetSceneProps |
| [MealLookup](components/MealLookup.md) | domain/Records · Lookup | Meal finder | MealLookupProps |
| [MealIdentity](components/MealIdentity.md) | domain/Records · Identity | Meal identity | MealIdentityProps |
| [MealStageFacet](components/MealStageFacet.md) | domain/Records · StageFacet | Meal facet | MealStageFacetProps |
| [MealStatusAction](components/MealStatusAction.md) | domain/Records · StatusAction | Meal action | MealStatusActionProps |
| [MealOwner](components/MealOwner.md) | domain/Records · Owner | Meal assign | MealOwnerProps |
| [MealMetric](components/MealMetric.md) | domain/Metrics · Metric | Meal metric | MealMetricProps |
| [MealValueField](components/MealValueField.md) | domain/Metrics · ValueField | Meal unit | MealValueFieldProps |
| [MealThreshold](components/MealThreshold.md) | domain/Metrics · Threshold | Meal limit | MealThresholdProps |
| [MealRule](components/MealRule.md) | domain/Metrics · Rule | Meal filter | MealRuleProps |
| [MealBatch](components/MealBatch.md) | domain/BatchActions · Batch | Meal bulk | MealBatchProps |
| [MealSelectionTotal](components/MealSelectionTotal.md) | domain/BatchActions · SelectionTotal | Meal sum | MealSelectionTotalProps |
| [MealRank](components/MealRank.md) | domain/Analysis · Rank | Meal rank | MealRankProps |
| [MealShare](components/MealShare.md) | domain/Analysis · Share | Meal split | MealShareProps |
| [MealPair](components/MealPair.md) | domain/Analysis · Pair | Meal compare | MealPairProps |
| [MealRelation](components/MealRelation.md) | domain/Analysis · Relation | Meal relation | MealRelationProps |
| [MealSignal](components/MealSignal.md) | domain/Metrics · Signal | Meal trend | MealSignalProps |
| [MealJournal](components/MealJournal.md) | domain/Analysis · Journal | Meal log | MealJournalProps |
| [MealChanges](components/MealChanges.md) | domain/Analysis · Changes | Meal audit | MealChangesProps |
| [MealProjection](components/MealProjection.md) | domain/Metrics · Projection | Meal forecast | MealProjectionProps |
| [MealReport](components/MealReport.md) | domain/Analysis · Report | Meal report | MealReportProps |
| [MealChecklist](components/MealChecklist.md) | domain/BatchActions · Checklist | Meal quality | MealChecklistProps |
| [MealBooking](components/MealBooking.md) | domain/Assignments · Booking | Meal plan | MealBookingProps |
| [MealStageMap](components/MealStageMap.md) | domain/Assignments · StageMap | Meal matrix | MealStageMapProps |
| [MealTransfer](components/MealTransfer.md) | domain/Assignments · Transfer | Meal handoff | MealTransferProps |
| [MealRouteTrace](components/MealRouteTrace.md) | domain/Monitoring · RouteTrace | Meal special0 | MealRouteTraceProps |
| [MealRouteStops](components/MealRouteStops.md) | domain/Monitoring · RouteStops | Meal special1 | MealRouteStopsProps |
| [MealSlotMatrix](components/MealSlotMatrix.md) | domain/Scheduling · SlotMatrix | Meal special2 | MealSlotMatrixProps |
| [MealPriorityPicker](components/MealPriorityPicker.md) | domain/Collaboration · PriorityPicker | Meal special3 | MealPriorityPickerProps |
| [MealDragHandle](components/MealDragHandle.md) | domain/Monitoring · OrderQueue | Meal special4 | MealDragHandleProps |
| [MealItemStepper](components/MealItemStepper.md) | domain/Capacity · QuantityStepper | Meal special5 | MealItemStepperProps |
| [MealScene](components/MealScene.md) | scenes/Workflow · Transition | Meal | MealSceneProps |
| [FulfillLookup](components/FulfillLookup.md) | domain/Records · Lookup | Fulfill finder | FulfillLookupProps |
| [FulfillIdentity](components/FulfillIdentity.md) | domain/Records · Identity | Fulfill identity | FulfillIdentityProps |
| [FulfillStageFacet](components/FulfillStageFacet.md) | domain/Records · StageFacet | Fulfill facet | FulfillStageFacetProps |
| [FulfillStatusAction](components/FulfillStatusAction.md) | domain/Records · StatusAction | Fulfill action | FulfillStatusActionProps |
| [FulfillOwner](components/FulfillOwner.md) | domain/Records · Owner | Fulfill assign | FulfillOwnerProps |
| [FulfillMetric](components/FulfillMetric.md) | domain/Metrics · Metric | Fulfill metric | FulfillMetricProps |
| [FulfillValueField](components/FulfillValueField.md) | domain/Metrics · ValueField | Fulfill unit | FulfillValueFieldProps |
| [FulfillThreshold](components/FulfillThreshold.md) | domain/Metrics · Threshold | Fulfill limit | FulfillThresholdProps |
| [FulfillRule](components/FulfillRule.md) | domain/Metrics · Rule | Fulfill filter | FulfillRuleProps |
| [FulfillBatch](components/FulfillBatch.md) | domain/BatchActions · Batch | Fulfill bulk | FulfillBatchProps |
| [FulfillSelectionTotal](components/FulfillSelectionTotal.md) | domain/BatchActions · SelectionTotal | Fulfill sum | FulfillSelectionTotalProps |
| [FulfillRank](components/FulfillRank.md) | domain/Analysis · Rank | Fulfill rank | FulfillRankProps |
| [FulfillShare](components/FulfillShare.md) | domain/Analysis · Share | Fulfill split | FulfillShareProps |
| [FulfillPair](components/FulfillPair.md) | domain/Analysis · Pair | Fulfill compare | FulfillPairProps |
| [FulfillRelation](components/FulfillRelation.md) | domain/Analysis · Relation | Fulfill relation | FulfillRelationProps |
| [FulfillSignal](components/FulfillSignal.md) | domain/Metrics · Signal | Fulfill trend | FulfillSignalProps |
| [FulfillJournal](components/FulfillJournal.md) | domain/Analysis · Journal | Fulfill log | FulfillJournalProps |
| [FulfillChanges](components/FulfillChanges.md) | domain/Analysis · Changes | Fulfill audit | FulfillChangesProps |
| [FulfillProjection](components/FulfillProjection.md) | domain/Metrics · Projection | Fulfill forecast | FulfillProjectionProps |
| [FulfillReport](components/FulfillReport.md) | domain/Analysis · Report | Fulfill report | FulfillReportProps |
| [FulfillChecklist](components/FulfillChecklist.md) | domain/BatchActions · Checklist | Fulfill quality | FulfillChecklistProps |
| [FulfillBooking](components/FulfillBooking.md) | domain/Assignments · Booking | Fulfill plan | FulfillBookingProps |
| [FulfillStageMap](components/FulfillStageMap.md) | domain/Assignments · StageMap | Fulfill matrix | FulfillStageMapProps |
| [FulfillTransfer](components/FulfillTransfer.md) | domain/Assignments · Transfer | Fulfill handoff | FulfillTransferProps |
| [FulfillRouteTrace](components/FulfillRouteTrace.md) | domain/Monitoring · RouteTrace | Fulfill special0 | FulfillRouteTraceProps |
| [FulfillRouteStops](components/FulfillRouteStops.md) | domain/Monitoring · RouteStops | Fulfill special1 | FulfillRouteStopsProps |
| [FulfillSlotMatrix](components/FulfillSlotMatrix.md) | domain/Scheduling · SlotMatrix | Fulfill special2 | FulfillSlotMatrixProps |
| [FulfillPriorityPicker](components/FulfillPriorityPicker.md) | domain/Collaboration · PriorityPicker | Fulfill special3 | FulfillPriorityPickerProps |
| [FulfillDragHandle](components/FulfillDragHandle.md) | domain/Monitoring · OrderQueue | Fulfill special4 | FulfillDragHandleProps |
| [FulfillItemStepper](components/FulfillItemStepper.md) | domain/Capacity · QuantityStepper | Fulfill special5 | FulfillItemStepperProps |
| [FulfillScene](components/FulfillScene.md) | scenes/Workflow · Transition | Fulfill | FulfillSceneProps |
| [ReturnsLookup](components/ReturnsLookup.md) | domain/Records · Lookup | Returns finder | ReturnsLookupProps |
| [ReturnsIdentity](components/ReturnsIdentity.md) | domain/Records · Identity | Returns identity | ReturnsIdentityProps |
| [ReturnsStageFacet](components/ReturnsStageFacet.md) | domain/Records · StageFacet | Returns facet | ReturnsStageFacetProps |
| [ReturnsStatusAction](components/ReturnsStatusAction.md) | domain/Records · StatusAction | Returns action | ReturnsStatusActionProps |
| [ReturnsOwner](components/ReturnsOwner.md) | domain/Records · Owner | Returns assign | ReturnsOwnerProps |
| [ReturnsMetric](components/ReturnsMetric.md) | domain/Metrics · Metric | Returns metric | ReturnsMetricProps |
| [ReturnsValueField](components/ReturnsValueField.md) | domain/Metrics · ValueField | Returns unit | ReturnsValueFieldProps |
| [ReturnsThreshold](components/ReturnsThreshold.md) | domain/Metrics · Threshold | Returns limit | ReturnsThresholdProps |
| [ReturnsRule](components/ReturnsRule.md) | domain/Metrics · Rule | Returns filter | ReturnsRuleProps |
| [ReturnsBatch](components/ReturnsBatch.md) | domain/BatchActions · Batch | Returns bulk | ReturnsBatchProps |
| [ReturnsSelectionTotal](components/ReturnsSelectionTotal.md) | domain/BatchActions · SelectionTotal | Returns sum | ReturnsSelectionTotalProps |
| [ReturnsRank](components/ReturnsRank.md) | domain/Analysis · Rank | Returns rank | ReturnsRankProps |
| [ReturnsShare](components/ReturnsShare.md) | domain/Analysis · Share | Returns split | ReturnsShareProps |
| [ReturnsPair](components/ReturnsPair.md) | domain/Analysis · Pair | Returns compare | ReturnsPairProps |
| [ReturnsRelation](components/ReturnsRelation.md) | domain/Analysis · Relation | Returns relation | ReturnsRelationProps |
| [ReturnsSignal](components/ReturnsSignal.md) | domain/Metrics · Signal | Returns trend | ReturnsSignalProps |
| [ReturnsJournal](components/ReturnsJournal.md) | domain/Analysis · Journal | Returns log | ReturnsJournalProps |
| [ReturnsChanges](components/ReturnsChanges.md) | domain/Analysis · Changes | Returns audit | ReturnsChangesProps |
| [ReturnsProjection](components/ReturnsProjection.md) | domain/Metrics · Projection | Returns forecast | ReturnsProjectionProps |
| [ReturnsReport](components/ReturnsReport.md) | domain/Analysis · Report | Returns report | ReturnsReportProps |
| [ReturnsChecklist](components/ReturnsChecklist.md) | domain/BatchActions · Checklist | Returns quality | ReturnsChecklistProps |
| [ReturnsBooking](components/ReturnsBooking.md) | domain/Assignments · Booking | Returns plan | ReturnsBookingProps |
| [ReturnsStageMap](components/ReturnsStageMap.md) | domain/Assignments · StageMap | Returns matrix | ReturnsStageMapProps |
| [ReturnsTransfer](components/ReturnsTransfer.md) | domain/Assignments · Transfer | Returns handoff | ReturnsTransferProps |
| [ReturnsRouteTrace](components/ReturnsRouteTrace.md) | domain/Monitoring · RouteTrace | Returns special0 | ReturnsRouteTraceProps |
| [ReturnsRouteStops](components/ReturnsRouteStops.md) | domain/Monitoring · RouteStops | Returns special1 | ReturnsRouteStopsProps |
| [ReturnsSlotMatrix](components/ReturnsSlotMatrix.md) | domain/Scheduling · SlotMatrix | Returns special2 | ReturnsSlotMatrixProps |
| [ReturnsPriorityPicker](components/ReturnsPriorityPicker.md) | domain/Collaboration · PriorityPicker | Returns special3 | ReturnsPriorityPickerProps |
| [ReturnsDragHandle](components/ReturnsDragHandle.md) | domain/Monitoring · OrderQueue | Returns special4 | ReturnsDragHandleProps |
| [ReturnsItemStepper](components/ReturnsItemStepper.md) | domain/Capacity · QuantityStepper | Returns special5 | ReturnsItemStepperProps |
| [ReturnsScene](components/ReturnsScene.md) | scenes/Workflow · Transition | Returns | ReturnsSceneProps |
| [FieldLookup](components/FieldLookup.md) | domain/Records · Lookup | Field finder | FieldLookupProps |
| [FieldIdentity](components/FieldIdentity.md) | domain/Records · Identity | Field identity | FieldIdentityProps |
| [FieldStageFacet](components/FieldStageFacet.md) | domain/Records · StageFacet | Field facet | FieldStageFacetProps |
| [FieldStatusAction](components/FieldStatusAction.md) | domain/Records · StatusAction | Field action | FieldStatusActionProps |
| [FieldOwner](components/FieldOwner.md) | domain/Records · Owner | Field assign | FieldOwnerProps |
| [FieldMetric](components/FieldMetric.md) | domain/Metrics · Metric | Field metric | FieldMetricProps |
| [FieldValueField](components/FieldValueField.md) | domain/Metrics · ValueField | Field unit | FieldValueFieldProps |
| [FieldThreshold](components/FieldThreshold.md) | domain/Metrics · Threshold | Field limit | FieldThresholdProps |
| [FieldRule](components/FieldRule.md) | domain/Metrics · Rule | Field filter | FieldRuleProps |
| [FieldBatch](components/FieldBatch.md) | domain/BatchActions · Batch | Field bulk | FieldBatchProps |
| [FieldSelectionTotal](components/FieldSelectionTotal.md) | domain/BatchActions · SelectionTotal | Field sum | FieldSelectionTotalProps |
| [FieldRank](components/FieldRank.md) | domain/Analysis · Rank | Field rank | FieldRankProps |
| [FieldShare](components/FieldShare.md) | domain/Analysis · Share | Field split | FieldShareProps |
| [FieldPair](components/FieldPair.md) | domain/Analysis · Pair | Field compare | FieldPairProps |
| [FieldRelation](components/FieldRelation.md) | domain/Analysis · Relation | Field relation | FieldRelationProps |
| [FieldSignal](components/FieldSignal.md) | domain/Metrics · Signal | Field trend | FieldSignalProps |
| [FieldJournal](components/FieldJournal.md) | domain/Analysis · Journal | Field log | FieldJournalProps |
| [FieldChanges](components/FieldChanges.md) | domain/Analysis · Changes | Field audit | FieldChangesProps |
| [FieldProjection](components/FieldProjection.md) | domain/Metrics · Projection | Field forecast | FieldProjectionProps |
| [FieldReport](components/FieldReport.md) | domain/Analysis · Report | Field report | FieldReportProps |
| [FieldChecklist](components/FieldChecklist.md) | domain/BatchActions · Checklist | Field quality | FieldChecklistProps |
| [FieldBooking](components/FieldBooking.md) | domain/Assignments · Booking | Field plan | FieldBookingProps |
| [FieldStageMap](components/FieldStageMap.md) | domain/Assignments · StageMap | Field matrix | FieldStageMapProps |
| [FieldTransfer](components/FieldTransfer.md) | domain/Assignments · Transfer | Field handoff | FieldTransferProps |
| [FieldRouteTrace](components/FieldRouteTrace.md) | domain/Monitoring · RouteTrace | Field special0 | FieldRouteTraceProps |
| [FieldRouteStops](components/FieldRouteStops.md) | domain/Monitoring · RouteStops | Field special1 | FieldRouteStopsProps |
| [FieldSlotMatrix](components/FieldSlotMatrix.md) | domain/Scheduling · SlotMatrix | Field special2 | FieldSlotMatrixProps |
| [FieldPriorityPicker](components/FieldPriorityPicker.md) | domain/Collaboration · PriorityPicker | Field special3 | FieldPriorityPickerProps |
| [FieldDragHandle](components/FieldDragHandle.md) | domain/Monitoring · OrderQueue | Field special4 | FieldDragHandleProps |
| [FieldItemStepper](components/FieldItemStepper.md) | domain/Capacity · QuantityStepper | Field special5 | FieldItemStepperProps |
| [FieldScene](components/FieldScene.md) | scenes/Workflow · Transition | Field | FieldSceneProps |
| [MoveLookup](components/MoveLookup.md) | domain/Records · Lookup | Move finder | MoveLookupProps |
| [MoveIdentity](components/MoveIdentity.md) | domain/Records · Identity | Move identity | MoveIdentityProps |
| [MoveStageFacet](components/MoveStageFacet.md) | domain/Records · StageFacet | Move facet | MoveStageFacetProps |
| [MoveStatusAction](components/MoveStatusAction.md) | domain/Records · StatusAction | Move action | MoveStatusActionProps |
| [MoveOwner](components/MoveOwner.md) | domain/Records · Owner | Move assign | MoveOwnerProps |
| [MoveMetric](components/MoveMetric.md) | domain/Metrics · Metric | Move metric | MoveMetricProps |
| [MoveValueField](components/MoveValueField.md) | domain/Metrics · ValueField | Move unit | MoveValueFieldProps |
| [MoveThreshold](components/MoveThreshold.md) | domain/Metrics · Threshold | Move limit | MoveThresholdProps |
| [MoveRule](components/MoveRule.md) | domain/Metrics · Rule | Move filter | MoveRuleProps |
| [MoveBatch](components/MoveBatch.md) | domain/BatchActions · Batch | Move bulk | MoveBatchProps |
| [MoveSelectionTotal](components/MoveSelectionTotal.md) | domain/BatchActions · SelectionTotal | Move sum | MoveSelectionTotalProps |
| [MoveRank](components/MoveRank.md) | domain/Analysis · Rank | Move rank | MoveRankProps |
| [MoveShare](components/MoveShare.md) | domain/Analysis · Share | Move split | MoveShareProps |
| [MovePair](components/MovePair.md) | domain/Analysis · Pair | Move compare | MovePairProps |
| [MoveRelation](components/MoveRelation.md) | domain/Analysis · Relation | Move relation | MoveRelationProps |
| [MoveSignal](components/MoveSignal.md) | domain/Metrics · Signal | Move trend | MoveSignalProps |
| [MoveJournal](components/MoveJournal.md) | domain/Analysis · Journal | Move log | MoveJournalProps |
| [MoveChanges](components/MoveChanges.md) | domain/Analysis · Changes | Move audit | MoveChangesProps |
| [MoveProjection](components/MoveProjection.md) | domain/Metrics · Projection | Move forecast | MoveProjectionProps |
| [MoveReport](components/MoveReport.md) | domain/Analysis · Report | Move report | MoveReportProps |
| [MoveChecklist](components/MoveChecklist.md) | domain/BatchActions · Checklist | Move quality | MoveChecklistProps |
| [MoveBooking](components/MoveBooking.md) | domain/Assignments · Booking | Move plan | MoveBookingProps |
| [MoveStageMap](components/MoveStageMap.md) | domain/Assignments · StageMap | Move matrix | MoveStageMapProps |
| [MoveTransfer](components/MoveTransfer.md) | domain/Assignments · Transfer | Move handoff | MoveTransferProps |
| [MoveRouteTrace](components/MoveRouteTrace.md) | domain/Monitoring · RouteTrace | Move special0 | MoveRouteTraceProps |
| [MoveRouteStops](components/MoveRouteStops.md) | domain/Monitoring · RouteStops | Move special1 | MoveRouteStopsProps |
| [MoveSlotMatrix](components/MoveSlotMatrix.md) | domain/Scheduling · SlotMatrix | Move special2 | MoveSlotMatrixProps |
| [MovePriorityPicker](components/MovePriorityPicker.md) | domain/Collaboration · PriorityPicker | Move special3 | MovePriorityPickerProps |
| [MoveDragHandle](components/MoveDragHandle.md) | domain/Monitoring · OrderQueue | Move special4 | MoveDragHandleProps |
| [MoveItemStepper](components/MoveItemStepper.md) | domain/Capacity · QuantityStepper | Move special5 | MoveItemStepperProps |
| [MoveScene](components/MoveScene.md) | scenes/Workflow · Transition | Move | MoveSceneProps |
| [PortLookup](components/PortLookup.md) | domain/Records · Lookup | Port finder | PortLookupProps |
| [PortIdentity](components/PortIdentity.md) | domain/Records · Identity | Port identity | PortIdentityProps |
| [PortStageFacet](components/PortStageFacet.md) | domain/Records · StageFacet | Port facet | PortStageFacetProps |
| [PortStatusAction](components/PortStatusAction.md) | domain/Records · StatusAction | Port action | PortStatusActionProps |
| [PortOwner](components/PortOwner.md) | domain/Records · Owner | Port assign | PortOwnerProps |
| [PortMetric](components/PortMetric.md) | domain/Metrics · Metric | Port metric | PortMetricProps |
| [PortValueField](components/PortValueField.md) | domain/Metrics · ValueField | Port unit | PortValueFieldProps |
| [PortThreshold](components/PortThreshold.md) | domain/Metrics · Threshold | Port limit | PortThresholdProps |
| [PortRule](components/PortRule.md) | domain/Metrics · Rule | Port filter | PortRuleProps |
| [PortBatch](components/PortBatch.md) | domain/BatchActions · Batch | Port bulk | PortBatchProps |
| [PortSelectionTotal](components/PortSelectionTotal.md) | domain/BatchActions · SelectionTotal | Port sum | PortSelectionTotalProps |
| [PortRank](components/PortRank.md) | domain/Analysis · Rank | Port rank | PortRankProps |
| [PortShare](components/PortShare.md) | domain/Analysis · Share | Port split | PortShareProps |
| [PortPair](components/PortPair.md) | domain/Analysis · Pair | Port compare | PortPairProps |
| [PortRelation](components/PortRelation.md) | domain/Analysis · Relation | Port relation | PortRelationProps |
| [PortSignal](components/PortSignal.md) | domain/Metrics · Signal | Port trend | PortSignalProps |
| [PortJournal](components/PortJournal.md) | domain/Analysis · Journal | Port log | PortJournalProps |
| [PortChanges](components/PortChanges.md) | domain/Analysis · Changes | Port audit | PortChangesProps |
| [PortProjection](components/PortProjection.md) | domain/Metrics · Projection | Port forecast | PortProjectionProps |
| [PortReport](components/PortReport.md) | domain/Analysis · Report | Port report | PortReportProps |
| [PortChecklist](components/PortChecklist.md) | domain/BatchActions · Checklist | Port quality | PortChecklistProps |
| [PortBooking](components/PortBooking.md) | domain/Assignments · Booking | Port plan | PortBookingProps |
| [PortStageMap](components/PortStageMap.md) | domain/Assignments · StageMap | Port matrix | PortStageMapProps |
| [PortTransfer](components/PortTransfer.md) | domain/Assignments · Transfer | Port handoff | PortTransferProps |
| [PortRouteTrace](components/PortRouteTrace.md) | domain/Monitoring · RouteTrace | Port special0 | PortRouteTraceProps |
| [PortRouteStops](components/PortRouteStops.md) | domain/Monitoring · RouteStops | Port special1 | PortRouteStopsProps |
| [PortSlotMatrix](components/PortSlotMatrix.md) | domain/Scheduling · SlotMatrix | Port special2 | PortSlotMatrixProps |
| [PortPriorityPicker](components/PortPriorityPicker.md) | domain/Collaboration · PriorityPicker | Port special3 | PortPriorityPickerProps |
| [PortDragHandle](components/PortDragHandle.md) | domain/Monitoring · OrderQueue | Port special4 | PortDragHandleProps |
| [PortItemStepper](components/PortItemStepper.md) | domain/Capacity · QuantityStepper | Port special5 | PortItemStepperProps |
| [PortScene](components/PortScene.md) | scenes/Workflow · Transition | Port | PortSceneProps |
| [RecruitLookup](components/RecruitLookup.md) | domain/Records · Lookup | Recruit finder | RecruitLookupProps |
| [RecruitIdentity](components/RecruitIdentity.md) | domain/Records · Identity | Recruit identity | RecruitIdentityProps |
| [RecruitStageFacet](components/RecruitStageFacet.md) | domain/Records · StageFacet | Recruit facet | RecruitStageFacetProps |
| [RecruitStatusAction](components/RecruitStatusAction.md) | domain/Records · StatusAction | Recruit action | RecruitStatusActionProps |
| [RecruitOwner](components/RecruitOwner.md) | domain/Records · Owner | Recruit assign | RecruitOwnerProps |
| [RecruitMetric](components/RecruitMetric.md) | domain/Metrics · Metric | Recruit metric | RecruitMetricProps |
| [RecruitValueField](components/RecruitValueField.md) | domain/Metrics · ValueField | Recruit unit | RecruitValueFieldProps |
| [RecruitThreshold](components/RecruitThreshold.md) | domain/Metrics · Threshold | Recruit limit | RecruitThresholdProps |
| [RecruitRule](components/RecruitRule.md) | domain/Metrics · Rule | Recruit filter | RecruitRuleProps |
| [RecruitBatch](components/RecruitBatch.md) | domain/BatchActions · Batch | Recruit bulk | RecruitBatchProps |
| [RecruitSelectionTotal](components/RecruitSelectionTotal.md) | domain/BatchActions · SelectionTotal | Recruit sum | RecruitSelectionTotalProps |
| [RecruitRank](components/RecruitRank.md) | domain/Analysis · Rank | Recruit rank | RecruitRankProps |
| [RecruitShare](components/RecruitShare.md) | domain/Analysis · Share | Recruit split | RecruitShareProps |
| [RecruitPair](components/RecruitPair.md) | domain/Analysis · Pair | Recruit compare | RecruitPairProps |
| [RecruitRelation](components/RecruitRelation.md) | domain/Analysis · Relation | Recruit relation | RecruitRelationProps |
| [RecruitSignal](components/RecruitSignal.md) | domain/Metrics · Signal | Recruit trend | RecruitSignalProps |
| [RecruitJournal](components/RecruitJournal.md) | domain/Analysis · Journal | Recruit log | RecruitJournalProps |
| [RecruitChanges](components/RecruitChanges.md) | domain/Analysis · Changes | Recruit audit | RecruitChangesProps |
| [RecruitProjection](components/RecruitProjection.md) | domain/Metrics · Projection | Recruit forecast | RecruitProjectionProps |
| [RecruitReport](components/RecruitReport.md) | domain/Analysis · Report | Recruit report | RecruitReportProps |
| [RecruitChecklist](components/RecruitChecklist.md) | domain/BatchActions · Checklist | Recruit quality | RecruitChecklistProps |
| [RecruitBooking](components/RecruitBooking.md) | domain/Assignments · Booking | Recruit plan | RecruitBookingProps |
| [RecruitStageMap](components/RecruitStageMap.md) | domain/Assignments · StageMap | Recruit matrix | RecruitStageMapProps |
| [RecruitTransfer](components/RecruitTransfer.md) | domain/Assignments · Transfer | Recruit handoff | RecruitTransferProps |
| [RecruitStageRail](components/RecruitStageRail.md) | domain/Collaboration · FormStepper | Recruit special0 | RecruitStageRailProps |
| [RecruitKanbanLane](components/RecruitKanbanLane.md) | domain/Monitoring · OrderQueue | Recruit special1 | RecruitKanbanLaneProps |
| [RecruitResourceTimeline](components/RecruitResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Recruit special2 | RecruitResourceTimelineProps |
| [RecruitPriorityPicker](components/RecruitPriorityPicker.md) | domain/Collaboration · PriorityPicker | Recruit special3 | RecruitPriorityPickerProps |
| [RecruitAvatarGroup](components/RecruitAvatarGroup.md) | domain/Collaboration · Team | Recruit special4 | RecruitAvatarGroupProps |
| [RecruitFormStepper](components/RecruitFormStepper.md) | domain/Collaboration · FormStepper | Recruit special5 | RecruitFormStepperProps |
| [RecruitScene](components/RecruitScene.md) | scenes/Workflow · Transition | Recruit | RecruitSceneProps |
| [OnboardLookup](components/OnboardLookup.md) | domain/Records · Lookup | Onboard finder | OnboardLookupProps |
| [OnboardIdentity](components/OnboardIdentity.md) | domain/Records · Identity | Onboard identity | OnboardIdentityProps |
| [OnboardStageFacet](components/OnboardStageFacet.md) | domain/Records · StageFacet | Onboard facet | OnboardStageFacetProps |
| [OnboardStatusAction](components/OnboardStatusAction.md) | domain/Records · StatusAction | Onboard action | OnboardStatusActionProps |
| [OnboardOwner](components/OnboardOwner.md) | domain/Records · Owner | Onboard assign | OnboardOwnerProps |
| [OnboardMetric](components/OnboardMetric.md) | domain/Metrics · Metric | Onboard metric | OnboardMetricProps |
| [OnboardValueField](components/OnboardValueField.md) | domain/Metrics · ValueField | Onboard unit | OnboardValueFieldProps |
| [OnboardThreshold](components/OnboardThreshold.md) | domain/Metrics · Threshold | Onboard limit | OnboardThresholdProps |
| [OnboardRule](components/OnboardRule.md) | domain/Metrics · Rule | Onboard filter | OnboardRuleProps |
| [OnboardBatch](components/OnboardBatch.md) | domain/BatchActions · Batch | Onboard bulk | OnboardBatchProps |
| [OnboardSelectionTotal](components/OnboardSelectionTotal.md) | domain/BatchActions · SelectionTotal | Onboard sum | OnboardSelectionTotalProps |
| [OnboardRank](components/OnboardRank.md) | domain/Analysis · Rank | Onboard rank | OnboardRankProps |
| [OnboardShare](components/OnboardShare.md) | domain/Analysis · Share | Onboard split | OnboardShareProps |
| [OnboardPair](components/OnboardPair.md) | domain/Analysis · Pair | Onboard compare | OnboardPairProps |
| [OnboardRelation](components/OnboardRelation.md) | domain/Analysis · Relation | Onboard relation | OnboardRelationProps |
| [OnboardSignal](components/OnboardSignal.md) | domain/Metrics · Signal | Onboard trend | OnboardSignalProps |
| [OnboardJournal](components/OnboardJournal.md) | domain/Analysis · Journal | Onboard log | OnboardJournalProps |
| [OnboardChanges](components/OnboardChanges.md) | domain/Analysis · Changes | Onboard audit | OnboardChangesProps |
| [OnboardProjection](components/OnboardProjection.md) | domain/Metrics · Projection | Onboard forecast | OnboardProjectionProps |
| [OnboardReport](components/OnboardReport.md) | domain/Analysis · Report | Onboard report | OnboardReportProps |
| [OnboardChecklist](components/OnboardChecklist.md) | domain/BatchActions · Checklist | Onboard quality | OnboardChecklistProps |
| [OnboardBooking](components/OnboardBooking.md) | domain/Assignments · Booking | Onboard plan | OnboardBookingProps |
| [OnboardStageMap](components/OnboardStageMap.md) | domain/Assignments · StageMap | Onboard matrix | OnboardStageMapProps |
| [OnboardTransfer](components/OnboardTransfer.md) | domain/Assignments · Transfer | Onboard handoff | OnboardTransferProps |
| [OnboardStageRail](components/OnboardStageRail.md) | domain/Collaboration · FormStepper | Onboard special0 | OnboardStageRailProps |
| [OnboardKanbanLane](components/OnboardKanbanLane.md) | domain/Monitoring · OrderQueue | Onboard special1 | OnboardKanbanLaneProps |
| [OnboardResourceTimeline](components/OnboardResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Onboard special2 | OnboardResourceTimelineProps |
| [OnboardPriorityPicker](components/OnboardPriorityPicker.md) | domain/Collaboration · PriorityPicker | Onboard special3 | OnboardPriorityPickerProps |
| [OnboardAvatarGroup](components/OnboardAvatarGroup.md) | domain/Collaboration · Team | Onboard special4 | OnboardAvatarGroupProps |
| [OnboardFormStepper](components/OnboardFormStepper.md) | domain/Collaboration · FormStepper | Onboard special5 | OnboardFormStepperProps |
| [OnboardScene](components/OnboardScene.md) | scenes/Workflow · Transition | Onboard | OnboardSceneProps |
| [EstateLookup](components/EstateLookup.md) | domain/Records · Lookup | Estate finder | EstateLookupProps |
| [EstateIdentity](components/EstateIdentity.md) | domain/Records · Identity | Estate identity | EstateIdentityProps |
| [EstateStageFacet](components/EstateStageFacet.md) | domain/Records · StageFacet | Estate facet | EstateStageFacetProps |
| [EstateStatusAction](components/EstateStatusAction.md) | domain/Records · StatusAction | Estate action | EstateStatusActionProps |
| [EstateOwner](components/EstateOwner.md) | domain/Records · Owner | Estate assign | EstateOwnerProps |
| [EstateMetric](components/EstateMetric.md) | domain/Metrics · Metric | Estate metric | EstateMetricProps |
| [EstateValueField](components/EstateValueField.md) | domain/Metrics · ValueField | Estate unit | EstateValueFieldProps |
| [EstateThreshold](components/EstateThreshold.md) | domain/Metrics · Threshold | Estate limit | EstateThresholdProps |
| [EstateRule](components/EstateRule.md) | domain/Metrics · Rule | Estate filter | EstateRuleProps |
| [EstateBatch](components/EstateBatch.md) | domain/BatchActions · Batch | Estate bulk | EstateBatchProps |
| [EstateSelectionTotal](components/EstateSelectionTotal.md) | domain/BatchActions · SelectionTotal | Estate sum | EstateSelectionTotalProps |
| [EstateRank](components/EstateRank.md) | domain/Analysis · Rank | Estate rank | EstateRankProps |
| [EstateShare](components/EstateShare.md) | domain/Analysis · Share | Estate split | EstateShareProps |
| [EstatePair](components/EstatePair.md) | domain/Analysis · Pair | Estate compare | EstatePairProps |
| [EstateRelation](components/EstateRelation.md) | domain/Analysis · Relation | Estate relation | EstateRelationProps |
| [EstateSignal](components/EstateSignal.md) | domain/Metrics · Signal | Estate trend | EstateSignalProps |
| [EstateJournal](components/EstateJournal.md) | domain/Analysis · Journal | Estate log | EstateJournalProps |
| [EstateChanges](components/EstateChanges.md) | domain/Analysis · Changes | Estate audit | EstateChangesProps |
| [EstateProjection](components/EstateProjection.md) | domain/Metrics · Projection | Estate forecast | EstateProjectionProps |
| [EstateReport](components/EstateReport.md) | domain/Analysis · Report | Estate report | EstateReportProps |
| [EstateChecklist](components/EstateChecklist.md) | domain/BatchActions · Checklist | Estate quality | EstateChecklistProps |
| [EstateBooking](components/EstateBooking.md) | domain/Assignments · Booking | Estate plan | EstateBookingProps |
| [EstateStageMap](components/EstateStageMap.md) | domain/Assignments · StageMap | Estate matrix | EstateStageMapProps |
| [EstateTransfer](components/EstateTransfer.md) | domain/Assignments · Transfer | Estate handoff | EstateTransferProps |
| [EstateStageRail](components/EstateStageRail.md) | domain/Collaboration · FormStepper | Estate special0 | EstateStageRailProps |
| [EstateKanbanLane](components/EstateKanbanLane.md) | domain/Monitoring · OrderQueue | Estate special1 | EstateKanbanLaneProps |
| [EstateResourceTimeline](components/EstateResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Estate special2 | EstateResourceTimelineProps |
| [EstatePriorityPicker](components/EstatePriorityPicker.md) | domain/Collaboration · PriorityPicker | Estate special3 | EstatePriorityPickerProps |
| [EstateAvatarGroup](components/EstateAvatarGroup.md) | domain/Collaboration · Team | Estate special4 | EstateAvatarGroupProps |
| [EstateFormStepper](components/EstateFormStepper.md) | domain/Collaboration · FormStepper | Estate special5 | EstateFormStepperProps |
| [EstateScene](components/EstateScene.md) | scenes/Workflow · Transition | Estate | EstateSceneProps |
| [SupportLookup](components/SupportLookup.md) | domain/Records · Lookup | Support finder | SupportLookupProps |
| [SupportIdentity](components/SupportIdentity.md) | domain/Records · Identity | Support identity | SupportIdentityProps |
| [SupportStageFacet](components/SupportStageFacet.md) | domain/Records · StageFacet | Support facet | SupportStageFacetProps |
| [SupportStatusAction](components/SupportStatusAction.md) | domain/Records · StatusAction | Support action | SupportStatusActionProps |
| [SupportOwner](components/SupportOwner.md) | domain/Records · Owner | Support assign | SupportOwnerProps |
| [SupportMetric](components/SupportMetric.md) | domain/Metrics · Metric | Support metric | SupportMetricProps |
| [SupportValueField](components/SupportValueField.md) | domain/Metrics · ValueField | Support unit | SupportValueFieldProps |
| [SupportThreshold](components/SupportThreshold.md) | domain/Metrics · Threshold | Support limit | SupportThresholdProps |
| [SupportRule](components/SupportRule.md) | domain/Metrics · Rule | Support filter | SupportRuleProps |
| [SupportBatch](components/SupportBatch.md) | domain/BatchActions · Batch | Support bulk | SupportBatchProps |
| [SupportSelectionTotal](components/SupportSelectionTotal.md) | domain/BatchActions · SelectionTotal | Support sum | SupportSelectionTotalProps |
| [SupportRank](components/SupportRank.md) | domain/Analysis · Rank | Support rank | SupportRankProps |
| [SupportShare](components/SupportShare.md) | domain/Analysis · Share | Support split | SupportShareProps |
| [SupportPair](components/SupportPair.md) | domain/Analysis · Pair | Support compare | SupportPairProps |
| [SupportRelation](components/SupportRelation.md) | domain/Analysis · Relation | Support relation | SupportRelationProps |
| [SupportSignal](components/SupportSignal.md) | domain/Metrics · Signal | Support trend | SupportSignalProps |
| [SupportJournal](components/SupportJournal.md) | domain/Analysis · Journal | Support log | SupportJournalProps |
| [SupportChanges](components/SupportChanges.md) | domain/Analysis · Changes | Support audit | SupportChangesProps |
| [SupportProjection](components/SupportProjection.md) | domain/Metrics · Projection | Support forecast | SupportProjectionProps |
| [SupportReport](components/SupportReport.md) | domain/Analysis · Report | Support report | SupportReportProps |
| [SupportChecklist](components/SupportChecklist.md) | domain/BatchActions · Checklist | Support quality | SupportChecklistProps |
| [SupportBooking](components/SupportBooking.md) | domain/Assignments · Booking | Support plan | SupportBookingProps |
| [SupportStageMap](components/SupportStageMap.md) | domain/Assignments · StageMap | Support matrix | SupportStageMapProps |
| [SupportTransfer](components/SupportTransfer.md) | domain/Assignments · Transfer | Support handoff | SupportTransferProps |
| [SupportStageRail](components/SupportStageRail.md) | domain/Collaboration · FormStepper | Support special0 | SupportStageRailProps |
| [SupportKanbanLane](components/SupportKanbanLane.md) | domain/Monitoring · OrderQueue | Support special1 | SupportKanbanLaneProps |
| [SupportResourceTimeline](components/SupportResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Support special2 | SupportResourceTimelineProps |
| [SupportPriorityPicker](components/SupportPriorityPicker.md) | domain/Collaboration · PriorityPicker | Support special3 | SupportPriorityPickerProps |
| [SupportAvatarGroup](components/SupportAvatarGroup.md) | domain/Collaboration · Team | Support special4 | SupportAvatarGroupProps |
| [SupportFormStepper](components/SupportFormStepper.md) | domain/Collaboration · FormStepper | Support special5 | SupportFormStepperProps |
| [SupportScene](components/SupportScene.md) | scenes/Workflow · Transition | Support | SupportSceneProps |
| [WorkshopLookup](components/WorkshopLookup.md) | domain/Records · Lookup | Workshop finder | WorkshopLookupProps |
| [WorkshopIdentity](components/WorkshopIdentity.md) | domain/Records · Identity | Workshop identity | WorkshopIdentityProps |
| [WorkshopStageFacet](components/WorkshopStageFacet.md) | domain/Records · StageFacet | Workshop facet | WorkshopStageFacetProps |
| [WorkshopStatusAction](components/WorkshopStatusAction.md) | domain/Records · StatusAction | Workshop action | WorkshopStatusActionProps |
| [WorkshopOwner](components/WorkshopOwner.md) | domain/Records · Owner | Workshop assign | WorkshopOwnerProps |
| [WorkshopMetric](components/WorkshopMetric.md) | domain/Metrics · Metric | Workshop metric | WorkshopMetricProps |
| [WorkshopValueField](components/WorkshopValueField.md) | domain/Metrics · ValueField | Workshop unit | WorkshopValueFieldProps |
| [WorkshopThreshold](components/WorkshopThreshold.md) | domain/Metrics · Threshold | Workshop limit | WorkshopThresholdProps |
| [WorkshopRule](components/WorkshopRule.md) | domain/Metrics · Rule | Workshop filter | WorkshopRuleProps |
| [WorkshopBatch](components/WorkshopBatch.md) | domain/BatchActions · Batch | Workshop bulk | WorkshopBatchProps |
| [WorkshopSelectionTotal](components/WorkshopSelectionTotal.md) | domain/BatchActions · SelectionTotal | Workshop sum | WorkshopSelectionTotalProps |
| [WorkshopRank](components/WorkshopRank.md) | domain/Analysis · Rank | Workshop rank | WorkshopRankProps |
| [WorkshopShare](components/WorkshopShare.md) | domain/Analysis · Share | Workshop split | WorkshopShareProps |
| [WorkshopPair](components/WorkshopPair.md) | domain/Analysis · Pair | Workshop compare | WorkshopPairProps |
| [WorkshopRelation](components/WorkshopRelation.md) | domain/Analysis · Relation | Workshop relation | WorkshopRelationProps |
| [WorkshopSignal](components/WorkshopSignal.md) | domain/Metrics · Signal | Workshop trend | WorkshopSignalProps |
| [WorkshopJournal](components/WorkshopJournal.md) | domain/Analysis · Journal | Workshop log | WorkshopJournalProps |
| [WorkshopChanges](components/WorkshopChanges.md) | domain/Analysis · Changes | Workshop audit | WorkshopChangesProps |
| [WorkshopProjection](components/WorkshopProjection.md) | domain/Metrics · Projection | Workshop forecast | WorkshopProjectionProps |
| [WorkshopReport](components/WorkshopReport.md) | domain/Analysis · Report | Workshop report | WorkshopReportProps |
| [WorkshopChecklist](components/WorkshopChecklist.md) | domain/BatchActions · Checklist | Workshop quality | WorkshopChecklistProps |
| [WorkshopBooking](components/WorkshopBooking.md) | domain/Assignments · Booking | Workshop plan | WorkshopBookingProps |
| [WorkshopStageMap](components/WorkshopStageMap.md) | domain/Assignments · StageMap | Workshop matrix | WorkshopStageMapProps |
| [WorkshopTransfer](components/WorkshopTransfer.md) | domain/Assignments · Transfer | Workshop handoff | WorkshopTransferProps |
| [WorkshopStageRail](components/WorkshopStageRail.md) | domain/Collaboration · FormStepper | Workshop special0 | WorkshopStageRailProps |
| [WorkshopKanbanLane](components/WorkshopKanbanLane.md) | domain/Monitoring · OrderQueue | Workshop special1 | WorkshopKanbanLaneProps |
| [WorkshopResourceTimeline](components/WorkshopResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Workshop special2 | WorkshopResourceTimelineProps |
| [WorkshopPriorityPicker](components/WorkshopPriorityPicker.md) | domain/Collaboration · PriorityPicker | Workshop special3 | WorkshopPriorityPickerProps |
| [WorkshopAvatarGroup](components/WorkshopAvatarGroup.md) | domain/Collaboration · Team | Workshop special4 | WorkshopAvatarGroupProps |
| [WorkshopFormStepper](components/WorkshopFormStepper.md) | domain/Collaboration · FormStepper | Workshop special5 | WorkshopFormStepperProps |
| [WorkshopScene](components/WorkshopScene.md) | scenes/Workflow · Transition | Workshop | WorkshopSceneProps |
| [RepairLookup](components/RepairLookup.md) | domain/Records · Lookup | Repair finder | RepairLookupProps |
| [RepairIdentity](components/RepairIdentity.md) | domain/Records · Identity | Repair identity | RepairIdentityProps |
| [RepairStageFacet](components/RepairStageFacet.md) | domain/Records · StageFacet | Repair facet | RepairStageFacetProps |
| [RepairStatusAction](components/RepairStatusAction.md) | domain/Records · StatusAction | Repair action | RepairStatusActionProps |
| [RepairOwner](components/RepairOwner.md) | domain/Records · Owner | Repair assign | RepairOwnerProps |
| [RepairMetric](components/RepairMetric.md) | domain/Metrics · Metric | Repair metric | RepairMetricProps |
| [RepairValueField](components/RepairValueField.md) | domain/Metrics · ValueField | Repair unit | RepairValueFieldProps |
| [RepairThreshold](components/RepairThreshold.md) | domain/Metrics · Threshold | Repair limit | RepairThresholdProps |
| [RepairRule](components/RepairRule.md) | domain/Metrics · Rule | Repair filter | RepairRuleProps |
| [RepairBatch](components/RepairBatch.md) | domain/BatchActions · Batch | Repair bulk | RepairBatchProps |
| [RepairSelectionTotal](components/RepairSelectionTotal.md) | domain/BatchActions · SelectionTotal | Repair sum | RepairSelectionTotalProps |
| [RepairRank](components/RepairRank.md) | domain/Analysis · Rank | Repair rank | RepairRankProps |
| [RepairShare](components/RepairShare.md) | domain/Analysis · Share | Repair split | RepairShareProps |
| [RepairPair](components/RepairPair.md) | domain/Analysis · Pair | Repair compare | RepairPairProps |
| [RepairRelation](components/RepairRelation.md) | domain/Analysis · Relation | Repair relation | RepairRelationProps |
| [RepairSignal](components/RepairSignal.md) | domain/Metrics · Signal | Repair trend | RepairSignalProps |
| [RepairJournal](components/RepairJournal.md) | domain/Analysis · Journal | Repair log | RepairJournalProps |
| [RepairChanges](components/RepairChanges.md) | domain/Analysis · Changes | Repair audit | RepairChangesProps |
| [RepairProjection](components/RepairProjection.md) | domain/Metrics · Projection | Repair forecast | RepairProjectionProps |
| [RepairReport](components/RepairReport.md) | domain/Analysis · Report | Repair report | RepairReportProps |
| [RepairChecklist](components/RepairChecklist.md) | domain/BatchActions · Checklist | Repair quality | RepairChecklistProps |
| [RepairBooking](components/RepairBooking.md) | domain/Assignments · Booking | Repair plan | RepairBookingProps |
| [RepairStageMap](components/RepairStageMap.md) | domain/Assignments · StageMap | Repair matrix | RepairStageMapProps |
| [RepairTransfer](components/RepairTransfer.md) | domain/Assignments · Transfer | Repair handoff | RepairTransferProps |
| [RepairStageRail](components/RepairStageRail.md) | domain/Collaboration · FormStepper | Repair special0 | RepairStageRailProps |
| [RepairKanbanLane](components/RepairKanbanLane.md) | domain/Monitoring · OrderQueue | Repair special1 | RepairKanbanLaneProps |
| [RepairResourceTimeline](components/RepairResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Repair special2 | RepairResourceTimelineProps |
| [RepairPriorityPicker](components/RepairPriorityPicker.md) | domain/Collaboration · PriorityPicker | Repair special3 | RepairPriorityPickerProps |
| [RepairAvatarGroup](components/RepairAvatarGroup.md) | domain/Collaboration · Team | Repair special4 | RepairAvatarGroupProps |
| [RepairFormStepper](components/RepairFormStepper.md) | domain/Collaboration · FormStepper | Repair special5 | RepairFormStepperProps |
| [RepairScene](components/RepairScene.md) | scenes/Workflow · Transition | Repair | RepairSceneProps |
| [PrintLookup](components/PrintLookup.md) | domain/Records · Lookup | Print finder | PrintLookupProps |
| [PrintIdentity](components/PrintIdentity.md) | domain/Records · Identity | Print identity | PrintIdentityProps |
| [PrintStageFacet](components/PrintStageFacet.md) | domain/Records · StageFacet | Print facet | PrintStageFacetProps |
| [PrintStatusAction](components/PrintStatusAction.md) | domain/Records · StatusAction | Print action | PrintStatusActionProps |
| [PrintOwner](components/PrintOwner.md) | domain/Records · Owner | Print assign | PrintOwnerProps |
| [PrintMetric](components/PrintMetric.md) | domain/Metrics · Metric | Print metric | PrintMetricProps |
| [PrintValueField](components/PrintValueField.md) | domain/Metrics · ValueField | Print unit | PrintValueFieldProps |
| [PrintThreshold](components/PrintThreshold.md) | domain/Metrics · Threshold | Print limit | PrintThresholdProps |
| [PrintRule](components/PrintRule.md) | domain/Metrics · Rule | Print filter | PrintRuleProps |
| [PrintBatch](components/PrintBatch.md) | domain/BatchActions · Batch | Print bulk | PrintBatchProps |
| [PrintSelectionTotal](components/PrintSelectionTotal.md) | domain/BatchActions · SelectionTotal | Print sum | PrintSelectionTotalProps |
| [PrintRank](components/PrintRank.md) | domain/Analysis · Rank | Print rank | PrintRankProps |
| [PrintShare](components/PrintShare.md) | domain/Analysis · Share | Print split | PrintShareProps |
| [PrintPair](components/PrintPair.md) | domain/Analysis · Pair | Print compare | PrintPairProps |
| [PrintRelation](components/PrintRelation.md) | domain/Analysis · Relation | Print relation | PrintRelationProps |
| [PrintSignal](components/PrintSignal.md) | domain/Metrics · Signal | Print trend | PrintSignalProps |
| [PrintJournal](components/PrintJournal.md) | domain/Analysis · Journal | Print log | PrintJournalProps |
| [PrintChanges](components/PrintChanges.md) | domain/Analysis · Changes | Print audit | PrintChangesProps |
| [PrintProjection](components/PrintProjection.md) | domain/Metrics · Projection | Print forecast | PrintProjectionProps |
| [PrintReport](components/PrintReport.md) | domain/Analysis · Report | Print report | PrintReportProps |
| [PrintChecklist](components/PrintChecklist.md) | domain/BatchActions · Checklist | Print quality | PrintChecklistProps |
| [PrintBooking](components/PrintBooking.md) | domain/Assignments · Booking | Print plan | PrintBookingProps |
| [PrintStageMap](components/PrintStageMap.md) | domain/Assignments · StageMap | Print matrix | PrintStageMapProps |
| [PrintTransfer](components/PrintTransfer.md) | domain/Assignments · Transfer | Print handoff | PrintTransferProps |
| [PrintStageRail](components/PrintStageRail.md) | domain/Collaboration · FormStepper | Print special0 | PrintStageRailProps |
| [PrintKanbanLane](components/PrintKanbanLane.md) | domain/Monitoring · OrderQueue | Print special1 | PrintKanbanLaneProps |
| [PrintResourceTimeline](components/PrintResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Print special2 | PrintResourceTimelineProps |
| [PrintPriorityPicker](components/PrintPriorityPicker.md) | domain/Collaboration · PriorityPicker | Print special3 | PrintPriorityPickerProps |
| [PrintAvatarGroup](components/PrintAvatarGroup.md) | domain/Collaboration · Team | Print special4 | PrintAvatarGroupProps |
| [PrintFormStepper](components/PrintFormStepper.md) | domain/Collaboration · FormStepper | Print special5 | PrintFormStepperProps |
| [PrintScene](components/PrintScene.md) | scenes/Workflow · Transition | Print | PrintSceneProps |
| [ContentLookup](components/ContentLookup.md) | domain/Records · Lookup | Content finder | ContentLookupProps |
| [ContentIdentity](components/ContentIdentity.md) | domain/Records · Identity | Content identity | ContentIdentityProps |
| [ContentStageFacet](components/ContentStageFacet.md) | domain/Records · StageFacet | Content facet | ContentStageFacetProps |
| [ContentStatusAction](components/ContentStatusAction.md) | domain/Records · StatusAction | Content action | ContentStatusActionProps |
| [ContentOwner](components/ContentOwner.md) | domain/Records · Owner | Content assign | ContentOwnerProps |
| [ContentMetric](components/ContentMetric.md) | domain/Metrics · Metric | Content metric | ContentMetricProps |
| [ContentValueField](components/ContentValueField.md) | domain/Metrics · ValueField | Content unit | ContentValueFieldProps |
| [ContentThreshold](components/ContentThreshold.md) | domain/Metrics · Threshold | Content limit | ContentThresholdProps |
| [ContentRule](components/ContentRule.md) | domain/Metrics · Rule | Content filter | ContentRuleProps |
| [ContentBatch](components/ContentBatch.md) | domain/BatchActions · Batch | Content bulk | ContentBatchProps |
| [ContentSelectionTotal](components/ContentSelectionTotal.md) | domain/BatchActions · SelectionTotal | Content sum | ContentSelectionTotalProps |
| [ContentRank](components/ContentRank.md) | domain/Analysis · Rank | Content rank | ContentRankProps |
| [ContentShare](components/ContentShare.md) | domain/Analysis · Share | Content split | ContentShareProps |
| [ContentPair](components/ContentPair.md) | domain/Analysis · Pair | Content compare | ContentPairProps |
| [ContentRelation](components/ContentRelation.md) | domain/Analysis · Relation | Content relation | ContentRelationProps |
| [ContentSignal](components/ContentSignal.md) | domain/Metrics · Signal | Content trend | ContentSignalProps |
| [ContentJournal](components/ContentJournal.md) | domain/Analysis · Journal | Content log | ContentJournalProps |
| [ContentChanges](components/ContentChanges.md) | domain/Analysis · Changes | Content audit | ContentChangesProps |
| [ContentProjection](components/ContentProjection.md) | domain/Metrics · Projection | Content forecast | ContentProjectionProps |
| [ContentReport](components/ContentReport.md) | domain/Analysis · Report | Content report | ContentReportProps |
| [ContentChecklist](components/ContentChecklist.md) | domain/BatchActions · Checklist | Content quality | ContentChecklistProps |
| [ContentBooking](components/ContentBooking.md) | domain/Assignments · Booking | Content plan | ContentBookingProps |
| [ContentStageMap](components/ContentStageMap.md) | domain/Assignments · StageMap | Content matrix | ContentStageMapProps |
| [ContentTransfer](components/ContentTransfer.md) | domain/Assignments · Transfer | Content handoff | ContentTransferProps |
| [ContentStageRail](components/ContentStageRail.md) | domain/Collaboration · FormStepper | Content special0 | ContentStageRailProps |
| [ContentKanbanLane](components/ContentKanbanLane.md) | domain/Monitoring · OrderQueue | Content special1 | ContentKanbanLaneProps |
| [ContentResourceTimeline](components/ContentResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Content special2 | ContentResourceTimelineProps |
| [ContentPriorityPicker](components/ContentPriorityPicker.md) | domain/Collaboration · PriorityPicker | Content special3 | ContentPriorityPickerProps |
| [ContentAvatarGroup](components/ContentAvatarGroup.md) | domain/Collaboration · Team | Content special4 | ContentAvatarGroupProps |
| [ContentFormStepper](components/ContentFormStepper.md) | domain/Collaboration · FormStepper | Content special5 | ContentFormStepperProps |
| [ContentScene](components/ContentScene.md) | scenes/Workflow · Transition | Content | ContentSceneProps |
| [DevLookup](components/DevLookup.md) | domain/Records · Lookup | Dev finder | DevLookupProps |
| [DevIdentity](components/DevIdentity.md) | domain/Records · Identity | Dev identity | DevIdentityProps |
| [DevStageFacet](components/DevStageFacet.md) | domain/Records · StageFacet | Dev facet | DevStageFacetProps |
| [DevStatusAction](components/DevStatusAction.md) | domain/Records · StatusAction | Dev action | DevStatusActionProps |
| [DevOwner](components/DevOwner.md) | domain/Records · Owner | Dev assign | DevOwnerProps |
| [DevMetric](components/DevMetric.md) | domain/Metrics · Metric | Dev metric | DevMetricProps |
| [DevValueField](components/DevValueField.md) | domain/Metrics · ValueField | Dev unit | DevValueFieldProps |
| [DevThreshold](components/DevThreshold.md) | domain/Metrics · Threshold | Dev limit | DevThresholdProps |
| [DevRule](components/DevRule.md) | domain/Metrics · Rule | Dev filter | DevRuleProps |
| [DevBatch](components/DevBatch.md) | domain/BatchActions · Batch | Dev bulk | DevBatchProps |
| [DevSelectionTotal](components/DevSelectionTotal.md) | domain/BatchActions · SelectionTotal | Dev sum | DevSelectionTotalProps |
| [DevRank](components/DevRank.md) | domain/Analysis · Rank | Dev rank | DevRankProps |
| [DevShare](components/DevShare.md) | domain/Analysis · Share | Dev split | DevShareProps |
| [DevPair](components/DevPair.md) | domain/Analysis · Pair | Dev compare | DevPairProps |
| [DevRelation](components/DevRelation.md) | domain/Analysis · Relation | Dev relation | DevRelationProps |
| [DevSignal](components/DevSignal.md) | domain/Metrics · Signal | Dev trend | DevSignalProps |
| [DevJournal](components/DevJournal.md) | domain/Analysis · Journal | Dev log | DevJournalProps |
| [DevChanges](components/DevChanges.md) | domain/Analysis · Changes | Dev audit | DevChangesProps |
| [DevProjection](components/DevProjection.md) | domain/Metrics · Projection | Dev forecast | DevProjectionProps |
| [DevReport](components/DevReport.md) | domain/Analysis · Report | Dev report | DevReportProps |
| [DevChecklist](components/DevChecklist.md) | domain/BatchActions · Checklist | Dev quality | DevChecklistProps |
| [DevBooking](components/DevBooking.md) | domain/Assignments · Booking | Dev plan | DevBookingProps |
| [DevStageMap](components/DevStageMap.md) | domain/Assignments · StageMap | Dev matrix | DevStageMapProps |
| [DevTransfer](components/DevTransfer.md) | domain/Assignments · Transfer | Dev handoff | DevTransferProps |
| [DevStageRail](components/DevStageRail.md) | domain/Collaboration · FormStepper | Dev special0 | DevStageRailProps |
| [DevKanbanLane](components/DevKanbanLane.md) | domain/Monitoring · OrderQueue | Dev special1 | DevKanbanLaneProps |
| [DevResourceTimeline](components/DevResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Dev special2 | DevResourceTimelineProps |
| [DevPriorityPicker](components/DevPriorityPicker.md) | domain/Collaboration · PriorityPicker | Dev special3 | DevPriorityPickerProps |
| [DevAvatarGroup](components/DevAvatarGroup.md) | domain/Collaboration · Team | Dev special4 | DevAvatarGroupProps |
| [DevFormStepper](components/DevFormStepper.md) | domain/Collaboration · FormStepper | Dev special5 | DevFormStepperProps |
| [DevScene](components/DevScene.md) | scenes/Workflow · Transition | Dev | DevSceneProps |
| [MunicipalLookup](components/MunicipalLookup.md) | domain/Records · Lookup | Municipal finder | MunicipalLookupProps |
| [MunicipalIdentity](components/MunicipalIdentity.md) | domain/Records · Identity | Municipal identity | MunicipalIdentityProps |
| [MunicipalStageFacet](components/MunicipalStageFacet.md) | domain/Records · StageFacet | Municipal facet | MunicipalStageFacetProps |
| [MunicipalStatusAction](components/MunicipalStatusAction.md) | domain/Records · StatusAction | Municipal action | MunicipalStatusActionProps |
| [MunicipalOwner](components/MunicipalOwner.md) | domain/Records · Owner | Municipal assign | MunicipalOwnerProps |
| [MunicipalMetric](components/MunicipalMetric.md) | domain/Metrics · Metric | Municipal metric | MunicipalMetricProps |
| [MunicipalValueField](components/MunicipalValueField.md) | domain/Metrics · ValueField | Municipal unit | MunicipalValueFieldProps |
| [MunicipalThreshold](components/MunicipalThreshold.md) | domain/Metrics · Threshold | Municipal limit | MunicipalThresholdProps |
| [MunicipalRule](components/MunicipalRule.md) | domain/Metrics · Rule | Municipal filter | MunicipalRuleProps |
| [MunicipalBatch](components/MunicipalBatch.md) | domain/BatchActions · Batch | Municipal bulk | MunicipalBatchProps |
| [MunicipalSelectionTotal](components/MunicipalSelectionTotal.md) | domain/BatchActions · SelectionTotal | Municipal sum | MunicipalSelectionTotalProps |
| [MunicipalRank](components/MunicipalRank.md) | domain/Analysis · Rank | Municipal rank | MunicipalRankProps |
| [MunicipalShare](components/MunicipalShare.md) | domain/Analysis · Share | Municipal split | MunicipalShareProps |
| [MunicipalPair](components/MunicipalPair.md) | domain/Analysis · Pair | Municipal compare | MunicipalPairProps |
| [MunicipalRelation](components/MunicipalRelation.md) | domain/Analysis · Relation | Municipal relation | MunicipalRelationProps |
| [MunicipalSignal](components/MunicipalSignal.md) | domain/Metrics · Signal | Municipal trend | MunicipalSignalProps |
| [MunicipalJournal](components/MunicipalJournal.md) | domain/Analysis · Journal | Municipal log | MunicipalJournalProps |
| [MunicipalChanges](components/MunicipalChanges.md) | domain/Analysis · Changes | Municipal audit | MunicipalChangesProps |
| [MunicipalProjection](components/MunicipalProjection.md) | domain/Metrics · Projection | Municipal forecast | MunicipalProjectionProps |
| [MunicipalReport](components/MunicipalReport.md) | domain/Analysis · Report | Municipal report | MunicipalReportProps |
| [MunicipalChecklist](components/MunicipalChecklist.md) | domain/BatchActions · Checklist | Municipal quality | MunicipalChecklistProps |
| [MunicipalBooking](components/MunicipalBooking.md) | domain/Assignments · Booking | Municipal plan | MunicipalBookingProps |
| [MunicipalStageMap](components/MunicipalStageMap.md) | domain/Assignments · StageMap | Municipal matrix | MunicipalStageMapProps |
| [MunicipalTransfer](components/MunicipalTransfer.md) | domain/Assignments · Transfer | Municipal handoff | MunicipalTransferProps |
| [MunicipalStageRail](components/MunicipalStageRail.md) | domain/Collaboration · FormStepper | Municipal special0 | MunicipalStageRailProps |
| [MunicipalKanbanLane](components/MunicipalKanbanLane.md) | domain/Monitoring · OrderQueue | Municipal special1 | MunicipalKanbanLaneProps |
| [MunicipalResourceTimeline](components/MunicipalResourceTimeline.md) | domain/Scheduling · ResourceTimeline | Municipal special2 | MunicipalResourceTimelineProps |
| [MunicipalPriorityPicker](components/MunicipalPriorityPicker.md) | domain/Collaboration · PriorityPicker | Municipal special3 | MunicipalPriorityPickerProps |
| [MunicipalAvatarGroup](components/MunicipalAvatarGroup.md) | domain/Collaboration · Team | Municipal special4 | MunicipalAvatarGroupProps |
| [MunicipalFormStepper](components/MunicipalFormStepper.md) | domain/Collaboration · FormStepper | Municipal special5 | MunicipalFormStepperProps |
| [MunicipalScene](components/MunicipalScene.md) | scenes/Workflow · Transition | Municipal | MunicipalSceneProps |
| [PolicyLookup](components/PolicyLookup.md) | domain/Records · Lookup | Policy finder | PolicyLookupProps |
| [PolicyIdentity](components/PolicyIdentity.md) | domain/Records · Identity | Policy identity | PolicyIdentityProps |
| [PolicyStageFacet](components/PolicyStageFacet.md) | domain/Records · StageFacet | Policy facet | PolicyStageFacetProps |
| [PolicyStatusAction](components/PolicyStatusAction.md) | domain/Records · StatusAction | Policy action | PolicyStatusActionProps |
| [PolicyOwner](components/PolicyOwner.md) | domain/Records · Owner | Policy assign | PolicyOwnerProps |
| [PolicyMetric](components/PolicyMetric.md) | domain/Metrics · Metric | Policy metric | PolicyMetricProps |
| [PolicyValueField](components/PolicyValueField.md) | domain/Metrics · ValueField | Policy unit | PolicyValueFieldProps |
| [PolicyThreshold](components/PolicyThreshold.md) | domain/Metrics · Threshold | Policy limit | PolicyThresholdProps |
| [PolicyRule](components/PolicyRule.md) | domain/Metrics · Rule | Policy filter | PolicyRuleProps |
| [PolicyBatch](components/PolicyBatch.md) | domain/BatchActions · Batch | Policy bulk | PolicyBatchProps |
| [PolicySelectionTotal](components/PolicySelectionTotal.md) | domain/BatchActions · SelectionTotal | Policy sum | PolicySelectionTotalProps |
| [PolicyRank](components/PolicyRank.md) | domain/Analysis · Rank | Policy rank | PolicyRankProps |
| [PolicyShare](components/PolicyShare.md) | domain/Analysis · Share | Policy split | PolicyShareProps |
| [PolicyPair](components/PolicyPair.md) | domain/Analysis · Pair | Policy compare | PolicyPairProps |
| [PolicyRelation](components/PolicyRelation.md) | domain/Analysis · Relation | Policy relation | PolicyRelationProps |
| [PolicySignal](components/PolicySignal.md) | domain/Metrics · Signal | Policy trend | PolicySignalProps |
| [PolicyJournal](components/PolicyJournal.md) | domain/Analysis · Journal | Policy log | PolicyJournalProps |
| [PolicyChanges](components/PolicyChanges.md) | domain/Analysis · Changes | Policy audit | PolicyChangesProps |
| [PolicyProjection](components/PolicyProjection.md) | domain/Metrics · Projection | Policy forecast | PolicyProjectionProps |
| [PolicyReport](components/PolicyReport.md) | domain/Analysis · Report | Policy report | PolicyReportProps |
| [PolicyChecklist](components/PolicyChecklist.md) | domain/BatchActions · Checklist | Policy quality | PolicyChecklistProps |
| [PolicyBooking](components/PolicyBooking.md) | domain/Assignments · Booking | Policy plan | PolicyBookingProps |
| [PolicyStageMap](components/PolicyStageMap.md) | domain/Assignments · StageMap | Policy matrix | PolicyStageMapProps |
| [PolicyTransfer](components/PolicyTransfer.md) | domain/Assignments · Transfer | Policy handoff | PolicyTransferProps |
| [PolicyDiffViewer](components/PolicyDiffViewer.md) | domain/Collaboration · DiffViewer | Policy special0 | PolicyDiffViewerProps |
| [PolicyTriStateCheckbox](components/PolicyTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Policy special1 | PolicyTriStateCheckboxProps |
| [PolicyMentions](components/PolicyMentions.md) | domain/Collaboration · Mentions | Policy special2 | PolicyMentionsProps |
| [PolicyConfirmButton](components/PolicyConfirmButton.md) | domain/Collaboration · ConfirmButton | Policy special3 | PolicyConfirmButtonProps |
| [PolicyRichTextToolbar](components/PolicyRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Policy special4 | PolicyRichTextToolbarProps |
| [PolicyPersonPicker](components/PolicyPersonPicker.md) | domain/Collaboration · Team | Policy special5 | PolicyPersonPickerProps |
| [PolicyScene](components/PolicyScene.md) | scenes/Workflow · Review | Policy | PolicySceneProps |
| [ContractLookup](components/ContractLookup.md) | domain/Records · Lookup | Contract finder | ContractLookupProps |
| [ContractIdentity](components/ContractIdentity.md) | domain/Records · Identity | Contract identity | ContractIdentityProps |
| [ContractStageFacet](components/ContractStageFacet.md) | domain/Records · StageFacet | Contract facet | ContractStageFacetProps |
| [ContractStatusAction](components/ContractStatusAction.md) | domain/Records · StatusAction | Contract action | ContractStatusActionProps |
| [ContractOwner](components/ContractOwner.md) | domain/Records · Owner | Contract assign | ContractOwnerProps |
| [ContractMetric](components/ContractMetric.md) | domain/Metrics · Metric | Contract metric | ContractMetricProps |
| [ContractValueField](components/ContractValueField.md) | domain/Metrics · ValueField | Contract unit | ContractValueFieldProps |
| [ContractThreshold](components/ContractThreshold.md) | domain/Metrics · Threshold | Contract limit | ContractThresholdProps |
| [ContractRule](components/ContractRule.md) | domain/Metrics · Rule | Contract filter | ContractRuleProps |
| [ContractBatch](components/ContractBatch.md) | domain/BatchActions · Batch | Contract bulk | ContractBatchProps |
| [ContractSelectionTotal](components/ContractSelectionTotal.md) | domain/BatchActions · SelectionTotal | Contract sum | ContractSelectionTotalProps |
| [ContractRank](components/ContractRank.md) | domain/Analysis · Rank | Contract rank | ContractRankProps |
| [ContractShare](components/ContractShare.md) | domain/Analysis · Share | Contract split | ContractShareProps |
| [ContractPair](components/ContractPair.md) | domain/Analysis · Pair | Contract compare | ContractPairProps |
| [ContractRelation](components/ContractRelation.md) | domain/Analysis · Relation | Contract relation | ContractRelationProps |
| [ContractSignal](components/ContractSignal.md) | domain/Metrics · Signal | Contract trend | ContractSignalProps |
| [ContractJournal](components/ContractJournal.md) | domain/Analysis · Journal | Contract log | ContractJournalProps |
| [ContractChanges](components/ContractChanges.md) | domain/Analysis · Changes | Contract audit | ContractChangesProps |
| [ContractProjection](components/ContractProjection.md) | domain/Metrics · Projection | Contract forecast | ContractProjectionProps |
| [ContractReport](components/ContractReport.md) | domain/Analysis · Report | Contract report | ContractReportProps |
| [ContractChecklist](components/ContractChecklist.md) | domain/BatchActions · Checklist | Contract quality | ContractChecklistProps |
| [ContractBooking](components/ContractBooking.md) | domain/Assignments · Booking | Contract plan | ContractBookingProps |
| [ContractStageMap](components/ContractStageMap.md) | domain/Assignments · StageMap | Contract matrix | ContractStageMapProps |
| [ContractTransfer](components/ContractTransfer.md) | domain/Assignments · Transfer | Contract handoff | ContractTransferProps |
| [ContractDiffViewer](components/ContractDiffViewer.md) | domain/Collaboration · DiffViewer | Contract special0 | ContractDiffViewerProps |
| [ContractTriStateCheckbox](components/ContractTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Contract special1 | ContractTriStateCheckboxProps |
| [ContractMentions](components/ContractMentions.md) | domain/Collaboration · Mentions | Contract special2 | ContractMentionsProps |
| [ContractConfirmButton](components/ContractConfirmButton.md) | domain/Collaboration · ConfirmButton | Contract special3 | ContractConfirmButtonProps |
| [ContractRichTextToolbar](components/ContractRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Contract special4 | ContractRichTextToolbarProps |
| [ContractPersonPicker](components/ContractPersonPicker.md) | domain/Collaboration · Team | Contract special5 | ContractPersonPickerProps |
| [ContractScene](components/ContractScene.md) | scenes/Workflow · Review | Contract | ContractSceneProps |
| [ExpenseLookup](components/ExpenseLookup.md) | domain/Records · Lookup | Expense finder | ExpenseLookupProps |
| [ExpenseIdentity](components/ExpenseIdentity.md) | domain/Records · Identity | Expense identity | ExpenseIdentityProps |
| [ExpenseStageFacet](components/ExpenseStageFacet.md) | domain/Records · StageFacet | Expense facet | ExpenseStageFacetProps |
| [ExpenseStatusAction](components/ExpenseStatusAction.md) | domain/Records · StatusAction | Expense action | ExpenseStatusActionProps |
| [ExpenseOwner](components/ExpenseOwner.md) | domain/Records · Owner | Expense assign | ExpenseOwnerProps |
| [ExpenseMetric](components/ExpenseMetric.md) | domain/Metrics · Metric | Expense metric | ExpenseMetricProps |
| [ExpenseValueField](components/ExpenseValueField.md) | domain/Metrics · ValueField | Expense unit | ExpenseValueFieldProps |
| [ExpenseThreshold](components/ExpenseThreshold.md) | domain/Metrics · Threshold | Expense limit | ExpenseThresholdProps |
| [ExpenseRule](components/ExpenseRule.md) | domain/Metrics · Rule | Expense filter | ExpenseRuleProps |
| [ExpenseBatch](components/ExpenseBatch.md) | domain/BatchActions · Batch | Expense bulk | ExpenseBatchProps |
| [ExpenseSelectionTotal](components/ExpenseSelectionTotal.md) | domain/BatchActions · SelectionTotal | Expense sum | ExpenseSelectionTotalProps |
| [ExpenseRank](components/ExpenseRank.md) | domain/Analysis · Rank | Expense rank | ExpenseRankProps |
| [ExpenseShare](components/ExpenseShare.md) | domain/Analysis · Share | Expense split | ExpenseShareProps |
| [ExpensePair](components/ExpensePair.md) | domain/Analysis · Pair | Expense compare | ExpensePairProps |
| [ExpenseRelation](components/ExpenseRelation.md) | domain/Analysis · Relation | Expense relation | ExpenseRelationProps |
| [ExpenseSignal](components/ExpenseSignal.md) | domain/Metrics · Signal | Expense trend | ExpenseSignalProps |
| [ExpenseJournal](components/ExpenseJournal.md) | domain/Analysis · Journal | Expense log | ExpenseJournalProps |
| [ExpenseChanges](components/ExpenseChanges.md) | domain/Analysis · Changes | Expense audit | ExpenseChangesProps |
| [ExpenseProjection](components/ExpenseProjection.md) | domain/Metrics · Projection | Expense forecast | ExpenseProjectionProps |
| [ExpenseReport](components/ExpenseReport.md) | domain/Analysis · Report | Expense report | ExpenseReportProps |
| [ExpenseChecklist](components/ExpenseChecklist.md) | domain/BatchActions · Checklist | Expense quality | ExpenseChecklistProps |
| [ExpenseBooking](components/ExpenseBooking.md) | domain/Assignments · Booking | Expense plan | ExpenseBookingProps |
| [ExpenseStageMap](components/ExpenseStageMap.md) | domain/Assignments · StageMap | Expense matrix | ExpenseStageMapProps |
| [ExpenseTransfer](components/ExpenseTransfer.md) | domain/Assignments · Transfer | Expense handoff | ExpenseTransferProps |
| [ExpenseDiffViewer](components/ExpenseDiffViewer.md) | domain/Collaboration · DiffViewer | Expense special0 | ExpenseDiffViewerProps |
| [ExpenseTriStateCheckbox](components/ExpenseTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Expense special1 | ExpenseTriStateCheckboxProps |
| [ExpenseMentions](components/ExpenseMentions.md) | domain/Collaboration · Mentions | Expense special2 | ExpenseMentionsProps |
| [ExpenseConfirmButton](components/ExpenseConfirmButton.md) | domain/Collaboration · ConfirmButton | Expense special3 | ExpenseConfirmButtonProps |
| [ExpenseRichTextToolbar](components/ExpenseRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Expense special4 | ExpenseRichTextToolbarProps |
| [ExpensePersonPicker](components/ExpensePersonPicker.md) | domain/Collaboration · Team | Expense special5 | ExpensePersonPickerProps |
| [ExpenseScene](components/ExpenseScene.md) | scenes/Workflow · Review | Expense | ExpenseSceneProps |
| [GrantLookup](components/GrantLookup.md) | domain/Records · Lookup | Grant finder | GrantLookupProps |
| [GrantIdentity](components/GrantIdentity.md) | domain/Records · Identity | Grant identity | GrantIdentityProps |
| [GrantStageFacet](components/GrantStageFacet.md) | domain/Records · StageFacet | Grant facet | GrantStageFacetProps |
| [GrantStatusAction](components/GrantStatusAction.md) | domain/Records · StatusAction | Grant action | GrantStatusActionProps |
| [GrantOwner](components/GrantOwner.md) | domain/Records · Owner | Grant assign | GrantOwnerProps |
| [GrantMetric](components/GrantMetric.md) | domain/Metrics · Metric | Grant metric | GrantMetricProps |
| [GrantValueField](components/GrantValueField.md) | domain/Metrics · ValueField | Grant unit | GrantValueFieldProps |
| [GrantThreshold](components/GrantThreshold.md) | domain/Metrics · Threshold | Grant limit | GrantThresholdProps |
| [GrantRule](components/GrantRule.md) | domain/Metrics · Rule | Grant filter | GrantRuleProps |
| [GrantBatch](components/GrantBatch.md) | domain/BatchActions · Batch | Grant bulk | GrantBatchProps |
| [GrantSelectionTotal](components/GrantSelectionTotal.md) | domain/BatchActions · SelectionTotal | Grant sum | GrantSelectionTotalProps |
| [GrantRank](components/GrantRank.md) | domain/Analysis · Rank | Grant rank | GrantRankProps |
| [GrantShare](components/GrantShare.md) | domain/Analysis · Share | Grant split | GrantShareProps |
| [GrantPair](components/GrantPair.md) | domain/Analysis · Pair | Grant compare | GrantPairProps |
| [GrantRelation](components/GrantRelation.md) | domain/Analysis · Relation | Grant relation | GrantRelationProps |
| [GrantSignal](components/GrantSignal.md) | domain/Metrics · Signal | Grant trend | GrantSignalProps |
| [GrantJournal](components/GrantJournal.md) | domain/Analysis · Journal | Grant log | GrantJournalProps |
| [GrantChanges](components/GrantChanges.md) | domain/Analysis · Changes | Grant audit | GrantChangesProps |
| [GrantProjection](components/GrantProjection.md) | domain/Metrics · Projection | Grant forecast | GrantProjectionProps |
| [GrantReport](components/GrantReport.md) | domain/Analysis · Report | Grant report | GrantReportProps |
| [GrantChecklist](components/GrantChecklist.md) | domain/BatchActions · Checklist | Grant quality | GrantChecklistProps |
| [GrantBooking](components/GrantBooking.md) | domain/Assignments · Booking | Grant plan | GrantBookingProps |
| [GrantStageMap](components/GrantStageMap.md) | domain/Assignments · StageMap | Grant matrix | GrantStageMapProps |
| [GrantTransfer](components/GrantTransfer.md) | domain/Assignments · Transfer | Grant handoff | GrantTransferProps |
| [GrantDiffViewer](components/GrantDiffViewer.md) | domain/Collaboration · DiffViewer | Grant special0 | GrantDiffViewerProps |
| [GrantTriStateCheckbox](components/GrantTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Grant special1 | GrantTriStateCheckboxProps |
| [GrantMentions](components/GrantMentions.md) | domain/Collaboration · Mentions | Grant special2 | GrantMentionsProps |
| [GrantConfirmButton](components/GrantConfirmButton.md) | domain/Collaboration · ConfirmButton | Grant special3 | GrantConfirmButtonProps |
| [GrantRichTextToolbar](components/GrantRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Grant special4 | GrantRichTextToolbarProps |
| [GrantPersonPicker](components/GrantPersonPicker.md) | domain/Collaboration · Team | Grant special5 | GrantPersonPickerProps |
| [GrantScene](components/GrantScene.md) | scenes/Workflow · Review | Grant | GrantSceneProps |
| [PitchLookup](components/PitchLookup.md) | domain/Records · Lookup | Pitch finder | PitchLookupProps |
| [PitchIdentity](components/PitchIdentity.md) | domain/Records · Identity | Pitch identity | PitchIdentityProps |
| [PitchStageFacet](components/PitchStageFacet.md) | domain/Records · StageFacet | Pitch facet | PitchStageFacetProps |
| [PitchStatusAction](components/PitchStatusAction.md) | domain/Records · StatusAction | Pitch action | PitchStatusActionProps |
| [PitchOwner](components/PitchOwner.md) | domain/Records · Owner | Pitch assign | PitchOwnerProps |
| [PitchMetric](components/PitchMetric.md) | domain/Metrics · Metric | Pitch metric | PitchMetricProps |
| [PitchValueField](components/PitchValueField.md) | domain/Metrics · ValueField | Pitch unit | PitchValueFieldProps |
| [PitchThreshold](components/PitchThreshold.md) | domain/Metrics · Threshold | Pitch limit | PitchThresholdProps |
| [PitchRule](components/PitchRule.md) | domain/Metrics · Rule | Pitch filter | PitchRuleProps |
| [PitchBatch](components/PitchBatch.md) | domain/BatchActions · Batch | Pitch bulk | PitchBatchProps |
| [PitchSelectionTotal](components/PitchSelectionTotal.md) | domain/BatchActions · SelectionTotal | Pitch sum | PitchSelectionTotalProps |
| [PitchRank](components/PitchRank.md) | domain/Analysis · Rank | Pitch rank | PitchRankProps |
| [PitchShare](components/PitchShare.md) | domain/Analysis · Share | Pitch split | PitchShareProps |
| [PitchPair](components/PitchPair.md) | domain/Analysis · Pair | Pitch compare | PitchPairProps |
| [PitchRelation](components/PitchRelation.md) | domain/Analysis · Relation | Pitch relation | PitchRelationProps |
| [PitchSignal](components/PitchSignal.md) | domain/Metrics · Signal | Pitch trend | PitchSignalProps |
| [PitchJournal](components/PitchJournal.md) | domain/Analysis · Journal | Pitch log | PitchJournalProps |
| [PitchChanges](components/PitchChanges.md) | domain/Analysis · Changes | Pitch audit | PitchChangesProps |
| [PitchProjection](components/PitchProjection.md) | domain/Metrics · Projection | Pitch forecast | PitchProjectionProps |
| [PitchReport](components/PitchReport.md) | domain/Analysis · Report | Pitch report | PitchReportProps |
| [PitchChecklist](components/PitchChecklist.md) | domain/BatchActions · Checklist | Pitch quality | PitchChecklistProps |
| [PitchBooking](components/PitchBooking.md) | domain/Assignments · Booking | Pitch plan | PitchBookingProps |
| [PitchStageMap](components/PitchStageMap.md) | domain/Assignments · StageMap | Pitch matrix | PitchStageMapProps |
| [PitchTransfer](components/PitchTransfer.md) | domain/Assignments · Transfer | Pitch handoff | PitchTransferProps |
| [PitchDiffViewer](components/PitchDiffViewer.md) | domain/Collaboration · DiffViewer | Pitch special0 | PitchDiffViewerProps |
| [PitchTriStateCheckbox](components/PitchTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Pitch special1 | PitchTriStateCheckboxProps |
| [PitchMentions](components/PitchMentions.md) | domain/Collaboration · Mentions | Pitch special2 | PitchMentionsProps |
| [PitchConfirmButton](components/PitchConfirmButton.md) | domain/Collaboration · ConfirmButton | Pitch special3 | PitchConfirmButtonProps |
| [PitchRichTextToolbar](components/PitchRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Pitch special4 | PitchRichTextToolbarProps |
| [PitchPersonPicker](components/PitchPersonPicker.md) | domain/Collaboration · Team | Pitch special5 | PitchPersonPickerProps |
| [PitchScene](components/PitchScene.md) | scenes/Workflow · Review | Pitch | PitchSceneProps |
| [LocaleLookup](components/LocaleLookup.md) | domain/Records · Lookup | Locale finder | LocaleLookupProps |
| [LocaleIdentity](components/LocaleIdentity.md) | domain/Records · Identity | Locale identity | LocaleIdentityProps |
| [LocaleStageFacet](components/LocaleStageFacet.md) | domain/Records · StageFacet | Locale facet | LocaleStageFacetProps |
| [LocaleStatusAction](components/LocaleStatusAction.md) | domain/Records · StatusAction | Locale action | LocaleStatusActionProps |
| [LocaleOwner](components/LocaleOwner.md) | domain/Records · Owner | Locale assign | LocaleOwnerProps |
| [LocaleMetric](components/LocaleMetric.md) | domain/Metrics · Metric | Locale metric | LocaleMetricProps |
| [LocaleValueField](components/LocaleValueField.md) | domain/Metrics · ValueField | Locale unit | LocaleValueFieldProps |
| [LocaleThreshold](components/LocaleThreshold.md) | domain/Metrics · Threshold | Locale limit | LocaleThresholdProps |
| [LocaleRule](components/LocaleRule.md) | domain/Metrics · Rule | Locale filter | LocaleRuleProps |
| [LocaleBatch](components/LocaleBatch.md) | domain/BatchActions · Batch | Locale bulk | LocaleBatchProps |
| [LocaleSelectionTotal](components/LocaleSelectionTotal.md) | domain/BatchActions · SelectionTotal | Locale sum | LocaleSelectionTotalProps |
| [LocaleRank](components/LocaleRank.md) | domain/Analysis · Rank | Locale rank | LocaleRankProps |
| [LocaleShare](components/LocaleShare.md) | domain/Analysis · Share | Locale split | LocaleShareProps |
| [LocalePair](components/LocalePair.md) | domain/Analysis · Pair | Locale compare | LocalePairProps |
| [LocaleRelation](components/LocaleRelation.md) | domain/Analysis · Relation | Locale relation | LocaleRelationProps |
| [LocaleSignal](components/LocaleSignal.md) | domain/Metrics · Signal | Locale trend | LocaleSignalProps |
| [LocaleJournal](components/LocaleJournal.md) | domain/Analysis · Journal | Locale log | LocaleJournalProps |
| [LocaleChanges](components/LocaleChanges.md) | domain/Analysis · Changes | Locale audit | LocaleChangesProps |
| [LocaleProjection](components/LocaleProjection.md) | domain/Metrics · Projection | Locale forecast | LocaleProjectionProps |
| [LocaleReport](components/LocaleReport.md) | domain/Analysis · Report | Locale report | LocaleReportProps |
| [LocaleChecklist](components/LocaleChecklist.md) | domain/BatchActions · Checklist | Locale quality | LocaleChecklistProps |
| [LocaleBooking](components/LocaleBooking.md) | domain/Assignments · Booking | Locale plan | LocaleBookingProps |
| [LocaleStageMap](components/LocaleStageMap.md) | domain/Assignments · StageMap | Locale matrix | LocaleStageMapProps |
| [LocaleTransfer](components/LocaleTransfer.md) | domain/Assignments · Transfer | Locale handoff | LocaleTransferProps |
| [LocaleDiffViewer](components/LocaleDiffViewer.md) | domain/Collaboration · DiffViewer | Locale special0 | LocaleDiffViewerProps |
| [LocaleTriStateCheckbox](components/LocaleTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Locale special1 | LocaleTriStateCheckboxProps |
| [LocaleMentions](components/LocaleMentions.md) | domain/Collaboration · Mentions | Locale special2 | LocaleMentionsProps |
| [LocaleConfirmButton](components/LocaleConfirmButton.md) | domain/Collaboration · ConfirmButton | Locale special3 | LocaleConfirmButtonProps |
| [LocaleRichTextToolbar](components/LocaleRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Locale special4 | LocaleRichTextToolbarProps |
| [LocalePersonPicker](components/LocalePersonPicker.md) | domain/Collaboration · Team | Locale special5 | LocalePersonPickerProps |
| [LocaleScene](components/LocaleScene.md) | scenes/Workflow · Review | Locale | LocaleSceneProps |
| [AuthorLookup](components/AuthorLookup.md) | domain/Records · Lookup | Author finder | AuthorLookupProps |
| [AuthorIdentity](components/AuthorIdentity.md) | domain/Records · Identity | Author identity | AuthorIdentityProps |
| [AuthorStageFacet](components/AuthorStageFacet.md) | domain/Records · StageFacet | Author facet | AuthorStageFacetProps |
| [AuthorStatusAction](components/AuthorStatusAction.md) | domain/Records · StatusAction | Author action | AuthorStatusActionProps |
| [AuthorOwner](components/AuthorOwner.md) | domain/Records · Owner | Author assign | AuthorOwnerProps |
| [AuthorMetric](components/AuthorMetric.md) | domain/Metrics · Metric | Author metric | AuthorMetricProps |
| [AuthorValueField](components/AuthorValueField.md) | domain/Metrics · ValueField | Author unit | AuthorValueFieldProps |
| [AuthorThreshold](components/AuthorThreshold.md) | domain/Metrics · Threshold | Author limit | AuthorThresholdProps |
| [AuthorRule](components/AuthorRule.md) | domain/Metrics · Rule | Author filter | AuthorRuleProps |
| [AuthorBatch](components/AuthorBatch.md) | domain/BatchActions · Batch | Author bulk | AuthorBatchProps |
| [AuthorSelectionTotal](components/AuthorSelectionTotal.md) | domain/BatchActions · SelectionTotal | Author sum | AuthorSelectionTotalProps |
| [AuthorRank](components/AuthorRank.md) | domain/Analysis · Rank | Author rank | AuthorRankProps |
| [AuthorShare](components/AuthorShare.md) | domain/Analysis · Share | Author split | AuthorShareProps |
| [AuthorPair](components/AuthorPair.md) | domain/Analysis · Pair | Author compare | AuthorPairProps |
| [AuthorRelation](components/AuthorRelation.md) | domain/Analysis · Relation | Author relation | AuthorRelationProps |
| [AuthorSignal](components/AuthorSignal.md) | domain/Metrics · Signal | Author trend | AuthorSignalProps |
| [AuthorJournal](components/AuthorJournal.md) | domain/Analysis · Journal | Author log | AuthorJournalProps |
| [AuthorChanges](components/AuthorChanges.md) | domain/Analysis · Changes | Author audit | AuthorChangesProps |
| [AuthorProjection](components/AuthorProjection.md) | domain/Metrics · Projection | Author forecast | AuthorProjectionProps |
| [AuthorReport](components/AuthorReport.md) | domain/Analysis · Report | Author report | AuthorReportProps |
| [AuthorChecklist](components/AuthorChecklist.md) | domain/BatchActions · Checklist | Author quality | AuthorChecklistProps |
| [AuthorBooking](components/AuthorBooking.md) | domain/Assignments · Booking | Author plan | AuthorBookingProps |
| [AuthorStageMap](components/AuthorStageMap.md) | domain/Assignments · StageMap | Author matrix | AuthorStageMapProps |
| [AuthorTransfer](components/AuthorTransfer.md) | domain/Assignments · Transfer | Author handoff | AuthorTransferProps |
| [AuthorDiffViewer](components/AuthorDiffViewer.md) | domain/Collaboration · DiffViewer | Author special0 | AuthorDiffViewerProps |
| [AuthorTriStateCheckbox](components/AuthorTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Author special1 | AuthorTriStateCheckboxProps |
| [AuthorMentions](components/AuthorMentions.md) | domain/Collaboration · Mentions | Author special2 | AuthorMentionsProps |
| [AuthorConfirmButton](components/AuthorConfirmButton.md) | domain/Collaboration · ConfirmButton | Author special3 | AuthorConfirmButtonProps |
| [AuthorRichTextToolbar](components/AuthorRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Author special4 | AuthorRichTextToolbarProps |
| [AuthorPersonPicker](components/AuthorPersonPicker.md) | domain/Collaboration · Team | Author special5 | AuthorPersonPickerProps |
| [AuthorScene](components/AuthorScene.md) | scenes/Workflow · Review | Author | AuthorSceneProps |
| [MuseumLookup](components/MuseumLookup.md) | domain/Records · Lookup | Museum finder | MuseumLookupProps |
| [MuseumIdentity](components/MuseumIdentity.md) | domain/Records · Identity | Museum identity | MuseumIdentityProps |
| [MuseumStageFacet](components/MuseumStageFacet.md) | domain/Records · StageFacet | Museum facet | MuseumStageFacetProps |
| [MuseumStatusAction](components/MuseumStatusAction.md) | domain/Records · StatusAction | Museum action | MuseumStatusActionProps |
| [MuseumOwner](components/MuseumOwner.md) | domain/Records · Owner | Museum assign | MuseumOwnerProps |
| [MuseumMetric](components/MuseumMetric.md) | domain/Metrics · Metric | Museum metric | MuseumMetricProps |
| [MuseumValueField](components/MuseumValueField.md) | domain/Metrics · ValueField | Museum unit | MuseumValueFieldProps |
| [MuseumThreshold](components/MuseumThreshold.md) | domain/Metrics · Threshold | Museum limit | MuseumThresholdProps |
| [MuseumRule](components/MuseumRule.md) | domain/Metrics · Rule | Museum filter | MuseumRuleProps |
| [MuseumBatch](components/MuseumBatch.md) | domain/BatchActions · Batch | Museum bulk | MuseumBatchProps |
| [MuseumSelectionTotal](components/MuseumSelectionTotal.md) | domain/BatchActions · SelectionTotal | Museum sum | MuseumSelectionTotalProps |
| [MuseumRank](components/MuseumRank.md) | domain/Analysis · Rank | Museum rank | MuseumRankProps |
| [MuseumShare](components/MuseumShare.md) | domain/Analysis · Share | Museum split | MuseumShareProps |
| [MuseumPair](components/MuseumPair.md) | domain/Analysis · Pair | Museum compare | MuseumPairProps |
| [MuseumRelation](components/MuseumRelation.md) | domain/Analysis · Relation | Museum relation | MuseumRelationProps |
| [MuseumSignal](components/MuseumSignal.md) | domain/Metrics · Signal | Museum trend | MuseumSignalProps |
| [MuseumJournal](components/MuseumJournal.md) | domain/Analysis · Journal | Museum log | MuseumJournalProps |
| [MuseumChanges](components/MuseumChanges.md) | domain/Analysis · Changes | Museum audit | MuseumChangesProps |
| [MuseumProjection](components/MuseumProjection.md) | domain/Metrics · Projection | Museum forecast | MuseumProjectionProps |
| [MuseumReport](components/MuseumReport.md) | domain/Analysis · Report | Museum report | MuseumReportProps |
| [MuseumChecklist](components/MuseumChecklist.md) | domain/BatchActions · Checklist | Museum quality | MuseumChecklistProps |
| [MuseumBooking](components/MuseumBooking.md) | domain/Assignments · Booking | Museum plan | MuseumBookingProps |
| [MuseumStageMap](components/MuseumStageMap.md) | domain/Assignments · StageMap | Museum matrix | MuseumStageMapProps |
| [MuseumTransfer](components/MuseumTransfer.md) | domain/Assignments · Transfer | Museum handoff | MuseumTransferProps |
| [MuseumDiffViewer](components/MuseumDiffViewer.md) | domain/Collaboration · DiffViewer | Museum special0 | MuseumDiffViewerProps |
| [MuseumTriStateCheckbox](components/MuseumTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Museum special1 | MuseumTriStateCheckboxProps |
| [MuseumMentions](components/MuseumMentions.md) | domain/Collaboration · Mentions | Museum special2 | MuseumMentionsProps |
| [MuseumConfirmButton](components/MuseumConfirmButton.md) | domain/Collaboration · ConfirmButton | Museum special3 | MuseumConfirmButtonProps |
| [MuseumRichTextToolbar](components/MuseumRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Museum special4 | MuseumRichTextToolbarProps |
| [MuseumPersonPicker](components/MuseumPersonPicker.md) | domain/Collaboration · Team | Museum special5 | MuseumPersonPickerProps |
| [MuseumScene](components/MuseumScene.md) | scenes/Workflow · Review | Museum | MuseumSceneProps |
| [DatasetLookup](components/DatasetLookup.md) | domain/Records · Lookup | Dataset finder | DatasetLookupProps |
| [DatasetIdentity](components/DatasetIdentity.md) | domain/Records · Identity | Dataset identity | DatasetIdentityProps |
| [DatasetStageFacet](components/DatasetStageFacet.md) | domain/Records · StageFacet | Dataset facet | DatasetStageFacetProps |
| [DatasetStatusAction](components/DatasetStatusAction.md) | domain/Records · StatusAction | Dataset action | DatasetStatusActionProps |
| [DatasetOwner](components/DatasetOwner.md) | domain/Records · Owner | Dataset assign | DatasetOwnerProps |
| [DatasetMetric](components/DatasetMetric.md) | domain/Metrics · Metric | Dataset metric | DatasetMetricProps |
| [DatasetValueField](components/DatasetValueField.md) | domain/Metrics · ValueField | Dataset unit | DatasetValueFieldProps |
| [DatasetThreshold](components/DatasetThreshold.md) | domain/Metrics · Threshold | Dataset limit | DatasetThresholdProps |
| [DatasetRule](components/DatasetRule.md) | domain/Metrics · Rule | Dataset filter | DatasetRuleProps |
| [DatasetBatch](components/DatasetBatch.md) | domain/BatchActions · Batch | Dataset bulk | DatasetBatchProps |
| [DatasetSelectionTotal](components/DatasetSelectionTotal.md) | domain/BatchActions · SelectionTotal | Dataset sum | DatasetSelectionTotalProps |
| [DatasetRank](components/DatasetRank.md) | domain/Analysis · Rank | Dataset rank | DatasetRankProps |
| [DatasetShare](components/DatasetShare.md) | domain/Analysis · Share | Dataset split | DatasetShareProps |
| [DatasetPair](components/DatasetPair.md) | domain/Analysis · Pair | Dataset compare | DatasetPairProps |
| [DatasetRelation](components/DatasetRelation.md) | domain/Analysis · Relation | Dataset relation | DatasetRelationProps |
| [DatasetSignal](components/DatasetSignal.md) | domain/Metrics · Signal | Dataset trend | DatasetSignalProps |
| [DatasetJournal](components/DatasetJournal.md) | domain/Analysis · Journal | Dataset log | DatasetJournalProps |
| [DatasetChanges](components/DatasetChanges.md) | domain/Analysis · Changes | Dataset audit | DatasetChangesProps |
| [DatasetProjection](components/DatasetProjection.md) | domain/Metrics · Projection | Dataset forecast | DatasetProjectionProps |
| [DatasetReport](components/DatasetReport.md) | domain/Analysis · Report | Dataset report | DatasetReportProps |
| [DatasetChecklist](components/DatasetChecklist.md) | domain/BatchActions · Checklist | Dataset quality | DatasetChecklistProps |
| [DatasetBooking](components/DatasetBooking.md) | domain/Assignments · Booking | Dataset plan | DatasetBookingProps |
| [DatasetStageMap](components/DatasetStageMap.md) | domain/Assignments · StageMap | Dataset matrix | DatasetStageMapProps |
| [DatasetTransfer](components/DatasetTransfer.md) | domain/Assignments · Transfer | Dataset handoff | DatasetTransferProps |
| [DatasetDiffViewer](components/DatasetDiffViewer.md) | domain/Collaboration · DiffViewer | Dataset special0 | DatasetDiffViewerProps |
| [DatasetTriStateCheckbox](components/DatasetTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Dataset special1 | DatasetTriStateCheckboxProps |
| [DatasetMentions](components/DatasetMentions.md) | domain/Collaboration · Mentions | Dataset special2 | DatasetMentionsProps |
| [DatasetConfirmButton](components/DatasetConfirmButton.md) | domain/Collaboration · ConfirmButton | Dataset special3 | DatasetConfirmButtonProps |
| [DatasetRichTextToolbar](components/DatasetRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Dataset special4 | DatasetRichTextToolbarProps |
| [DatasetPersonPicker](components/DatasetPersonPicker.md) | domain/Collaboration · Team | Dataset special5 | DatasetPersonPickerProps |
| [DatasetScene](components/DatasetScene.md) | scenes/Workflow · Review | Dataset | DatasetSceneProps |
| [DesignLookup](components/DesignLookup.md) | domain/Records · Lookup | Design finder | DesignLookupProps |
| [DesignIdentity](components/DesignIdentity.md) | domain/Records · Identity | Design identity | DesignIdentityProps |
| [DesignStageFacet](components/DesignStageFacet.md) | domain/Records · StageFacet | Design facet | DesignStageFacetProps |
| [DesignStatusAction](components/DesignStatusAction.md) | domain/Records · StatusAction | Design action | DesignStatusActionProps |
| [DesignOwner](components/DesignOwner.md) | domain/Records · Owner | Design assign | DesignOwnerProps |
| [DesignMetric](components/DesignMetric.md) | domain/Metrics · Metric | Design metric | DesignMetricProps |
| [DesignValueField](components/DesignValueField.md) | domain/Metrics · ValueField | Design unit | DesignValueFieldProps |
| [DesignThreshold](components/DesignThreshold.md) | domain/Metrics · Threshold | Design limit | DesignThresholdProps |
| [DesignRule](components/DesignRule.md) | domain/Metrics · Rule | Design filter | DesignRuleProps |
| [DesignBatch](components/DesignBatch.md) | domain/BatchActions · Batch | Design bulk | DesignBatchProps |
| [DesignSelectionTotal](components/DesignSelectionTotal.md) | domain/BatchActions · SelectionTotal | Design sum | DesignSelectionTotalProps |
| [DesignRank](components/DesignRank.md) | domain/Analysis · Rank | Design rank | DesignRankProps |
| [DesignShare](components/DesignShare.md) | domain/Analysis · Share | Design split | DesignShareProps |
| [DesignPair](components/DesignPair.md) | domain/Analysis · Pair | Design compare | DesignPairProps |
| [DesignRelation](components/DesignRelation.md) | domain/Analysis · Relation | Design relation | DesignRelationProps |
| [DesignSignal](components/DesignSignal.md) | domain/Metrics · Signal | Design trend | DesignSignalProps |
| [DesignJournal](components/DesignJournal.md) | domain/Analysis · Journal | Design log | DesignJournalProps |
| [DesignChanges](components/DesignChanges.md) | domain/Analysis · Changes | Design audit | DesignChangesProps |
| [DesignProjection](components/DesignProjection.md) | domain/Metrics · Projection | Design forecast | DesignProjectionProps |
| [DesignReport](components/DesignReport.md) | domain/Analysis · Report | Design report | DesignReportProps |
| [DesignChecklist](components/DesignChecklist.md) | domain/BatchActions · Checklist | Design quality | DesignChecklistProps |
| [DesignBooking](components/DesignBooking.md) | domain/Assignments · Booking | Design plan | DesignBookingProps |
| [DesignStageMap](components/DesignStageMap.md) | domain/Assignments · StageMap | Design matrix | DesignStageMapProps |
| [DesignTransfer](components/DesignTransfer.md) | domain/Assignments · Transfer | Design handoff | DesignTransferProps |
| [DesignDiffViewer](components/DesignDiffViewer.md) | domain/Collaboration · DiffViewer | Design special0 | DesignDiffViewerProps |
| [DesignTriStateCheckbox](components/DesignTriStateCheckbox.md) | domain/Collaboration · TriStateCheckbox | Design special1 | DesignTriStateCheckboxProps |
| [DesignMentions](components/DesignMentions.md) | domain/Collaboration · Mentions | Design special2 | DesignMentionsProps |
| [DesignConfirmButton](components/DesignConfirmButton.md) | domain/Collaboration · ConfirmButton | Design special3 | DesignConfirmButtonProps |
| [DesignRichTextToolbar](components/DesignRichTextToolbar.md) | domain/Collaboration · RichTextToolbar | Design special4 | DesignRichTextToolbarProps |
| [DesignPersonPicker](components/DesignPersonPicker.md) | domain/Collaboration · Team | Design special5 | DesignPersonPickerProps |
| [DesignScene](components/DesignScene.md) | scenes/Workflow · Review | Design | DesignSceneProps |
| [BudgetLookup](components/BudgetLookup.md) | domain/Records · Lookup | Budget finder | BudgetLookupProps |
| [BudgetIdentity](components/BudgetIdentity.md) | domain/Records · Identity | Budget identity | BudgetIdentityProps |
| [BudgetStageFacet](components/BudgetStageFacet.md) | domain/Records · StageFacet | Budget facet | BudgetStageFacetProps |
| [BudgetStatusAction](components/BudgetStatusAction.md) | domain/Records · StatusAction | Budget action | BudgetStatusActionProps |
| [BudgetOwner](components/BudgetOwner.md) | domain/Records · Owner | Budget assign | BudgetOwnerProps |
| [BudgetMetric](components/BudgetMetric.md) | domain/Metrics · Metric | Budget metric | BudgetMetricProps |
| [BudgetValueField](components/BudgetValueField.md) | domain/Metrics · ValueField | Budget unit | BudgetValueFieldProps |
| [BudgetThreshold](components/BudgetThreshold.md) | domain/Metrics · Threshold | Budget limit | BudgetThresholdProps |
| [BudgetRule](components/BudgetRule.md) | domain/Metrics · Rule | Budget filter | BudgetRuleProps |
| [BudgetBatch](components/BudgetBatch.md) | domain/BatchActions · Batch | Budget bulk | BudgetBatchProps |
| [BudgetSelectionTotal](components/BudgetSelectionTotal.md) | domain/BatchActions · SelectionTotal | Budget sum | BudgetSelectionTotalProps |
| [BudgetRank](components/BudgetRank.md) | domain/Analysis · Rank | Budget rank | BudgetRankProps |
| [BudgetShare](components/BudgetShare.md) | domain/Analysis · Share | Budget split | BudgetShareProps |
| [BudgetPair](components/BudgetPair.md) | domain/Analysis · Pair | Budget compare | BudgetPairProps |
| [BudgetRelation](components/BudgetRelation.md) | domain/Analysis · Relation | Budget relation | BudgetRelationProps |
| [BudgetSignal](components/BudgetSignal.md) | domain/Metrics · Signal | Budget trend | BudgetSignalProps |
| [BudgetJournal](components/BudgetJournal.md) | domain/Analysis · Journal | Budget log | BudgetJournalProps |
| [BudgetChanges](components/BudgetChanges.md) | domain/Analysis · Changes | Budget audit | BudgetChangesProps |
| [BudgetProjection](components/BudgetProjection.md) | domain/Metrics · Projection | Budget forecast | BudgetProjectionProps |
| [BudgetReport](components/BudgetReport.md) | domain/Analysis · Report | Budget report | BudgetReportProps |
| [BudgetChecklist](components/BudgetChecklist.md) | domain/BatchActions · Checklist | Budget quality | BudgetChecklistProps |
| [BudgetBooking](components/BudgetBooking.md) | domain/Assignments · Booking | Budget plan | BudgetBookingProps |
| [BudgetStageMap](components/BudgetStageMap.md) | domain/Assignments · StageMap | Budget matrix | BudgetStageMapProps |
| [BudgetTransfer](components/BudgetTransfer.md) | domain/Assignments · Transfer | Budget handoff | BudgetTransferProps |
| [BudgetQuantityStepper](components/BudgetQuantityStepper.md) | domain/Capacity · QuantityStepper | Budget special0 | BudgetQuantityStepperProps |
| [BudgetPercentInput](components/BudgetPercentInput.md) | domain/Capacity · PercentInput | Budget special1 | BudgetPercentInputProps |
| [BudgetRangeSlider](components/BudgetRangeSlider.md) | domain/Capacity · RangeSlider | Budget special2 | BudgetRangeSliderProps |
| [BudgetCapacitySegments](components/BudgetCapacitySegments.md) | domain/Capacity · CapacitySegments | Budget special3 | BudgetCapacitySegmentsProps |
| [BudgetFanSpeed](components/BudgetFanSpeed.md) | domain/Capacity · Limit | Budget special4 | BudgetFanSpeedProps |
| [BudgetChoiceCards](components/BudgetChoiceCards.md) | domain/Capacity · ChoiceCards | Budget special5 | BudgetChoiceCardsProps |
| [BudgetScene](components/BudgetScene.md) | scenes/Workflow · Allocate | Budget | BudgetSceneProps |
| [AccountLookup](components/AccountLookup.md) | domain/Records · Lookup | Account finder | AccountLookupProps |
| [AccountIdentity](components/AccountIdentity.md) | domain/Records · Identity | Account identity | AccountIdentityProps |
| [AccountStageFacet](components/AccountStageFacet.md) | domain/Records · StageFacet | Account facet | AccountStageFacetProps |
| [AccountStatusAction](components/AccountStatusAction.md) | domain/Records · StatusAction | Account action | AccountStatusActionProps |
| [AccountOwner](components/AccountOwner.md) | domain/Records · Owner | Account assign | AccountOwnerProps |
| [AccountMetric](components/AccountMetric.md) | domain/Metrics · Metric | Account metric | AccountMetricProps |
| [AccountValueField](components/AccountValueField.md) | domain/Metrics · ValueField | Account unit | AccountValueFieldProps |
| [AccountThreshold](components/AccountThreshold.md) | domain/Metrics · Threshold | Account limit | AccountThresholdProps |
| [AccountRule](components/AccountRule.md) | domain/Metrics · Rule | Account filter | AccountRuleProps |
| [AccountBatch](components/AccountBatch.md) | domain/BatchActions · Batch | Account bulk | AccountBatchProps |
| [AccountSelectionTotal](components/AccountSelectionTotal.md) | domain/BatchActions · SelectionTotal | Account sum | AccountSelectionTotalProps |
| [AccountRank](components/AccountRank.md) | domain/Analysis · Rank | Account rank | AccountRankProps |
| [AccountShare](components/AccountShare.md) | domain/Analysis · Share | Account split | AccountShareProps |
| [AccountPair](components/AccountPair.md) | domain/Analysis · Pair | Account compare | AccountPairProps |
| [AccountRelation](components/AccountRelation.md) | domain/Analysis · Relation | Account relation | AccountRelationProps |
| [AccountSignal](components/AccountSignal.md) | domain/Metrics · Signal | Account trend | AccountSignalProps |
| [AccountJournal](components/AccountJournal.md) | domain/Analysis · Journal | Account log | AccountJournalProps |
| [AccountChanges](components/AccountChanges.md) | domain/Analysis · Changes | Account audit | AccountChangesProps |
| [AccountProjection](components/AccountProjection.md) | domain/Metrics · Projection | Account forecast | AccountProjectionProps |
| [AccountReport](components/AccountReport.md) | domain/Analysis · Report | Account report | AccountReportProps |
| [AccountChecklist](components/AccountChecklist.md) | domain/BatchActions · Checklist | Account quality | AccountChecklistProps |
| [AccountBooking](components/AccountBooking.md) | domain/Assignments · Booking | Account plan | AccountBookingProps |
| [AccountStageMap](components/AccountStageMap.md) | domain/Assignments · StageMap | Account matrix | AccountStageMapProps |
| [AccountTransfer](components/AccountTransfer.md) | domain/Assignments · Transfer | Account handoff | AccountTransferProps |
| [AccountQuantityStepper](components/AccountQuantityStepper.md) | domain/Capacity · QuantityStepper | Account special0 | AccountQuantityStepperProps |
| [AccountPercentInput](components/AccountPercentInput.md) | domain/Capacity · PercentInput | Account special1 | AccountPercentInputProps |
| [AccountRangeSlider](components/AccountRangeSlider.md) | domain/Capacity · RangeSlider | Account special2 | AccountRangeSliderProps |
| [AccountCapacitySegments](components/AccountCapacitySegments.md) | domain/Capacity · CapacitySegments | Account special3 | AccountCapacitySegmentsProps |
| [AccountFanSpeed](components/AccountFanSpeed.md) | domain/Capacity · Limit | Account special4 | AccountFanSpeedProps |
| [AccountChoiceCards](components/AccountChoiceCards.md) | domain/Capacity · ChoiceCards | Account special5 | AccountChoiceCardsProps |
| [AccountScene](components/AccountScene.md) | scenes/Workflow · Allocate | Account | AccountSceneProps |
| [MediaLookup](components/MediaLookup.md) | domain/Records · Lookup | Media finder | MediaLookupProps |
| [MediaIdentity](components/MediaIdentity.md) | domain/Records · Identity | Media identity | MediaIdentityProps |
| [MediaStageFacet](components/MediaStageFacet.md) | domain/Records · StageFacet | Media facet | MediaStageFacetProps |
| [MediaStatusAction](components/MediaStatusAction.md) | domain/Records · StatusAction | Media action | MediaStatusActionProps |
| [MediaOwner](components/MediaOwner.md) | domain/Records · Owner | Media assign | MediaOwnerProps |
| [MediaMetric](components/MediaMetric.md) | domain/Metrics · Metric | Media metric | MediaMetricProps |
| [MediaValueField](components/MediaValueField.md) | domain/Metrics · ValueField | Media unit | MediaValueFieldProps |
| [MediaThreshold](components/MediaThreshold.md) | domain/Metrics · Threshold | Media limit | MediaThresholdProps |
| [MediaRule](components/MediaRule.md) | domain/Metrics · Rule | Media filter | MediaRuleProps |
| [MediaBatch](components/MediaBatch.md) | domain/BatchActions · Batch | Media bulk | MediaBatchProps |
| [MediaSelectionTotal](components/MediaSelectionTotal.md) | domain/BatchActions · SelectionTotal | Media sum | MediaSelectionTotalProps |
| [MediaRank](components/MediaRank.md) | domain/Analysis · Rank | Media rank | MediaRankProps |
| [MediaShare](components/MediaShare.md) | domain/Analysis · Share | Media split | MediaShareProps |
| [MediaPair](components/MediaPair.md) | domain/Analysis · Pair | Media compare | MediaPairProps |
| [MediaRelation](components/MediaRelation.md) | domain/Analysis · Relation | Media relation | MediaRelationProps |
| [MediaSignal](components/MediaSignal.md) | domain/Metrics · Signal | Media trend | MediaSignalProps |
| [MediaJournal](components/MediaJournal.md) | domain/Analysis · Journal | Media log | MediaJournalProps |
| [MediaChanges](components/MediaChanges.md) | domain/Analysis · Changes | Media audit | MediaChangesProps |
| [MediaProjection](components/MediaProjection.md) | domain/Metrics · Projection | Media forecast | MediaProjectionProps |
| [MediaReport](components/MediaReport.md) | domain/Analysis · Report | Media report | MediaReportProps |
| [MediaChecklist](components/MediaChecklist.md) | domain/BatchActions · Checklist | Media quality | MediaChecklistProps |
| [MediaBooking](components/MediaBooking.md) | domain/Assignments · Booking | Media plan | MediaBookingProps |
| [MediaStageMap](components/MediaStageMap.md) | domain/Assignments · StageMap | Media matrix | MediaStageMapProps |
| [MediaTransfer](components/MediaTransfer.md) | domain/Assignments · Transfer | Media handoff | MediaTransferProps |
| [MediaQuantityStepper](components/MediaQuantityStepper.md) | domain/Capacity · QuantityStepper | Media special0 | MediaQuantityStepperProps |
| [MediaPercentInput](components/MediaPercentInput.md) | domain/Capacity · PercentInput | Media special1 | MediaPercentInputProps |
| [MediaRangeSlider](components/MediaRangeSlider.md) | domain/Capacity · RangeSlider | Media special2 | MediaRangeSliderProps |
| [MediaCapacitySegments](components/MediaCapacitySegments.md) | domain/Capacity · CapacitySegments | Media special3 | MediaCapacitySegmentsProps |
| [MediaFanSpeed](components/MediaFanSpeed.md) | domain/Capacity · Limit | Media special4 | MediaFanSpeedProps |
| [MediaChoiceCards](components/MediaChoiceCards.md) | domain/Capacity · ChoiceCards | Media special5 | MediaChoiceCardsProps |
| [MediaScene](components/MediaScene.md) | scenes/Workflow · Allocate | Media | MediaSceneProps |
| [CloudLookup](components/CloudLookup.md) | domain/Records · Lookup | Cloud finder | CloudLookupProps |
| [CloudIdentity](components/CloudIdentity.md) | domain/Records · Identity | Cloud identity | CloudIdentityProps |
| [CloudStageFacet](components/CloudStageFacet.md) | domain/Records · StageFacet | Cloud facet | CloudStageFacetProps |
| [CloudStatusAction](components/CloudStatusAction.md) | domain/Records · StatusAction | Cloud action | CloudStatusActionProps |
| [CloudOwner](components/CloudOwner.md) | domain/Records · Owner | Cloud assign | CloudOwnerProps |
| [CloudMetric](components/CloudMetric.md) | domain/Metrics · Metric | Cloud metric | CloudMetricProps |
| [CloudValueField](components/CloudValueField.md) | domain/Metrics · ValueField | Cloud unit | CloudValueFieldProps |
| [CloudThreshold](components/CloudThreshold.md) | domain/Metrics · Threshold | Cloud limit | CloudThresholdProps |
| [CloudRule](components/CloudRule.md) | domain/Metrics · Rule | Cloud filter | CloudRuleProps |
| [CloudBatch](components/CloudBatch.md) | domain/BatchActions · Batch | Cloud bulk | CloudBatchProps |
| [CloudSelectionTotal](components/CloudSelectionTotal.md) | domain/BatchActions · SelectionTotal | Cloud sum | CloudSelectionTotalProps |
| [CloudRank](components/CloudRank.md) | domain/Analysis · Rank | Cloud rank | CloudRankProps |
| [CloudShare](components/CloudShare.md) | domain/Analysis · Share | Cloud split | CloudShareProps |
| [CloudPair](components/CloudPair.md) | domain/Analysis · Pair | Cloud compare | CloudPairProps |
| [CloudRelation](components/CloudRelation.md) | domain/Analysis · Relation | Cloud relation | CloudRelationProps |
| [CloudSignal](components/CloudSignal.md) | domain/Metrics · Signal | Cloud trend | CloudSignalProps |
| [CloudJournal](components/CloudJournal.md) | domain/Analysis · Journal | Cloud log | CloudJournalProps |
| [CloudChanges](components/CloudChanges.md) | domain/Analysis · Changes | Cloud audit | CloudChangesProps |
| [CloudProjection](components/CloudProjection.md) | domain/Metrics · Projection | Cloud forecast | CloudProjectionProps |
| [CloudReport](components/CloudReport.md) | domain/Analysis · Report | Cloud report | CloudReportProps |
| [CloudChecklist](components/CloudChecklist.md) | domain/BatchActions · Checklist | Cloud quality | CloudChecklistProps |
| [CloudBooking](components/CloudBooking.md) | domain/Assignments · Booking | Cloud plan | CloudBookingProps |
| [CloudStageMap](components/CloudStageMap.md) | domain/Assignments · StageMap | Cloud matrix | CloudStageMapProps |
| [CloudTransfer](components/CloudTransfer.md) | domain/Assignments · Transfer | Cloud handoff | CloudTransferProps |
| [CloudQuantityStepper](components/CloudQuantityStepper.md) | domain/Capacity · QuantityStepper | Cloud special0 | CloudQuantityStepperProps |
| [CloudPercentInput](components/CloudPercentInput.md) | domain/Capacity · PercentInput | Cloud special1 | CloudPercentInputProps |
| [CloudRangeSlider](components/CloudRangeSlider.md) | domain/Capacity · RangeSlider | Cloud special2 | CloudRangeSliderProps |
| [CloudCapacitySegments](components/CloudCapacitySegments.md) | domain/Capacity · CapacitySegments | Cloud special3 | CloudCapacitySegmentsProps |
| [CloudFanSpeed](components/CloudFanSpeed.md) | domain/Capacity · Limit | Cloud special4 | CloudFanSpeedProps |
| [CloudChoiceCards](components/CloudChoiceCards.md) | domain/Capacity · ChoiceCards | Cloud special5 | CloudChoiceCardsProps |
| [CloudScene](components/CloudScene.md) | scenes/Workflow · Allocate | Cloud | CloudSceneProps |
| [LicenseLookup](components/LicenseLookup.md) | domain/Records · Lookup | License finder | LicenseLookupProps |
| [LicenseIdentity](components/LicenseIdentity.md) | domain/Records · Identity | License identity | LicenseIdentityProps |
| [LicenseStageFacet](components/LicenseStageFacet.md) | domain/Records · StageFacet | License facet | LicenseStageFacetProps |
| [LicenseStatusAction](components/LicenseStatusAction.md) | domain/Records · StatusAction | License action | LicenseStatusActionProps |
| [LicenseOwner](components/LicenseOwner.md) | domain/Records · Owner | License assign | LicenseOwnerProps |
| [LicenseMetric](components/LicenseMetric.md) | domain/Metrics · Metric | License metric | LicenseMetricProps |
| [LicenseValueField](components/LicenseValueField.md) | domain/Metrics · ValueField | License unit | LicenseValueFieldProps |
| [LicenseThreshold](components/LicenseThreshold.md) | domain/Metrics · Threshold | License limit | LicenseThresholdProps |
| [LicenseRule](components/LicenseRule.md) | domain/Metrics · Rule | License filter | LicenseRuleProps |
| [LicenseBatch](components/LicenseBatch.md) | domain/BatchActions · Batch | License bulk | LicenseBatchProps |
| [LicenseSelectionTotal](components/LicenseSelectionTotal.md) | domain/BatchActions · SelectionTotal | License sum | LicenseSelectionTotalProps |
| [LicenseRank](components/LicenseRank.md) | domain/Analysis · Rank | License rank | LicenseRankProps |
| [LicenseShare](components/LicenseShare.md) | domain/Analysis · Share | License split | LicenseShareProps |
| [LicensePair](components/LicensePair.md) | domain/Analysis · Pair | License compare | LicensePairProps |
| [LicenseRelation](components/LicenseRelation.md) | domain/Analysis · Relation | License relation | LicenseRelationProps |
| [LicenseSignal](components/LicenseSignal.md) | domain/Metrics · Signal | License trend | LicenseSignalProps |
| [LicenseJournal](components/LicenseJournal.md) | domain/Analysis · Journal | License log | LicenseJournalProps |
| [LicenseChanges](components/LicenseChanges.md) | domain/Analysis · Changes | License audit | LicenseChangesProps |
| [LicenseProjection](components/LicenseProjection.md) | domain/Metrics · Projection | License forecast | LicenseProjectionProps |
| [LicenseReport](components/LicenseReport.md) | domain/Analysis · Report | License report | LicenseReportProps |
| [LicenseChecklist](components/LicenseChecklist.md) | domain/BatchActions · Checklist | License quality | LicenseChecklistProps |
| [LicenseBooking](components/LicenseBooking.md) | domain/Assignments · Booking | License plan | LicenseBookingProps |
| [LicenseStageMap](components/LicenseStageMap.md) | domain/Assignments · StageMap | License matrix | LicenseStageMapProps |
| [LicenseTransfer](components/LicenseTransfer.md) | domain/Assignments · Transfer | License handoff | LicenseTransferProps |
| [LicenseQuantityStepper](components/LicenseQuantityStepper.md) | domain/Capacity · QuantityStepper | License special0 | LicenseQuantityStepperProps |
| [LicensePercentInput](components/LicensePercentInput.md) | domain/Capacity · PercentInput | License special1 | LicensePercentInputProps |
| [LicenseRangeSlider](components/LicenseRangeSlider.md) | domain/Capacity · RangeSlider | License special2 | LicenseRangeSliderProps |
| [LicenseCapacitySegments](components/LicenseCapacitySegments.md) | domain/Capacity · CapacitySegments | License special3 | LicenseCapacitySegmentsProps |
| [LicenseFanSpeed](components/LicenseFanSpeed.md) | domain/Capacity · Limit | License special4 | LicenseFanSpeedProps |
| [LicenseChoiceCards](components/LicenseChoiceCards.md) | domain/Capacity · ChoiceCards | License special5 | LicenseChoiceCardsProps |
| [LicenseScene](components/LicenseScene.md) | scenes/Workflow · Allocate | License | LicenseSceneProps |
| [SupplyLookup](components/SupplyLookup.md) | domain/Records · Lookup | Supply finder | SupplyLookupProps |
| [SupplyIdentity](components/SupplyIdentity.md) | domain/Records · Identity | Supply identity | SupplyIdentityProps |
| [SupplyStageFacet](components/SupplyStageFacet.md) | domain/Records · StageFacet | Supply facet | SupplyStageFacetProps |
| [SupplyStatusAction](components/SupplyStatusAction.md) | domain/Records · StatusAction | Supply action | SupplyStatusActionProps |
| [SupplyOwner](components/SupplyOwner.md) | domain/Records · Owner | Supply assign | SupplyOwnerProps |
| [SupplyMetric](components/SupplyMetric.md) | domain/Metrics · Metric | Supply metric | SupplyMetricProps |
| [SupplyValueField](components/SupplyValueField.md) | domain/Metrics · ValueField | Supply unit | SupplyValueFieldProps |
| [SupplyThreshold](components/SupplyThreshold.md) | domain/Metrics · Threshold | Supply limit | SupplyThresholdProps |
| [SupplyRule](components/SupplyRule.md) | domain/Metrics · Rule | Supply filter | SupplyRuleProps |
| [SupplyBatch](components/SupplyBatch.md) | domain/BatchActions · Batch | Supply bulk | SupplyBatchProps |
| [SupplySelectionTotal](components/SupplySelectionTotal.md) | domain/BatchActions · SelectionTotal | Supply sum | SupplySelectionTotalProps |
| [SupplyRank](components/SupplyRank.md) | domain/Analysis · Rank | Supply rank | SupplyRankProps |
| [SupplyShare](components/SupplyShare.md) | domain/Analysis · Share | Supply split | SupplyShareProps |
| [SupplyPair](components/SupplyPair.md) | domain/Analysis · Pair | Supply compare | SupplyPairProps |
| [SupplyRelation](components/SupplyRelation.md) | domain/Analysis · Relation | Supply relation | SupplyRelationProps |
| [SupplySignal](components/SupplySignal.md) | domain/Metrics · Signal | Supply trend | SupplySignalProps |
| [SupplyJournal](components/SupplyJournal.md) | domain/Analysis · Journal | Supply log | SupplyJournalProps |
| [SupplyChanges](components/SupplyChanges.md) | domain/Analysis · Changes | Supply audit | SupplyChangesProps |
| [SupplyProjection](components/SupplyProjection.md) | domain/Metrics · Projection | Supply forecast | SupplyProjectionProps |
| [SupplyReport](components/SupplyReport.md) | domain/Analysis · Report | Supply report | SupplyReportProps |
| [SupplyChecklist](components/SupplyChecklist.md) | domain/BatchActions · Checklist | Supply quality | SupplyChecklistProps |
| [SupplyBooking](components/SupplyBooking.md) | domain/Assignments · Booking | Supply plan | SupplyBookingProps |
| [SupplyStageMap](components/SupplyStageMap.md) | domain/Assignments · StageMap | Supply matrix | SupplyStageMapProps |
| [SupplyTransfer](components/SupplyTransfer.md) | domain/Assignments · Transfer | Supply handoff | SupplyTransferProps |
| [SupplyQuantityStepper](components/SupplyQuantityStepper.md) | domain/Capacity · QuantityStepper | Supply special0 | SupplyQuantityStepperProps |
| [SupplyPercentInput](components/SupplyPercentInput.md) | domain/Capacity · PercentInput | Supply special1 | SupplyPercentInputProps |
| [SupplyRangeSlider](components/SupplyRangeSlider.md) | domain/Capacity · RangeSlider | Supply special2 | SupplyRangeSliderProps |
| [SupplyCapacitySegments](components/SupplyCapacitySegments.md) | domain/Capacity · CapacitySegments | Supply special3 | SupplyCapacitySegmentsProps |
| [SupplyFanSpeed](components/SupplyFanSpeed.md) | domain/Capacity · Limit | Supply special4 | SupplyFanSpeedProps |
| [SupplyChoiceCards](components/SupplyChoiceCards.md) | domain/Capacity · ChoiceCards | Supply special5 | SupplyChoiceCardsProps |
| [SupplyScene](components/SupplyScene.md) | scenes/Workflow · Allocate | Supply | SupplySceneProps |
| [LibraryLookup](components/LibraryLookup.md) | domain/Records · Lookup | Library finder | LibraryLookupProps |
| [LibraryIdentity](components/LibraryIdentity.md) | domain/Records · Identity | Library identity | LibraryIdentityProps |
| [LibraryStageFacet](components/LibraryStageFacet.md) | domain/Records · StageFacet | Library facet | LibraryStageFacetProps |
| [LibraryStatusAction](components/LibraryStatusAction.md) | domain/Records · StatusAction | Library action | LibraryStatusActionProps |
| [LibraryOwner](components/LibraryOwner.md) | domain/Records · Owner | Library assign | LibraryOwnerProps |
| [LibraryMetric](components/LibraryMetric.md) | domain/Metrics · Metric | Library metric | LibraryMetricProps |
| [LibraryValueField](components/LibraryValueField.md) | domain/Metrics · ValueField | Library unit | LibraryValueFieldProps |
| [LibraryThreshold](components/LibraryThreshold.md) | domain/Metrics · Threshold | Library limit | LibraryThresholdProps |
| [LibraryRule](components/LibraryRule.md) | domain/Metrics · Rule | Library filter | LibraryRuleProps |
| [LibraryBatch](components/LibraryBatch.md) | domain/BatchActions · Batch | Library bulk | LibraryBatchProps |
| [LibrarySelectionTotal](components/LibrarySelectionTotal.md) | domain/BatchActions · SelectionTotal | Library sum | LibrarySelectionTotalProps |
| [LibraryRank](components/LibraryRank.md) | domain/Analysis · Rank | Library rank | LibraryRankProps |
| [LibraryShare](components/LibraryShare.md) | domain/Analysis · Share | Library split | LibraryShareProps |
| [LibraryPair](components/LibraryPair.md) | domain/Analysis · Pair | Library compare | LibraryPairProps |
| [LibraryRelation](components/LibraryRelation.md) | domain/Analysis · Relation | Library relation | LibraryRelationProps |
| [LibrarySignal](components/LibrarySignal.md) | domain/Metrics · Signal | Library trend | LibrarySignalProps |
| [LibraryJournal](components/LibraryJournal.md) | domain/Analysis · Journal | Library log | LibraryJournalProps |
| [LibraryChanges](components/LibraryChanges.md) | domain/Analysis · Changes | Library audit | LibraryChangesProps |
| [LibraryProjection](components/LibraryProjection.md) | domain/Metrics · Projection | Library forecast | LibraryProjectionProps |
| [LibraryReport](components/LibraryReport.md) | domain/Analysis · Report | Library report | LibraryReportProps |
| [LibraryChecklist](components/LibraryChecklist.md) | domain/BatchActions · Checklist | Library quality | LibraryChecklistProps |
| [LibraryBooking](components/LibraryBooking.md) | domain/Assignments · Booking | Library plan | LibraryBookingProps |
| [LibraryStageMap](components/LibraryStageMap.md) | domain/Assignments · StageMap | Library matrix | LibraryStageMapProps |
| [LibraryTransfer](components/LibraryTransfer.md) | domain/Assignments · Transfer | Library handoff | LibraryTransferProps |
| [LibraryQuantityStepper](components/LibraryQuantityStepper.md) | domain/Capacity · QuantityStepper | Library special0 | LibraryQuantityStepperProps |
| [LibraryPercentInput](components/LibraryPercentInput.md) | domain/Capacity · PercentInput | Library special1 | LibraryPercentInputProps |
| [LibraryRangeSlider](components/LibraryRangeSlider.md) | domain/Capacity · RangeSlider | Library special2 | LibraryRangeSliderProps |
| [LibraryCapacitySegments](components/LibraryCapacitySegments.md) | domain/Capacity · CapacitySegments | Library special3 | LibraryCapacitySegmentsProps |
| [LibraryFanSpeed](components/LibraryFanSpeed.md) | domain/Capacity · Limit | Library special4 | LibraryFanSpeedProps |
| [LibraryChoiceCards](components/LibraryChoiceCards.md) | domain/Capacity · ChoiceCards | Library special5 | LibraryChoiceCardsProps |
| [LibraryScene](components/LibraryScene.md) | scenes/Workflow · Allocate | Library | LibrarySceneProps |
| [RentalLookup](components/RentalLookup.md) | domain/Records · Lookup | Rental finder | RentalLookupProps |
| [RentalIdentity](components/RentalIdentity.md) | domain/Records · Identity | Rental identity | RentalIdentityProps |
| [RentalStageFacet](components/RentalStageFacet.md) | domain/Records · StageFacet | Rental facet | RentalStageFacetProps |
| [RentalStatusAction](components/RentalStatusAction.md) | domain/Records · StatusAction | Rental action | RentalStatusActionProps |
| [RentalOwner](components/RentalOwner.md) | domain/Records · Owner | Rental assign | RentalOwnerProps |
| [RentalMetric](components/RentalMetric.md) | domain/Metrics · Metric | Rental metric | RentalMetricProps |
| [RentalValueField](components/RentalValueField.md) | domain/Metrics · ValueField | Rental unit | RentalValueFieldProps |
| [RentalThreshold](components/RentalThreshold.md) | domain/Metrics · Threshold | Rental limit | RentalThresholdProps |
| [RentalRule](components/RentalRule.md) | domain/Metrics · Rule | Rental filter | RentalRuleProps |
| [RentalBatch](components/RentalBatch.md) | domain/BatchActions · Batch | Rental bulk | RentalBatchProps |
| [RentalSelectionTotal](components/RentalSelectionTotal.md) | domain/BatchActions · SelectionTotal | Rental sum | RentalSelectionTotalProps |
| [RentalRank](components/RentalRank.md) | domain/Analysis · Rank | Rental rank | RentalRankProps |
| [RentalShare](components/RentalShare.md) | domain/Analysis · Share | Rental split | RentalShareProps |
| [RentalPair](components/RentalPair.md) | domain/Analysis · Pair | Rental compare | RentalPairProps |
| [RentalRelation](components/RentalRelation.md) | domain/Analysis · Relation | Rental relation | RentalRelationProps |
| [RentalSignal](components/RentalSignal.md) | domain/Metrics · Signal | Rental trend | RentalSignalProps |
| [RentalJournal](components/RentalJournal.md) | domain/Analysis · Journal | Rental log | RentalJournalProps |
| [RentalChanges](components/RentalChanges.md) | domain/Analysis · Changes | Rental audit | RentalChangesProps |
| [RentalProjection](components/RentalProjection.md) | domain/Metrics · Projection | Rental forecast | RentalProjectionProps |
| [RentalReport](components/RentalReport.md) | domain/Analysis · Report | Rental report | RentalReportProps |
| [RentalChecklist](components/RentalChecklist.md) | domain/BatchActions · Checklist | Rental quality | RentalChecklistProps |
| [RentalBooking](components/RentalBooking.md) | domain/Assignments · Booking | Rental plan | RentalBookingProps |
| [RentalStageMap](components/RentalStageMap.md) | domain/Assignments · StageMap | Rental matrix | RentalStageMapProps |
| [RentalTransfer](components/RentalTransfer.md) | domain/Assignments · Transfer | Rental handoff | RentalTransferProps |
| [RentalQuantityStepper](components/RentalQuantityStepper.md) | domain/Capacity · QuantityStepper | Rental special0 | RentalQuantityStepperProps |
| [RentalPercentInput](components/RentalPercentInput.md) | domain/Capacity · PercentInput | Rental special1 | RentalPercentInputProps |
| [RentalRangeSlider](components/RentalRangeSlider.md) | domain/Capacity · RangeSlider | Rental special2 | RentalRangeSliderProps |
| [RentalCapacitySegments](components/RentalCapacitySegments.md) | domain/Capacity · CapacitySegments | Rental special3 | RentalCapacitySegmentsProps |
| [RentalFanSpeed](components/RentalFanSpeed.md) | domain/Capacity · Limit | Rental special4 | RentalFanSpeedProps |
| [RentalChoiceCards](components/RentalChoiceCards.md) | domain/Capacity · ChoiceCards | Rental special5 | RentalChoiceCardsProps |
| [RentalScene](components/RentalScene.md) | scenes/Workflow · Allocate | Rental | RentalSceneProps |
| [FundLookup](components/FundLookup.md) | domain/Records · Lookup | Fund finder | FundLookupProps |
| [FundIdentity](components/FundIdentity.md) | domain/Records · Identity | Fund identity | FundIdentityProps |
| [FundStageFacet](components/FundStageFacet.md) | domain/Records · StageFacet | Fund facet | FundStageFacetProps |
| [FundStatusAction](components/FundStatusAction.md) | domain/Records · StatusAction | Fund action | FundStatusActionProps |
| [FundOwner](components/FundOwner.md) | domain/Records · Owner | Fund assign | FundOwnerProps |
| [FundMetric](components/FundMetric.md) | domain/Metrics · Metric | Fund metric | FundMetricProps |
| [FundValueField](components/FundValueField.md) | domain/Metrics · ValueField | Fund unit | FundValueFieldProps |
| [FundThreshold](components/FundThreshold.md) | domain/Metrics · Threshold | Fund limit | FundThresholdProps |
| [FundRule](components/FundRule.md) | domain/Metrics · Rule | Fund filter | FundRuleProps |
| [FundBatch](components/FundBatch.md) | domain/BatchActions · Batch | Fund bulk | FundBatchProps |
| [FundSelectionTotal](components/FundSelectionTotal.md) | domain/BatchActions · SelectionTotal | Fund sum | FundSelectionTotalProps |
| [FundRank](components/FundRank.md) | domain/Analysis · Rank | Fund rank | FundRankProps |
| [FundShare](components/FundShare.md) | domain/Analysis · Share | Fund split | FundShareProps |
| [FundPair](components/FundPair.md) | domain/Analysis · Pair | Fund compare | FundPairProps |
| [FundRelation](components/FundRelation.md) | domain/Analysis · Relation | Fund relation | FundRelationProps |
| [FundSignal](components/FundSignal.md) | domain/Metrics · Signal | Fund trend | FundSignalProps |
| [FundJournal](components/FundJournal.md) | domain/Analysis · Journal | Fund log | FundJournalProps |
| [FundChanges](components/FundChanges.md) | domain/Analysis · Changes | Fund audit | FundChangesProps |
| [FundProjection](components/FundProjection.md) | domain/Metrics · Projection | Fund forecast | FundProjectionProps |
| [FundReport](components/FundReport.md) | domain/Analysis · Report | Fund report | FundReportProps |
| [FundChecklist](components/FundChecklist.md) | domain/BatchActions · Checklist | Fund quality | FundChecklistProps |
| [FundBooking](components/FundBooking.md) | domain/Assignments · Booking | Fund plan | FundBookingProps |
| [FundStageMap](components/FundStageMap.md) | domain/Assignments · StageMap | Fund matrix | FundStageMapProps |
| [FundTransfer](components/FundTransfer.md) | domain/Assignments · Transfer | Fund handoff | FundTransferProps |
| [FundQuantityStepper](components/FundQuantityStepper.md) | domain/Capacity · QuantityStepper | Fund special0 | FundQuantityStepperProps |
| [FundPercentInput](components/FundPercentInput.md) | domain/Capacity · PercentInput | Fund special1 | FundPercentInputProps |
| [FundRangeSlider](components/FundRangeSlider.md) | domain/Capacity · RangeSlider | Fund special2 | FundRangeSliderProps |
| [FundCapacitySegments](components/FundCapacitySegments.md) | domain/Capacity · CapacitySegments | Fund special3 | FundCapacitySegmentsProps |
| [FundFanSpeed](components/FundFanSpeed.md) | domain/Capacity · Limit | Fund special4 | FundFanSpeedProps |
| [FundChoiceCards](components/FundChoiceCards.md) | domain/Capacity · ChoiceCards | Fund special5 | FundChoiceCardsProps |
| [FundScene](components/FundScene.md) | scenes/Workflow · Allocate | Fund | FundSceneProps |
| [SprintLookup](components/SprintLookup.md) | domain/Records · Lookup | Sprint finder | SprintLookupProps |
| [SprintIdentity](components/SprintIdentity.md) | domain/Records · Identity | Sprint identity | SprintIdentityProps |
| [SprintStageFacet](components/SprintStageFacet.md) | domain/Records · StageFacet | Sprint facet | SprintStageFacetProps |
| [SprintStatusAction](components/SprintStatusAction.md) | domain/Records · StatusAction | Sprint action | SprintStatusActionProps |
| [SprintOwner](components/SprintOwner.md) | domain/Records · Owner | Sprint assign | SprintOwnerProps |
| [SprintMetric](components/SprintMetric.md) | domain/Metrics · Metric | Sprint metric | SprintMetricProps |
| [SprintValueField](components/SprintValueField.md) | domain/Metrics · ValueField | Sprint unit | SprintValueFieldProps |
| [SprintThreshold](components/SprintThreshold.md) | domain/Metrics · Threshold | Sprint limit | SprintThresholdProps |
| [SprintRule](components/SprintRule.md) | domain/Metrics · Rule | Sprint filter | SprintRuleProps |
| [SprintBatch](components/SprintBatch.md) | domain/BatchActions · Batch | Sprint bulk | SprintBatchProps |
| [SprintSelectionTotal](components/SprintSelectionTotal.md) | domain/BatchActions · SelectionTotal | Sprint sum | SprintSelectionTotalProps |
| [SprintRank](components/SprintRank.md) | domain/Analysis · Rank | Sprint rank | SprintRankProps |
| [SprintShare](components/SprintShare.md) | domain/Analysis · Share | Sprint split | SprintShareProps |
| [SprintPair](components/SprintPair.md) | domain/Analysis · Pair | Sprint compare | SprintPairProps |
| [SprintRelation](components/SprintRelation.md) | domain/Analysis · Relation | Sprint relation | SprintRelationProps |
| [SprintSignal](components/SprintSignal.md) | domain/Metrics · Signal | Sprint trend | SprintSignalProps |
| [SprintJournal](components/SprintJournal.md) | domain/Analysis · Journal | Sprint log | SprintJournalProps |
| [SprintChanges](components/SprintChanges.md) | domain/Analysis · Changes | Sprint audit | SprintChangesProps |
| [SprintProjection](components/SprintProjection.md) | domain/Metrics · Projection | Sprint forecast | SprintProjectionProps |
| [SprintReport](components/SprintReport.md) | domain/Analysis · Report | Sprint report | SprintReportProps |
| [SprintChecklist](components/SprintChecklist.md) | domain/BatchActions · Checklist | Sprint quality | SprintChecklistProps |
| [SprintBooking](components/SprintBooking.md) | domain/Assignments · Booking | Sprint plan | SprintBookingProps |
| [SprintStageMap](components/SprintStageMap.md) | domain/Assignments · StageMap | Sprint matrix | SprintStageMapProps |
| [SprintTransfer](components/SprintTransfer.md) | domain/Assignments · Transfer | Sprint handoff | SprintTransferProps |
| [SprintQuantityStepper](components/SprintQuantityStepper.md) | domain/Capacity · QuantityStepper | Sprint special0 | SprintQuantityStepperProps |
| [SprintPercentInput](components/SprintPercentInput.md) | domain/Capacity · PercentInput | Sprint special1 | SprintPercentInputProps |
| [SprintRangeSlider](components/SprintRangeSlider.md) | domain/Capacity · RangeSlider | Sprint special2 | SprintRangeSliderProps |
| [SprintCapacitySegments](components/SprintCapacitySegments.md) | domain/Capacity · CapacitySegments | Sprint special3 | SprintCapacitySegmentsProps |
| [SprintFanSpeed](components/SprintFanSpeed.md) | domain/Capacity · Limit | Sprint special4 | SprintFanSpeedProps |
| [SprintChoiceCards](components/SprintChoiceCards.md) | domain/Capacity · ChoiceCards | Sprint special5 | SprintChoiceCardsProps |
| [SprintScene](components/SprintScene.md) | scenes/Workflow · Allocate | Sprint | SprintSceneProps |
| [AirLookup](components/AirLookup.md) | domain/Records · Lookup | Air finder | AirLookupProps |
| [AirIdentity](components/AirIdentity.md) | domain/Records · Identity | Air identity | AirIdentityProps |
| [AirStageFacet](components/AirStageFacet.md) | domain/Records · StageFacet | Air facet | AirStageFacetProps |
| [AirStatusAction](components/AirStatusAction.md) | domain/Records · StatusAction | Air action | AirStatusActionProps |
| [AirOwner](components/AirOwner.md) | domain/Records · Owner | Air assign | AirOwnerProps |
| [AirMetric](components/AirMetric.md) | domain/Metrics · Metric | Air metric | AirMetricProps |
| [AirValueField](components/AirValueField.md) | domain/Metrics · ValueField | Air unit | AirValueFieldProps |
| [AirThreshold](components/AirThreshold.md) | domain/Metrics · Threshold | Air limit | AirThresholdProps |
| [AirRule](components/AirRule.md) | domain/Metrics · Rule | Air filter | AirRuleProps |
| [AirBatch](components/AirBatch.md) | domain/BatchActions · Batch | Air bulk | AirBatchProps |
| [AirSelectionTotal](components/AirSelectionTotal.md) | domain/BatchActions · SelectionTotal | Air sum | AirSelectionTotalProps |
| [AirRank](components/AirRank.md) | domain/Analysis · Rank | Air rank | AirRankProps |
| [AirShare](components/AirShare.md) | domain/Analysis · Share | Air split | AirShareProps |
| [AirPair](components/AirPair.md) | domain/Analysis · Pair | Air compare | AirPairProps |
| [AirRelation](components/AirRelation.md) | domain/Analysis · Relation | Air relation | AirRelationProps |
| [AirSignal](components/AirSignal.md) | domain/Metrics · Signal | Air trend | AirSignalProps |
| [AirJournal](components/AirJournal.md) | domain/Analysis · Journal | Air log | AirJournalProps |
| [AirChanges](components/AirChanges.md) | domain/Analysis · Changes | Air audit | AirChangesProps |
| [AirProjection](components/AirProjection.md) | domain/Metrics · Projection | Air forecast | AirProjectionProps |
| [AirReport](components/AirReport.md) | domain/Analysis · Report | Air report | AirReportProps |
| [AirChecklist](components/AirChecklist.md) | domain/BatchActions · Checklist | Air quality | AirChecklistProps |
| [AirBooking](components/AirBooking.md) | domain/Assignments · Booking | Air plan | AirBookingProps |
| [AirStageMap](components/AirStageMap.md) | domain/Assignments · StageMap | Air matrix | AirStageMapProps |
| [AirTransfer](components/AirTransfer.md) | domain/Assignments · Transfer | Air handoff | AirTransferProps |
| [AirAnomalyMap](components/AirAnomalyMap.md) | domain/Monitoring · AnomalyMap | Air special0 | AirAnomalyMapProps |
| [AirThresholds](components/AirThresholds.md) | domain/Capacity · Limit | Air special1 | AirThresholdsProps |
| [AirLatencyProbe](components/AirLatencyProbe.md) | domain/Monitoring · LatencyProbe | Air special2 | AirLatencyProbeProps |
| [AirEventRibbon](components/AirEventRibbon.md) | domain/Scheduling · ResourceTimeline | Air special3 | AirEventRibbonProps |
| [AirToggleGroup](components/AirToggleGroup.md) | domain/Collaboration · ToggleGroup | Air special4 | AirToggleGroupProps |
| [AirTopology](components/AirTopology.md) | domain/Monitoring · Topology | Air special5 | AirTopologyProps |
| [AirScene](components/AirScene.md) | scenes/Workflow · Monitor | Air | AirSceneProps |
| [GridLookup](components/GridLookup.md) | domain/Records · Lookup | Grid finder | GridLookupProps |
| [GridIdentity](components/GridIdentity.md) | domain/Records · Identity | Grid identity | GridIdentityProps |
| [GridStageFacet](components/GridStageFacet.md) | domain/Records · StageFacet | Grid facet | GridStageFacetProps |
| [GridStatusAction](components/GridStatusAction.md) | domain/Records · StatusAction | Grid action | GridStatusActionProps |
| [GridOwner](components/GridOwner.md) | domain/Records · Owner | Grid assign | GridOwnerProps |
| [GridMetric](components/GridMetric.md) | domain/Metrics · Metric | Grid metric | GridMetricProps |
| [GridValueField](components/GridValueField.md) | domain/Metrics · ValueField | Grid unit | GridValueFieldProps |
| [GridThreshold](components/GridThreshold.md) | domain/Metrics · Threshold | Grid limit | GridThresholdProps |
| [GridRule](components/GridRule.md) | domain/Metrics · Rule | Grid filter | GridRuleProps |
| [GridBatch](components/GridBatch.md) | domain/BatchActions · Batch | Grid bulk | GridBatchProps |
| [GridSelectionTotal](components/GridSelectionTotal.md) | domain/BatchActions · SelectionTotal | Grid sum | GridSelectionTotalProps |
| [GridRank](components/GridRank.md) | domain/Analysis · Rank | Grid rank | GridRankProps |
| [GridShare](components/GridShare.md) | domain/Analysis · Share | Grid split | GridShareProps |
| [GridPair](components/GridPair.md) | domain/Analysis · Pair | Grid compare | GridPairProps |
| [GridRelation](components/GridRelation.md) | domain/Analysis · Relation | Grid relation | GridRelationProps |
| [GridSignal](components/GridSignal.md) | domain/Metrics · Signal | Grid trend | GridSignalProps |
| [GridJournal](components/GridJournal.md) | domain/Analysis · Journal | Grid log | GridJournalProps |
| [GridChanges](components/GridChanges.md) | domain/Analysis · Changes | Grid audit | GridChangesProps |
| [GridProjection](components/GridProjection.md) | domain/Metrics · Projection | Grid forecast | GridProjectionProps |
| [GridReport](components/GridReport.md) | domain/Analysis · Report | Grid report | GridReportProps |
| [GridChecklist](components/GridChecklist.md) | domain/BatchActions · Checklist | Grid quality | GridChecklistProps |
| [GridBooking](components/GridBooking.md) | domain/Assignments · Booking | Grid plan | GridBookingProps |
| [GridStageMap](components/GridStageMap.md) | domain/Assignments · StageMap | Grid matrix | GridStageMapProps |
| [GridTransfer](components/GridTransfer.md) | domain/Assignments · Transfer | Grid handoff | GridTransferProps |
| [GridAnomalyMap](components/GridAnomalyMap.md) | domain/Monitoring · AnomalyMap | Grid special0 | GridAnomalyMapProps |
| [GridThresholds](components/GridThresholds.md) | domain/Capacity · Limit | Grid special1 | GridThresholdsProps |
| [GridLatencyProbe](components/GridLatencyProbe.md) | domain/Monitoring · LatencyProbe | Grid special2 | GridLatencyProbeProps |
| [GridEventRibbon](components/GridEventRibbon.md) | domain/Scheduling · ResourceTimeline | Grid special3 | GridEventRibbonProps |
| [GridToggleGroup](components/GridToggleGroup.md) | domain/Collaboration · ToggleGroup | Grid special4 | GridToggleGroupProps |
| [GridTopology](components/GridTopology.md) | domain/Monitoring · Topology | Grid special5 | GridTopologyProps |
| [GridScene](components/GridScene.md) | scenes/Workflow · Monitor | Grid | GridSceneProps |
| [AgroLookup](components/AgroLookup.md) | domain/Records · Lookup | Agro finder | AgroLookupProps |
| [AgroIdentity](components/AgroIdentity.md) | domain/Records · Identity | Agro identity | AgroIdentityProps |
| [AgroStageFacet](components/AgroStageFacet.md) | domain/Records · StageFacet | Agro facet | AgroStageFacetProps |
| [AgroStatusAction](components/AgroStatusAction.md) | domain/Records · StatusAction | Agro action | AgroStatusActionProps |
| [AgroOwner](components/AgroOwner.md) | domain/Records · Owner | Agro assign | AgroOwnerProps |
| [AgroMetric](components/AgroMetric.md) | domain/Metrics · Metric | Agro metric | AgroMetricProps |
| [AgroValueField](components/AgroValueField.md) | domain/Metrics · ValueField | Agro unit | AgroValueFieldProps |
| [AgroThreshold](components/AgroThreshold.md) | domain/Metrics · Threshold | Agro limit | AgroThresholdProps |
| [AgroRule](components/AgroRule.md) | domain/Metrics · Rule | Agro filter | AgroRuleProps |
| [AgroBatch](components/AgroBatch.md) | domain/BatchActions · Batch | Agro bulk | AgroBatchProps |
| [AgroSelectionTotal](components/AgroSelectionTotal.md) | domain/BatchActions · SelectionTotal | Agro sum | AgroSelectionTotalProps |
| [AgroRank](components/AgroRank.md) | domain/Analysis · Rank | Agro rank | AgroRankProps |
| [AgroShare](components/AgroShare.md) | domain/Analysis · Share | Agro split | AgroShareProps |
| [AgroPair](components/AgroPair.md) | domain/Analysis · Pair | Agro compare | AgroPairProps |
| [AgroRelation](components/AgroRelation.md) | domain/Analysis · Relation | Agro relation | AgroRelationProps |
| [AgroSignal](components/AgroSignal.md) | domain/Metrics · Signal | Agro trend | AgroSignalProps |
| [AgroJournal](components/AgroJournal.md) | domain/Analysis · Journal | Agro log | AgroJournalProps |
| [AgroChanges](components/AgroChanges.md) | domain/Analysis · Changes | Agro audit | AgroChangesProps |
| [AgroProjection](components/AgroProjection.md) | domain/Metrics · Projection | Agro forecast | AgroProjectionProps |
| [AgroReport](components/AgroReport.md) | domain/Analysis · Report | Agro report | AgroReportProps |
| [AgroChecklist](components/AgroChecklist.md) | domain/BatchActions · Checklist | Agro quality | AgroChecklistProps |
| [AgroBooking](components/AgroBooking.md) | domain/Assignments · Booking | Agro plan | AgroBookingProps |
| [AgroStageMap](components/AgroStageMap.md) | domain/Assignments · StageMap | Agro matrix | AgroStageMapProps |
| [AgroTransfer](components/AgroTransfer.md) | domain/Assignments · Transfer | Agro handoff | AgroTransferProps |
| [AgroAnomalyMap](components/AgroAnomalyMap.md) | domain/Monitoring · AnomalyMap | Agro special0 | AgroAnomalyMapProps |
| [AgroThresholds](components/AgroThresholds.md) | domain/Capacity · Limit | Agro special1 | AgroThresholdsProps |
| [AgroLatencyProbe](components/AgroLatencyProbe.md) | domain/Monitoring · LatencyProbe | Agro special2 | AgroLatencyProbeProps |
| [AgroEventRibbon](components/AgroEventRibbon.md) | domain/Scheduling · ResourceTimeline | Agro special3 | AgroEventRibbonProps |
| [AgroToggleGroup](components/AgroToggleGroup.md) | domain/Collaboration · ToggleGroup | Agro special4 | AgroToggleGroupProps |
| [AgroTopology](components/AgroTopology.md) | domain/Monitoring · Topology | Agro special5 | AgroTopologyProps |
| [AgroScene](components/AgroScene.md) | scenes/Workflow · Monitor | Agro | AgroSceneProps |
| [WaterLookup](components/WaterLookup.md) | domain/Records · Lookup | Water finder | WaterLookupProps |
| [WaterIdentity](components/WaterIdentity.md) | domain/Records · Identity | Water identity | WaterIdentityProps |
| [WaterStageFacet](components/WaterStageFacet.md) | domain/Records · StageFacet | Water facet | WaterStageFacetProps |
| [WaterStatusAction](components/WaterStatusAction.md) | domain/Records · StatusAction | Water action | WaterStatusActionProps |
| [WaterOwner](components/WaterOwner.md) | domain/Records · Owner | Water assign | WaterOwnerProps |
| [WaterMetric](components/WaterMetric.md) | domain/Metrics · Metric | Water metric | WaterMetricProps |
| [WaterValueField](components/WaterValueField.md) | domain/Metrics · ValueField | Water unit | WaterValueFieldProps |
| [WaterThreshold](components/WaterThreshold.md) | domain/Metrics · Threshold | Water limit | WaterThresholdProps |
| [WaterRule](components/WaterRule.md) | domain/Metrics · Rule | Water filter | WaterRuleProps |
| [WaterBatch](components/WaterBatch.md) | domain/BatchActions · Batch | Water bulk | WaterBatchProps |
| [WaterSelectionTotal](components/WaterSelectionTotal.md) | domain/BatchActions · SelectionTotal | Water sum | WaterSelectionTotalProps |
| [WaterRank](components/WaterRank.md) | domain/Analysis · Rank | Water rank | WaterRankProps |
| [WaterShare](components/WaterShare.md) | domain/Analysis · Share | Water split | WaterShareProps |
| [WaterPair](components/WaterPair.md) | domain/Analysis · Pair | Water compare | WaterPairProps |
| [WaterRelation](components/WaterRelation.md) | domain/Analysis · Relation | Water relation | WaterRelationProps |
| [WaterSignal](components/WaterSignal.md) | domain/Metrics · Signal | Water trend | WaterSignalProps |
| [WaterJournal](components/WaterJournal.md) | domain/Analysis · Journal | Water log | WaterJournalProps |
| [WaterChanges](components/WaterChanges.md) | domain/Analysis · Changes | Water audit | WaterChangesProps |
| [WaterProjection](components/WaterProjection.md) | domain/Metrics · Projection | Water forecast | WaterProjectionProps |
| [WaterReport](components/WaterReport.md) | domain/Analysis · Report | Water report | WaterReportProps |
| [WaterChecklist](components/WaterChecklist.md) | domain/BatchActions · Checklist | Water quality | WaterChecklistProps |
| [WaterBooking](components/WaterBooking.md) | domain/Assignments · Booking | Water plan | WaterBookingProps |
| [WaterStageMap](components/WaterStageMap.md) | domain/Assignments · StageMap | Water matrix | WaterStageMapProps |
| [WaterTransfer](components/WaterTransfer.md) | domain/Assignments · Transfer | Water handoff | WaterTransferProps |
| [WaterAnomalyMap](components/WaterAnomalyMap.md) | domain/Monitoring · AnomalyMap | Water special0 | WaterAnomalyMapProps |
| [WaterThresholds](components/WaterThresholds.md) | domain/Capacity · Limit | Water special1 | WaterThresholdsProps |
| [WaterLatencyProbe](components/WaterLatencyProbe.md) | domain/Monitoring · LatencyProbe | Water special2 | WaterLatencyProbeProps |
| [WaterEventRibbon](components/WaterEventRibbon.md) | domain/Scheduling · ResourceTimeline | Water special3 | WaterEventRibbonProps |
| [WaterToggleGroup](components/WaterToggleGroup.md) | domain/Collaboration · ToggleGroup | Water special4 | WaterToggleGroupProps |
| [WaterTopology](components/WaterTopology.md) | domain/Monitoring · Topology | Water special5 | WaterTopologyProps |
| [WaterScene](components/WaterScene.md) | scenes/Workflow · Monitor | Water | WaterSceneProps |
| [StreamLookup](components/StreamLookup.md) | domain/Records · Lookup | Stream finder | StreamLookupProps |
| [StreamIdentity](components/StreamIdentity.md) | domain/Records · Identity | Stream identity | StreamIdentityProps |
| [StreamStageFacet](components/StreamStageFacet.md) | domain/Records · StageFacet | Stream facet | StreamStageFacetProps |
| [StreamStatusAction](components/StreamStatusAction.md) | domain/Records · StatusAction | Stream action | StreamStatusActionProps |
| [StreamOwner](components/StreamOwner.md) | domain/Records · Owner | Stream assign | StreamOwnerProps |
| [StreamMetric](components/StreamMetric.md) | domain/Metrics · Metric | Stream metric | StreamMetricProps |
| [StreamValueField](components/StreamValueField.md) | domain/Metrics · ValueField | Stream unit | StreamValueFieldProps |
| [StreamThreshold](components/StreamThreshold.md) | domain/Metrics · Threshold | Stream limit | StreamThresholdProps |
| [StreamRule](components/StreamRule.md) | domain/Metrics · Rule | Stream filter | StreamRuleProps |
| [StreamBatch](components/StreamBatch.md) | domain/BatchActions · Batch | Stream bulk | StreamBatchProps |
| [StreamSelectionTotal](components/StreamSelectionTotal.md) | domain/BatchActions · SelectionTotal | Stream sum | StreamSelectionTotalProps |
| [StreamRank](components/StreamRank.md) | domain/Analysis · Rank | Stream rank | StreamRankProps |
| [StreamShare](components/StreamShare.md) | domain/Analysis · Share | Stream split | StreamShareProps |
| [StreamPair](components/StreamPair.md) | domain/Analysis · Pair | Stream compare | StreamPairProps |
| [StreamRelation](components/StreamRelation.md) | domain/Analysis · Relation | Stream relation | StreamRelationProps |
| [StreamSignal](components/StreamSignal.md) | domain/Metrics · Signal | Stream trend | StreamSignalProps |
| [StreamJournal](components/StreamJournal.md) | domain/Analysis · Journal | Stream log | StreamJournalProps |
| [StreamChanges](components/StreamChanges.md) | domain/Analysis · Changes | Stream audit | StreamChangesProps |
| [StreamProjection](components/StreamProjection.md) | domain/Metrics · Projection | Stream forecast | StreamProjectionProps |
| [StreamReport](components/StreamReport.md) | domain/Analysis · Report | Stream report | StreamReportProps |
| [StreamChecklist](components/StreamChecklist.md) | domain/BatchActions · Checklist | Stream quality | StreamChecklistProps |
| [StreamBooking](components/StreamBooking.md) | domain/Assignments · Booking | Stream plan | StreamBookingProps |
| [StreamStageMap](components/StreamStageMap.md) | domain/Assignments · StageMap | Stream matrix | StreamStageMapProps |
| [StreamTransfer](components/StreamTransfer.md) | domain/Assignments · Transfer | Stream handoff | StreamTransferProps |
| [StreamAnomalyMap](components/StreamAnomalyMap.md) | domain/Monitoring · AnomalyMap | Stream special0 | StreamAnomalyMapProps |
| [StreamThresholds](components/StreamThresholds.md) | domain/Capacity · Limit | Stream special1 | StreamThresholdsProps |
| [StreamLatencyProbe](components/StreamLatencyProbe.md) | domain/Monitoring · LatencyProbe | Stream special2 | StreamLatencyProbeProps |
| [StreamEventRibbon](components/StreamEventRibbon.md) | domain/Scheduling · ResourceTimeline | Stream special3 | StreamEventRibbonProps |
| [StreamToggleGroup](components/StreamToggleGroup.md) | domain/Collaboration · ToggleGroup | Stream special4 | StreamToggleGroupProps |
| [StreamTopology](components/StreamTopology.md) | domain/Monitoring · Topology | Stream special5 | StreamTopologyProps |
| [StreamScene](components/StreamScene.md) | scenes/Workflow · Monitor | Stream | StreamSceneProps |
| [BuildLookup](components/BuildLookup.md) | domain/Records · Lookup | Build finder | BuildLookupProps |
| [BuildIdentity](components/BuildIdentity.md) | domain/Records · Identity | Build identity | BuildIdentityProps |
| [BuildStageFacet](components/BuildStageFacet.md) | domain/Records · StageFacet | Build facet | BuildStageFacetProps |
| [BuildStatusAction](components/BuildStatusAction.md) | domain/Records · StatusAction | Build action | BuildStatusActionProps |
| [BuildOwner](components/BuildOwner.md) | domain/Records · Owner | Build assign | BuildOwnerProps |
| [BuildMetric](components/BuildMetric.md) | domain/Metrics · Metric | Build metric | BuildMetricProps |
| [BuildValueField](components/BuildValueField.md) | domain/Metrics · ValueField | Build unit | BuildValueFieldProps |
| [BuildThreshold](components/BuildThreshold.md) | domain/Metrics · Threshold | Build limit | BuildThresholdProps |
| [BuildRule](components/BuildRule.md) | domain/Metrics · Rule | Build filter | BuildRuleProps |
| [BuildBatch](components/BuildBatch.md) | domain/BatchActions · Batch | Build bulk | BuildBatchProps |
| [BuildSelectionTotal](components/BuildSelectionTotal.md) | domain/BatchActions · SelectionTotal | Build sum | BuildSelectionTotalProps |
| [BuildRank](components/BuildRank.md) | domain/Analysis · Rank | Build rank | BuildRankProps |
| [BuildShare](components/BuildShare.md) | domain/Analysis · Share | Build split | BuildShareProps |
| [BuildPair](components/BuildPair.md) | domain/Analysis · Pair | Build compare | BuildPairProps |
| [BuildRelation](components/BuildRelation.md) | domain/Analysis · Relation | Build relation | BuildRelationProps |
| [BuildSignal](components/BuildSignal.md) | domain/Metrics · Signal | Build trend | BuildSignalProps |
| [BuildJournal](components/BuildJournal.md) | domain/Analysis · Journal | Build log | BuildJournalProps |
| [BuildChanges](components/BuildChanges.md) | domain/Analysis · Changes | Build audit | BuildChangesProps |
| [BuildProjection](components/BuildProjection.md) | domain/Metrics · Projection | Build forecast | BuildProjectionProps |
| [BuildReport](components/BuildReport.md) | domain/Analysis · Report | Build report | BuildReportProps |
| [BuildChecklist](components/BuildChecklist.md) | domain/BatchActions · Checklist | Build quality | BuildChecklistProps |
| [BuildBooking](components/BuildBooking.md) | domain/Assignments · Booking | Build plan | BuildBookingProps |
| [BuildStageMap](components/BuildStageMap.md) | domain/Assignments · StageMap | Build matrix | BuildStageMapProps |
| [BuildTransfer](components/BuildTransfer.md) | domain/Assignments · Transfer | Build handoff | BuildTransferProps |
| [BuildAnomalyMap](components/BuildAnomalyMap.md) | domain/Monitoring · AnomalyMap | Build special0 | BuildAnomalyMapProps |
| [BuildThresholds](components/BuildThresholds.md) | domain/Capacity · Limit | Build special1 | BuildThresholdsProps |
| [BuildLatencyProbe](components/BuildLatencyProbe.md) | domain/Monitoring · LatencyProbe | Build special2 | BuildLatencyProbeProps |
| [BuildEventRibbon](components/BuildEventRibbon.md) | domain/Scheduling · ResourceTimeline | Build special3 | BuildEventRibbonProps |
| [BuildToggleGroup](components/BuildToggleGroup.md) | domain/Collaboration · ToggleGroup | Build special4 | BuildToggleGroupProps |
| [BuildTopology](components/BuildTopology.md) | domain/Monitoring · Topology | Build special5 | BuildTopologyProps |
| [BuildScene](components/BuildScene.md) | scenes/Workflow · Monitor | Build | BuildSceneProps |
| [TowerLookup](components/TowerLookup.md) | domain/Records · Lookup | Tower finder | TowerLookupProps |
| [TowerIdentity](components/TowerIdentity.md) | domain/Records · Identity | Tower identity | TowerIdentityProps |
| [TowerStageFacet](components/TowerStageFacet.md) | domain/Records · StageFacet | Tower facet | TowerStageFacetProps |
| [TowerStatusAction](components/TowerStatusAction.md) | domain/Records · StatusAction | Tower action | TowerStatusActionProps |
| [TowerOwner](components/TowerOwner.md) | domain/Records · Owner | Tower assign | TowerOwnerProps |
| [TowerMetric](components/TowerMetric.md) | domain/Metrics · Metric | Tower metric | TowerMetricProps |
| [TowerValueField](components/TowerValueField.md) | domain/Metrics · ValueField | Tower unit | TowerValueFieldProps |
| [TowerThreshold](components/TowerThreshold.md) | domain/Metrics · Threshold | Tower limit | TowerThresholdProps |
| [TowerRule](components/TowerRule.md) | domain/Metrics · Rule | Tower filter | TowerRuleProps |
| [TowerBatch](components/TowerBatch.md) | domain/BatchActions · Batch | Tower bulk | TowerBatchProps |
| [TowerSelectionTotal](components/TowerSelectionTotal.md) | domain/BatchActions · SelectionTotal | Tower sum | TowerSelectionTotalProps |
| [TowerRank](components/TowerRank.md) | domain/Analysis · Rank | Tower rank | TowerRankProps |
| [TowerShare](components/TowerShare.md) | domain/Analysis · Share | Tower split | TowerShareProps |
| [TowerPair](components/TowerPair.md) | domain/Analysis · Pair | Tower compare | TowerPairProps |
| [TowerRelation](components/TowerRelation.md) | domain/Analysis · Relation | Tower relation | TowerRelationProps |
| [TowerSignal](components/TowerSignal.md) | domain/Metrics · Signal | Tower trend | TowerSignalProps |
| [TowerJournal](components/TowerJournal.md) | domain/Analysis · Journal | Tower log | TowerJournalProps |
| [TowerChanges](components/TowerChanges.md) | domain/Analysis · Changes | Tower audit | TowerChangesProps |
| [TowerProjection](components/TowerProjection.md) | domain/Metrics · Projection | Tower forecast | TowerProjectionProps |
| [TowerReport](components/TowerReport.md) | domain/Analysis · Report | Tower report | TowerReportProps |
| [TowerChecklist](components/TowerChecklist.md) | domain/BatchActions · Checklist | Tower quality | TowerChecklistProps |
| [TowerBooking](components/TowerBooking.md) | domain/Assignments · Booking | Tower plan | TowerBookingProps |
| [TowerStageMap](components/TowerStageMap.md) | domain/Assignments · StageMap | Tower matrix | TowerStageMapProps |
| [TowerTransfer](components/TowerTransfer.md) | domain/Assignments · Transfer | Tower handoff | TowerTransferProps |
| [TowerAnomalyMap](components/TowerAnomalyMap.md) | domain/Monitoring · AnomalyMap | Tower special0 | TowerAnomalyMapProps |
| [TowerThresholds](components/TowerThresholds.md) | domain/Capacity · Limit | Tower special1 | TowerThresholdsProps |
| [TowerLatencyProbe](components/TowerLatencyProbe.md) | domain/Monitoring · LatencyProbe | Tower special2 | TowerLatencyProbeProps |
| [TowerEventRibbon](components/TowerEventRibbon.md) | domain/Scheduling · ResourceTimeline | Tower special3 | TowerEventRibbonProps |
| [TowerToggleGroup](components/TowerToggleGroup.md) | domain/Collaboration · ToggleGroup | Tower special4 | TowerToggleGroupProps |
| [TowerTopology](components/TowerTopology.md) | domain/Monitoring · Topology | Tower special5 | TowerTopologyProps |
| [TowerScene](components/TowerScene.md) | scenes/Workflow · Monitor | Tower | TowerSceneProps |
| [ParkingLookup](components/ParkingLookup.md) | domain/Records · Lookup | Parking finder | ParkingLookupProps |
| [ParkingIdentity](components/ParkingIdentity.md) | domain/Records · Identity | Parking identity | ParkingIdentityProps |
| [ParkingStageFacet](components/ParkingStageFacet.md) | domain/Records · StageFacet | Parking facet | ParkingStageFacetProps |
| [ParkingStatusAction](components/ParkingStatusAction.md) | domain/Records · StatusAction | Parking action | ParkingStatusActionProps |
| [ParkingOwner](components/ParkingOwner.md) | domain/Records · Owner | Parking assign | ParkingOwnerProps |
| [ParkingMetric](components/ParkingMetric.md) | domain/Metrics · Metric | Parking metric | ParkingMetricProps |
| [ParkingValueField](components/ParkingValueField.md) | domain/Metrics · ValueField | Parking unit | ParkingValueFieldProps |
| [ParkingThreshold](components/ParkingThreshold.md) | domain/Metrics · Threshold | Parking limit | ParkingThresholdProps |
| [ParkingRule](components/ParkingRule.md) | domain/Metrics · Rule | Parking filter | ParkingRuleProps |
| [ParkingBatch](components/ParkingBatch.md) | domain/BatchActions · Batch | Parking bulk | ParkingBatchProps |
| [ParkingSelectionTotal](components/ParkingSelectionTotal.md) | domain/BatchActions · SelectionTotal | Parking sum | ParkingSelectionTotalProps |
| [ParkingRank](components/ParkingRank.md) | domain/Analysis · Rank | Parking rank | ParkingRankProps |
| [ParkingShare](components/ParkingShare.md) | domain/Analysis · Share | Parking split | ParkingShareProps |
| [ParkingPair](components/ParkingPair.md) | domain/Analysis · Pair | Parking compare | ParkingPairProps |
| [ParkingRelation](components/ParkingRelation.md) | domain/Analysis · Relation | Parking relation | ParkingRelationProps |
| [ParkingSignal](components/ParkingSignal.md) | domain/Metrics · Signal | Parking trend | ParkingSignalProps |
| [ParkingJournal](components/ParkingJournal.md) | domain/Analysis · Journal | Parking log | ParkingJournalProps |
| [ParkingChanges](components/ParkingChanges.md) | domain/Analysis · Changes | Parking audit | ParkingChangesProps |
| [ParkingProjection](components/ParkingProjection.md) | domain/Metrics · Projection | Parking forecast | ParkingProjectionProps |
| [ParkingReport](components/ParkingReport.md) | domain/Analysis · Report | Parking report | ParkingReportProps |
| [ParkingChecklist](components/ParkingChecklist.md) | domain/BatchActions · Checklist | Parking quality | ParkingChecklistProps |
| [ParkingBooking](components/ParkingBooking.md) | domain/Assignments · Booking | Parking plan | ParkingBookingProps |
| [ParkingStageMap](components/ParkingStageMap.md) | domain/Assignments · StageMap | Parking matrix | ParkingStageMapProps |
| [ParkingTransfer](components/ParkingTransfer.md) | domain/Assignments · Transfer | Parking handoff | ParkingTransferProps |
| [ParkingAnomalyMap](components/ParkingAnomalyMap.md) | domain/Monitoring · AnomalyMap | Parking special0 | ParkingAnomalyMapProps |
| [ParkingThresholds](components/ParkingThresholds.md) | domain/Capacity · Limit | Parking special1 | ParkingThresholdsProps |
| [ParkingLatencyProbe](components/ParkingLatencyProbe.md) | domain/Monitoring · LatencyProbe | Parking special2 | ParkingLatencyProbeProps |
| [ParkingEventRibbon](components/ParkingEventRibbon.md) | domain/Scheduling · ResourceTimeline | Parking special3 | ParkingEventRibbonProps |
| [ParkingToggleGroup](components/ParkingToggleGroup.md) | domain/Collaboration · ToggleGroup | Parking special4 | ParkingToggleGroupProps |
| [ParkingTopology](components/ParkingTopology.md) | domain/Monitoring · Topology | Parking special5 | ParkingTopologyProps |
| [ParkingScene](components/ParkingScene.md) | scenes/Workflow · Monitor | Parking | ParkingSceneProps |
| [SolarLookup](components/SolarLookup.md) | domain/Records · Lookup | Solar finder | SolarLookupProps |
| [SolarIdentity](components/SolarIdentity.md) | domain/Records · Identity | Solar identity | SolarIdentityProps |
| [SolarStageFacet](components/SolarStageFacet.md) | domain/Records · StageFacet | Solar facet | SolarStageFacetProps |
| [SolarStatusAction](components/SolarStatusAction.md) | domain/Records · StatusAction | Solar action | SolarStatusActionProps |
| [SolarOwner](components/SolarOwner.md) | domain/Records · Owner | Solar assign | SolarOwnerProps |
| [SolarMetric](components/SolarMetric.md) | domain/Metrics · Metric | Solar metric | SolarMetricProps |
| [SolarValueField](components/SolarValueField.md) | domain/Metrics · ValueField | Solar unit | SolarValueFieldProps |
| [SolarThreshold](components/SolarThreshold.md) | domain/Metrics · Threshold | Solar limit | SolarThresholdProps |
| [SolarRule](components/SolarRule.md) | domain/Metrics · Rule | Solar filter | SolarRuleProps |
| [SolarBatch](components/SolarBatch.md) | domain/BatchActions · Batch | Solar bulk | SolarBatchProps |
| [SolarSelectionTotal](components/SolarSelectionTotal.md) | domain/BatchActions · SelectionTotal | Solar sum | SolarSelectionTotalProps |
| [SolarRank](components/SolarRank.md) | domain/Analysis · Rank | Solar rank | SolarRankProps |
| [SolarShare](components/SolarShare.md) | domain/Analysis · Share | Solar split | SolarShareProps |
| [SolarPair](components/SolarPair.md) | domain/Analysis · Pair | Solar compare | SolarPairProps |
| [SolarRelation](components/SolarRelation.md) | domain/Analysis · Relation | Solar relation | SolarRelationProps |
| [SolarSignal](components/SolarSignal.md) | domain/Metrics · Signal | Solar trend | SolarSignalProps |
| [SolarJournal](components/SolarJournal.md) | domain/Analysis · Journal | Solar log | SolarJournalProps |
| [SolarChanges](components/SolarChanges.md) | domain/Analysis · Changes | Solar audit | SolarChangesProps |
| [SolarProjection](components/SolarProjection.md) | domain/Metrics · Projection | Solar forecast | SolarProjectionProps |
| [SolarReport](components/SolarReport.md) | domain/Analysis · Report | Solar report | SolarReportProps |
| [SolarChecklist](components/SolarChecklist.md) | domain/BatchActions · Checklist | Solar quality | SolarChecklistProps |
| [SolarBooking](components/SolarBooking.md) | domain/Assignments · Booking | Solar plan | SolarBookingProps |
| [SolarStageMap](components/SolarStageMap.md) | domain/Assignments · StageMap | Solar matrix | SolarStageMapProps |
| [SolarTransfer](components/SolarTransfer.md) | domain/Assignments · Transfer | Solar handoff | SolarTransferProps |
| [SolarAnomalyMap](components/SolarAnomalyMap.md) | domain/Monitoring · AnomalyMap | Solar special0 | SolarAnomalyMapProps |
| [SolarThresholds](components/SolarThresholds.md) | domain/Capacity · Limit | Solar special1 | SolarThresholdsProps |
| [SolarLatencyProbe](components/SolarLatencyProbe.md) | domain/Monitoring · LatencyProbe | Solar special2 | SolarLatencyProbeProps |
| [SolarEventRibbon](components/SolarEventRibbon.md) | domain/Scheduling · ResourceTimeline | Solar special3 | SolarEventRibbonProps |
| [SolarToggleGroup](components/SolarToggleGroup.md) | domain/Collaboration · ToggleGroup | Solar special4 | SolarToggleGroupProps |
| [SolarTopology](components/SolarTopology.md) | domain/Monitoring · Topology | Solar special5 | SolarTopologyProps |
| [SolarScene](components/SolarScene.md) | scenes/Workflow · Monitor | Solar | SolarSceneProps |
| [RobotLookup](components/RobotLookup.md) | domain/Records · Lookup | Robot finder | RobotLookupProps |
| [RobotIdentity](components/RobotIdentity.md) | domain/Records · Identity | Robot identity | RobotIdentityProps |
| [RobotStageFacet](components/RobotStageFacet.md) | domain/Records · StageFacet | Robot facet | RobotStageFacetProps |
| [RobotStatusAction](components/RobotStatusAction.md) | domain/Records · StatusAction | Robot action | RobotStatusActionProps |
| [RobotOwner](components/RobotOwner.md) | domain/Records · Owner | Robot assign | RobotOwnerProps |
| [RobotMetric](components/RobotMetric.md) | domain/Metrics · Metric | Robot metric | RobotMetricProps |
| [RobotValueField](components/RobotValueField.md) | domain/Metrics · ValueField | Robot unit | RobotValueFieldProps |
| [RobotThreshold](components/RobotThreshold.md) | domain/Metrics · Threshold | Robot limit | RobotThresholdProps |
| [RobotRule](components/RobotRule.md) | domain/Metrics · Rule | Robot filter | RobotRuleProps |
| [RobotBatch](components/RobotBatch.md) | domain/BatchActions · Batch | Robot bulk | RobotBatchProps |
| [RobotSelectionTotal](components/RobotSelectionTotal.md) | domain/BatchActions · SelectionTotal | Robot sum | RobotSelectionTotalProps |
| [RobotRank](components/RobotRank.md) | domain/Analysis · Rank | Robot rank | RobotRankProps |
| [RobotShare](components/RobotShare.md) | domain/Analysis · Share | Robot split | RobotShareProps |
| [RobotPair](components/RobotPair.md) | domain/Analysis · Pair | Robot compare | RobotPairProps |
| [RobotRelation](components/RobotRelation.md) | domain/Analysis · Relation | Robot relation | RobotRelationProps |
| [RobotSignal](components/RobotSignal.md) | domain/Metrics · Signal | Robot trend | RobotSignalProps |
| [RobotJournal](components/RobotJournal.md) | domain/Analysis · Journal | Robot log | RobotJournalProps |
| [RobotChanges](components/RobotChanges.md) | domain/Analysis · Changes | Robot audit | RobotChangesProps |
| [RobotProjection](components/RobotProjection.md) | domain/Metrics · Projection | Robot forecast | RobotProjectionProps |
| [RobotReport](components/RobotReport.md) | domain/Analysis · Report | Robot report | RobotReportProps |
| [RobotChecklist](components/RobotChecklist.md) | domain/BatchActions · Checklist | Robot quality | RobotChecklistProps |
| [RobotBooking](components/RobotBooking.md) | domain/Assignments · Booking | Robot plan | RobotBookingProps |
| [RobotStageMap](components/RobotStageMap.md) | domain/Assignments · StageMap | Robot matrix | RobotStageMapProps |
| [RobotTransfer](components/RobotTransfer.md) | domain/Assignments · Transfer | Robot handoff | RobotTransferProps |
| [RobotAnomalyMap](components/RobotAnomalyMap.md) | domain/Monitoring · AnomalyMap | Robot special0 | RobotAnomalyMapProps |
| [RobotThresholds](components/RobotThresholds.md) | domain/Capacity · Limit | Robot special1 | RobotThresholdsProps |
| [RobotLatencyProbe](components/RobotLatencyProbe.md) | domain/Monitoring · LatencyProbe | Robot special2 | RobotLatencyProbeProps |
| [RobotEventRibbon](components/RobotEventRibbon.md) | domain/Scheduling · ResourceTimeline | Robot special3 | RobotEventRibbonProps |
| [RobotToggleGroup](components/RobotToggleGroup.md) | domain/Collaboration · ToggleGroup | Robot special4 | RobotToggleGroupProps |
| [RobotTopology](components/RobotTopology.md) | domain/Monitoring · Topology | Robot special5 | RobotTopologyProps |
| [RobotScene](components/RobotScene.md) | scenes/Workflow · Monitor | Robot | RobotSceneProps |
