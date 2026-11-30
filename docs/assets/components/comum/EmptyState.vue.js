import { toDisplayString as _toDisplayString, createElementVNode as _createElementVNode, renderSlot as _renderSlot, withCtx as _withCtx, openBlock as _openBlock, createBlock as _createBlock } from "../../vendor/vue.js"

import FeedbackState from './FeedbackState.vue.js'


const componente = {
  __name: 'EmptyState',
  props: { mensagem: { type: String, required: true } },
  setup(__props) {



return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(FeedbackState, { class: "estado-vazio" }, {
    default: _withCtx(() => [
      _createElementVNode("p", null, _toDisplayString(__props.mensagem), 1 /* TEXT */),
      _renderSlot(_ctx.$slots, "default")
    ]),
    _: 3 /* FORWARDED */
  }))
}
}

}
componente.__scopeId="data-v-ce9869ff"
export default componente
