import type { CoreWidgetViewSpec } from '@prosemirror-adapter/core'
import { CoreWidgetView } from '@prosemirror-adapter/core'
import { createSignal, type Setter } from 'solid-js'

import type { SolidRenderer } from '../SolidRenderer'
import { renderPortal } from '../utils/renderPortal'

import type { SolidWidgetViewComponent } from './SolidWidgetViewOptions'
import type { WidgetViewContext, WidgetViewContextProps } from './widgetViewContext'
import { widgetViewContext } from './widgetViewContext'

export class SolidWidgetView
  extends CoreWidgetView<SolidWidgetViewComponent>
  implements SolidRenderer<WidgetViewContext>
{
  context: WidgetViewContext

  private setContext: Setter<WidgetViewContextProps>

  constructor(spec: CoreWidgetViewSpec<SolidWidgetViewComponent>) {
    super(spec)
    const [context, setContext] = createSignal<WidgetViewContextProps>(
      {
        view: this.view!,
        getPos: this.getPos!,
        spec: this.spec,
      },
      { ownedWrite: true },
    )
    this.context = context
    this.setContext = setContext
  }

  updateContext = () => {
    this.setContext(() => ({
      view: this.view!,
      getPos: this.getPos!,
      spec: this.spec,
    }))
  }

  render = () => {
    return renderPortal(this.dom, widgetViewContext, this.context, this.component)
  }
}
