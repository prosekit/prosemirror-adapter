import type { CoreWidgetViewSpec, CoreWidgetViewUserOptions } from '@prosemirror-adapter/core'
import type { ValidComponent } from '@solidjs/web'

export type SolidWidgetViewComponent = ValidComponent

export type SolidWidgetViewSpec = CoreWidgetViewSpec<SolidWidgetViewComponent>

export type SolidWidgetViewUserOptions = CoreWidgetViewUserOptions<SolidWidgetViewComponent>
