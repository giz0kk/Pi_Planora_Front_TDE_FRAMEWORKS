import { renderSlot as _renderSlot, normalizeClass as _normalizeClass, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = ["data-situacao"]


const componente = {
  __name: 'StatusChip',
  props: { situacao: String, indicador: Boolean },
  setup(__props) {



return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("span", {
    class: _normalizeClass(["app-status", { 'app-status--indicador': __props.indicador }]),
    "data-situacao": __props.situacao
  }, [
    _renderSlot(_ctx.$slots, "default")
  ], 10 /* CLASS, PROPS */, _hoisted_1))
}
}

}
export default componente
