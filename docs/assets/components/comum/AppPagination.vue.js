import { renderSlot as _renderSlot, resolveDynamicComponent as _resolveDynamicComponent, withCtx as _withCtx, openBlock as _openBlock, createBlock as _createBlock } from "../../vendor/vue.js"


const componente = {
  __name: 'AppPagination',
  props: { tag: { type: String, default: 'nav' } },
  setup(__props) {



return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(_resolveDynamicComponent(__props.tag), { class: "app-pagination" }, {
    default: _withCtx(() => [
      _renderSlot(_ctx.$slots, "default")
    ]),
    _: 3 /* FORWARDED */
  }))
}
}

}
export default componente
