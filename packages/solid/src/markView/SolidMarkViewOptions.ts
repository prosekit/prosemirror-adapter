import type { CoreMarkViewSpec, CoreMarkViewUserOptions } from '@prosemirror-adapter/core'
import type { ValidComponent } from '@solidjs/web'

export type SolidMarkViewComponent = ValidComponent

export type SolidMarkViewSpec = CoreMarkViewSpec<SolidMarkViewComponent>

export type SolidMarkViewUserOptions = CoreMarkViewUserOptions<SolidMarkViewComponent>
