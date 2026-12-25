import { createComponent, type ParentComponent } from 'solid-js'

import { createMarkViewContext } from './markView'
import { useSolidMarkViewCreator } from './markView/useSolidMarkViewCreator'
import { createNodeViewContext } from './nodeView'
import { useSolidNodeViewCreator } from './nodeView/useSolidNodeViewCreator'
import { createPluginViewContext } from './pluginView'
import { useSolidPluginViewCreator } from './pluginView/useSolidPluginViewCreator'
import { useSolidRenderer } from './SolidRenderer'
import { createWidgetViewContext } from './widgetView'
import { useSolidWidgetViewCreator } from './widgetView/useSolidWidgetViewCreator'

export const ProsemirrorAdapterProvider: ParentComponent = (props) => {
  const { renderSolidRenderer, removeSolidRenderer, render } = useSolidRenderer()

  const createSolidNodeView = useSolidNodeViewCreator(renderSolidRenderer, removeSolidRenderer)

  const createSolidMarkView = useSolidMarkViewCreator(renderSolidRenderer, removeSolidRenderer)

  const createSolidWidgetView = useSolidWidgetViewCreator(renderSolidRenderer, removeSolidRenderer)

  const createSolidPluginView = useSolidPluginViewCreator(renderSolidRenderer, removeSolidRenderer)

  return createComponent(createNodeViewContext, {
    value: createSolidNodeView,
    get children() {
      return createComponent(createMarkViewContext, {
        value: createSolidMarkView,
        get children() {
          return createComponent(createWidgetViewContext, {
            value: createSolidWidgetView,
            get children() {
              return createComponent(createPluginViewContext, {
                value: createSolidPluginView,
                get children() {
                  return [props.children, render()]
                },
              })
            },
          })
        },
      })
    },
  })
}
