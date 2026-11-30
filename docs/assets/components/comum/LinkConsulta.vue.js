import { toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, createVNode as _createVNode, normalizeClass as _normalizeClass } from "../../vendor/vue.js"

const _hoisted_1 = ["aria-label"]

import IconeConsulta from './IconeConsulta.vue.js'


const componente = {
  __name: 'LinkConsulta',
  props: { rotulo: { type: String, required: true }, compacto: Boolean },
  setup(__props) {



return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("a", {
    class: _normalizeClass(["app-button", __props.compacto ? 'botao-seta app-button--icone' : 'botao']),
    "aria-label": __props.compacto ? __props.rotulo : undefined
  }, [
    (!__props.compacto)
      ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
          _createTextVNode(_toDisplayString(__props.rotulo), 1 /* TEXT */)
        ], 64 /* STABLE_FRAGMENT */))
      : _createCommentVNode("v-if", true),
    _createVNode(IconeConsulta, { nome: "seta" })
  ], 10 /* CLASS, PROPS */, _hoisted_1))
}
}

}
export default componente
