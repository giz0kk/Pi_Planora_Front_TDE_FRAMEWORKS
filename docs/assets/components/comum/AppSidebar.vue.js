import { unref as _unref, toDisplayString as _toDisplayString, createElementVNode as _createElementVNode, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createVNode as _createVNode, resolveDynamicComponent as _resolveDynamicComponent, withModifiers as _withModifiers, withKeys as _withKeys, normalizeClass as _normalizeClass, withCtx as _withCtx, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  id: "titulo-menu-lateral",
  class: "app-sidebar__legenda"
}
const _hoisted_2 = ["aria-label"]
const _hoisted_3 = ["href", "aria-current"]
const _hoisted_4 = ["disabled"]
const _hoisted_5 = { class: "app-sidebar__rodape" }

import { inject, nextTick, ref, watchEffect } from '../../vendor/vue.js'
import { chaveRotaAtual } from '../../router/index.js'
import IconeConsulta from './IconeConsulta.vue.js'
import { chaveMenuResponsivo, idBotaoMenu, idMenuLateral } from './useMenuResponsivo.js'


const componente = {
  __name: 'AppSidebar',
  props: {
  itens: { type: Array, required: true },
  usuario: Boolean,
  sairDesabilitado: Boolean
},
  emits: ['sair'],
  setup(__props) {




const rotaAtual = inject(chaveRotaAtual)
const { computador, aberto, fechar } = inject(chaveMenuResponsivo)
const gaveta = ref(null)

watchEffect(() => {
  const painel = gaveta.value
  if (computador.value || !(painel instanceof HTMLDialogElement)) return
  if (aberto.value && !painel.open) {
    painel.showModal()
    nextTick(() => {
      if (painel.open) document.getElementById(idBotaoMenu)?.focus()
    })
  } else if (!aberto.value && painel.open) painel.close()
}, { flush: 'post' })

function fecharNoFundo(evento) {
  if (computador.value || evento.target !== evento.currentTarget) return
  const { left, right, top, bottom } = evento.currentTarget.getBoundingClientRect()
  if (evento.clientX < left || evento.clientX >= right || evento.clientY < top || evento.clientY >= bottom) fechar()
}

function fecharNaRotaAtual(evento) {
  if (evento.currentTarget.hash === window.location.hash) fechar()
}

function manterFoco(evento) {
  if (computador.value || !aberto.value) return
  const focaveis = evento.currentTarget.querySelectorAll('a[href], button:not(:disabled)')
  const primeiro = focaveis[0]
  const ultimo = focaveis[focaveis.length - 1]
  if (evento.shiftKey && document.activeElement === primeiro) {
    evento.preventDefault()
    ultimo?.focus()
  } else if (!evento.shiftKey && document.activeElement === ultimo) {
    evento.preventDefault()
    primeiro?.focus()
  }
}

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(_resolveDynamicComponent(_unref(computador) ? 'aside' : 'dialog'), {
    id: _unref(idMenuLateral),
    ref_key: "gaveta",
    ref: gaveta,
    class: _normalizeClass(["app-sidebar", { 'app-sidebar--usuario': __props.usuario, 'app-sidebar--gaveta': !_unref(computador) }]),
    "aria-labelledby": _unref(computador) ? undefined : 'titulo-menu-lateral',
    onCancel: _withModifiers(_unref(fechar), ["prevent"]),
    onClick: fecharNoFundo,
    onKeydown: _withKeys(manterFoco, ["tab"])
  }, {
    default: _withCtx(() => [
      _createElementVNode("small", _hoisted_1, _toDisplayString(__props.usuario ? 'EXPLORAR' : 'ADMINISTRAÇÃO'), 1 /* TEXT */),
      _createElementVNode("nav", {
        "aria-label": __props.usuario ? 'Navegação do usuário' : 'Navegação administrativa'
      }, [
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(__props.itens, (item) => {
          return (_openBlock(), _createElementBlock("a", {
            key: item.rota,
            href: '#' + item.rota,
            "aria-current": item.rota === _unref(rotaAtual) || item.subrotas?.includes(_unref(rotaAtual)) ? 'page' : undefined,
            onClick: fecharNaRotaAtual
          }, [
            _createVNode(IconeConsulta, {
              nome: item.iconesPorRota?.[_unref(rotaAtual)] ?? item.icone ?? item.rota
            }, null, 8 /* PROPS */, ["nome"]),
            _createElementVNode("span", null, _toDisplayString(item.texto), 1 /* TEXT */)
          ], 8 /* PROPS */, _hoisted_3))
        }), 128 /* KEYED_FRAGMENT */))
      ], 8 /* PROPS */, _hoisted_2),
      _createElementVNode("button", {
        class: "app-sidebar__sair",
        type: "button",
        disabled: __props.sairDesabilitado,
        onClick: _cache[0] || (_cache[0] = $event => (_ctx.$emit('sair')))
      }, _toDisplayString(__props.usuario ? 'Sair' : 'Sair da conta'), 9 /* TEXT, PROPS */, _hoisted_4),
      _createElementVNode("small", _hoisted_5, _toDisplayString(__props.usuario ? 'Planora · Portal de iniciativas' : 'Planora · SESFA'), 1 /* TEXT */)
    ]),
    _: 1 /* STABLE */
  }, 40 /* PROPS, NEED_HYDRATION */, ["id", "class", "aria-labelledby", "onCancel"]))
}
}

}
componente.__scopeId="data-v-e1d277c3"
export default componente
