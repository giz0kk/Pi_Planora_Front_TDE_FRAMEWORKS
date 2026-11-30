import { renderSlot as _renderSlot, resolveDynamicComponent as _resolveDynamicComponent, normalizeClass as _normalizeClass, withCtx as _withCtx, openBlock as _openBlock, createBlock as _createBlock } from "../../vendor/vue.js"


const componente = {
  __name: 'FeedbackState',
  props: {
  tipo: { type: String, default: 'vazio' },
  tag: { type: String, default: 'div' }
},
  setup(__props) {



return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(_resolveDynamicComponent(__props.tag), {
    class: _normalizeClass(["app-feedback", 'app-feedback--' + __props.tipo]),
    role: __props.tipo === 'erro' ? 'alert' : 'status'
  }, {
    default: _withCtx(() => [
      _renderSlot(_ctx.$slots, "default")
    ]),
    _: 3 /* FORWARDED */
  }, 8 /* PROPS */, ["class", "role"]))
}
}

}
export default componente
