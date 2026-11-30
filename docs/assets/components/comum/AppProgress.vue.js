import { normalizeStyle as _normalizeStyle, createElementVNode as _createElementVNode, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = ["aria-valuenow"]

import { computed } from '../../vendor/vue.js'


const componente = {
  __name: 'AppProgress',
  props: {
  valor: { type: Number, required: true }
},
  setup(__props) {

const props = __props

const percentual = computed(() => Math.min(100, Math.max(0, props.valor || 0)))

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("div", {
    class: "app-progress",
    role: "progressbar",
    "aria-valuenow": percentual.value,
    "aria-valuemin": "0",
    "aria-valuemax": "100"
  }, [
    _createElementVNode("span", {
      style: _normalizeStyle({ width: percentual.value + '%' })
    }, null, 4 /* STYLE */)
  ], 8 /* PROPS */, _hoisted_1))
}
}

}
export default componente
