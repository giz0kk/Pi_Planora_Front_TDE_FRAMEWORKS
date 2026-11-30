import { useModel as _useModel, mergeModels as _mergeModels } from '../../vendor/vue.js'
import { vModelDynamic as _vModelDynamic, withDirectives as _withDirectives, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = ["type"]


const componente = {
  __name: 'SearchInput',
  props: /*@__PURE__*/_mergeModels({ type: { type: String, default: 'search' } }, {
    "modelValue": { type: String, default: '' },
    "modelModifiers": {},
  }),
  emits: ["update:modelValue"],
  setup(__props) {



const busca = _useModel(__props, "modelValue")

return (_ctx, _cache) => {
  return _withDirectives((_openBlock(), _createElementBlock("input", {
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((busca).value = $event)),
    type: __props.type,
    class: "search-input"
  }, null, 8 /* PROPS */, _hoisted_1)), [
    [_vModelDynamic, busca.value]
  ])
}
}

}
componente.__scopeId="data-v-349964ef"
export default componente
