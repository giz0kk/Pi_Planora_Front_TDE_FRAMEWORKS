import { unref as _unref, createVNode as _createVNode, normalizeClass as _normalizeClass, createElementVNode as _createElementVNode, Teleport as _Teleport, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, toDisplayString as _toDisplayString, withCtx as _withCtx, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = { class: "app-header__inicio" }
const _hoisted_2 = ["id", "aria-label", "aria-expanded", "aria-controls"]
const _hoisted_3 = ["href"]
const _hoisted_4 = ["src"]
const _hoisted_5 = { class: "app-header__acoes" }
const _hoisted_6 = { class: "app-header__conta" }
const _hoisted_7 = {
  class: "app-header__avatar",
  "aria-hidden": "true"
}
const _hoisted_8 = { class: "app-header__identidade" }

import { computed, inject } from '../../vendor/vue.js'
const logo = new URL("../../assets/icons/logo.svg",import.meta.url).href
import IconeConsulta from './IconeConsulta.vue.js'
import MenuContaAdmin from './MenuContaAdmin.vue.js'
import NotificationBell from './NotificationBell.vue.js'
import { chaveMenuResponsivo, idBotaoMenu, idMenuLateral } from './useMenuResponsivo.js'


const componente = {
  __name: 'AppHeader',
  props: {
  usuario: Object,
  administrativo: Boolean,
  sairDesabilitado: Boolean,
  saindo: Boolean
},
  emits: ['sair'],
  setup(__props) {

const props = __props

const { computador, aberto, alternar } = inject(chaveMenuResponsivo)

const nome = computed(() => {
  if (props.administrativo) return props.usuario?.nome || 'Administrador'
  return [props.usuario?.nome, props.usuario?.sobrenome].filter(Boolean).join(' ') || 'Usuário'
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("header", {
    class: _normalizeClass(["app-header", { 'app-header--usuario': !__props.administrativo }])
  }, [
    _createElementVNode("div", _hoisted_1, [
      (!_unref(computador))
        ? (_openBlock(), _createBlock(_Teleport, {
            key: 0,
            defer: "",
            to: '#' + _unref(idMenuLateral),
            disabled: !_unref(aberto)
          }, [
            _createElementVNode("button", {
              id: _unref(idBotaoMenu),
              class: _normalizeClass(["app-header__menu", { 'app-header__menu--gaveta': _unref(aberto) }]),
              type: "button",
              "aria-label": _unref(aberto) ? 'Fechar menu' : 'Abrir menu',
              "aria-expanded": _unref(aberto),
              "aria-controls": _unref(idMenuLateral),
              onClick: _cache[0] || (_cache[0] = (...args) => (_unref(alternar) && _unref(alternar)(...args)))
            }, [
              _createVNode(IconeConsulta, { nome: "historico" })
            ], 10 /* CLASS, PROPS */, _hoisted_2)
          ], 8 /* PROPS */, ["to", "disabled"]))
        : _createCommentVNode("v-if", true),
      _createElementVNode("a", {
        href: __props.administrativo ? '#painel' : '#inicio-user',
        class: "app-header__marca",
        "aria-label": "Planora, início"
      }, [
        _createElementVNode("img", {
          src: _unref(logo),
          alt: ""
        }, null, 8 /* PROPS */, _hoisted_4),
        _cache[2] || (_cache[2] = _createElementVNode("span", null, "Planora", -1 /* CACHED */))
      ], 8 /* PROPS */, _hoisted_3)
    ]),
    _createElementVNode("div", _hoisted_5, [
      _createVNode(NotificationBell, {
        "id-usuario": __props.usuario?.idUsuario,
        perfil: __props.administrativo ? 'administrador' : 'usuario'
      }, null, 8 /* PROPS */, ["id-usuario", "perfil"]),
      _createVNode(MenuContaAdmin, {
        administrativo: __props.administrativo,
        "sair-desabilitado": __props.sairDesabilitado,
        saindo: __props.saindo,
        onSair: _cache[1] || (_cache[1] = $event => (_ctx.$emit('sair')))
      }, {
        default: _withCtx(() => [
          _createElementVNode("span", _hoisted_6, [
            _createElementVNode("span", _hoisted_7, _toDisplayString(nome.value.slice(0, 1).toUpperCase()), 1 /* TEXT */),
            _createElementVNode("span", _hoisted_8, [
              _createElementVNode("strong", null, _toDisplayString(nome.value), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(__props.administrativo ? 'Administrador' : 'Usuário comum'), 1 /* TEXT */)
            ])
          ])
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["administrativo", "sair-desabilitado", "saindo"])
    ])
  ], 2 /* CLASS */))
}
}

}
componente.__scopeId="data-v-bc63f9b2"
export default componente
