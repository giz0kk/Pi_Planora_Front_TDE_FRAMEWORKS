import { renderSlot as _renderSlot, createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = ["aria-label"]
const _hoisted_2 = { class: "admin-account-dropdown" }
const _hoisted_3 = ["href"]
const _hoisted_4 = ["disabled"]

import { onMounted, onUnmounted, ref } from '../../vendor/vue.js'


const componente = {
  __name: 'MenuContaAdmin',
  props: {
  administrativo: { type: Boolean, default: true },
  sairDesabilitado: Boolean,
  saindo: Boolean
},
  emits: ['sair'],
  setup(__props) {




const menu = ref(null)
const gatilho = ref(null)

function aoClicarFora(evento) {
  if (menu.value?.open && !menu.value.contains(evento.target)) menu.value.open = false
}

function aoPressionarTecla(evento) {
  if (evento.key !== 'Escape' || !menu.value?.open) return
  menu.value.open = false
  gatilho.value?.focus()
}

onMounted(() => {
  document.addEventListener('click', aoClicarFora)
  document.addEventListener('keydown', aoPressionarTecla)
})
onUnmounted(() => {
  document.removeEventListener('click', aoClicarFora)
  document.removeEventListener('keydown', aoPressionarTecla)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("details", {
    ref_key: "menu",
    ref: menu,
    class: "admin-account-menu"
  }, [
    _createElementVNode("summary", {
      ref_key: "gatilho",
      ref: gatilho,
      "aria-label": __props.administrativo ? 'Abrir opções da conta de administrador' : 'Abrir opções da conta de usuário'
    }, [
      _renderSlot(_ctx.$slots, "default"),
      _cache[1] || (_cache[1] = _createElementVNode("svg", {
        class: "admin-account-chevron",
        viewBox: "0 0 16 16",
        "aria-hidden": "true"
      }, [
        _createElementVNode("path", { d: "m4 6 4 4 4-4" })
      ], -1 /* CACHED */))
    ], 8 /* PROPS */, _hoisted_1),
    _createElementVNode("div", _hoisted_2, [
      _createElementVNode("a", {
        href: __props.administrativo ? '#login-user' : '#login'
      }, _toDisplayString(__props.administrativo ? 'Entrar como usuário' : 'Entrar como administrador'), 9 /* TEXT, PROPS */, _hoisted_3),
      _createElementVNode("button", {
        type: "button",
        disabled: __props.sairDesabilitado || __props.saindo,
        onClick: _cache[0] || (_cache[0] = $event => (_ctx.$emit('sair')))
      }, _toDisplayString(__props.saindo ? 'Saindo…' : 'Sair'), 9 /* TEXT, PROPS */, _hoisted_4)
    ])
  ], 512 /* NEED_PATCH */))
}
}

}
componente.__scopeId="data-v-943c78f2"
export default componente
