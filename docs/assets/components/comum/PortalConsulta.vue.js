import { createVNode as _createVNode, unref as _unref, renderSlot as _renderSlot, createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, withCtx as _withCtx } from "../../vendor/vue.js"

const _hoisted_1 = { class: "portal-consulta consulta-usuario" }
const _hoisted_2 = { class: "conteudo app-content" }
const _hoisted_3 = { class: "contexto" }
const _hoisted_4 = {
  class: "localizacao app-breadcrumb",
  "aria-label": "Localização"
}
const _hoisted_5 = ["href"]
const _hoisted_6 = { "aria-current": "page" }
const _hoisted_7 = {
  key: 0,
  class: "atualizado-em"
}
const _hoisted_8 = ["datetime"]
const _hoisted_9 = {
  key: 0,
  class: "introducao"
}

import PageHeading from './PageHeading.vue.js'
import AppHeader from './AppHeader.vue.js'
import AppSidebar from './AppSidebar.vue.js'
import IconeConsulta from './IconeConsulta.vue.js'
import { itensUsuario } from '../../router/index.js'
import { formatarData } from '../../utils/formatarData.js'


const componente = {
  __name: 'PortalConsulta',
  props: {
  titulo: { type: String, required: true },
  descricao: { type: String, default: '' },
  atualizadoEm: { type: String, default: '' },
  secaoAnterior: { type: Object, default: null },
  usuario: Object,
  sairDesabilitado: Boolean,
  saindo: Boolean
},
  emits: ['sair'],
  setup(__props) {





return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "topo",
      usuario: __props.usuario,
      "sair-desabilitado": __props.sairDesabilitado,
      saindo: __props.saindo,
      onSair: _cache[0] || (_cache[0] = $event => (_ctx.$emit('sair')))
    }, null, 8 /* PROPS */, ["usuario", "sair-desabilitado", "saindo"]),
    _createVNode(AppSidebar, {
      class: "lateral",
      itens: _unref(itensUsuario),
      usuario: "",
      "sair-desabilitado": __props.sairDesabilitado,
      onSair: _cache[1] || (_cache[1] = $event => (_ctx.$emit('sair')))
    }, null, 8 /* PROPS */, ["itens", "sair-desabilitado"]),
    _createElementVNode("main", _hoisted_2, [
      _renderSlot(_ctx.$slots, "cabecalho", { titulo: __props.titulo }, () => [
        _createVNode(PageHeading, { class: "cabecalho-pagina" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_3, [
              _createElementVNode("div", null, [
                _createElementVNode("nav", _hoisted_4, [
                  _cache[3] || (_cache[3] = _createElementVNode("a", { href: "#inicio-user" }, "Início", -1 /* CACHED */)),
                  _cache[4] || (_cache[4] = _createElementVNode("span", { "aria-hidden": "true" }, " / ", -1 /* CACHED */)),
                  (__props.secaoAnterior)
                    ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                        _createElementVNode("a", {
                          href: __props.secaoAnterior.href
                        }, _toDisplayString(__props.secaoAnterior.titulo), 9 /* TEXT, PROPS */, _hoisted_5),
                        _cache[2] || (_cache[2] = _createElementVNode("span", { "aria-hidden": "true" }, " / ", -1 /* CACHED */))
                      ], 64 /* STABLE_FRAGMENT */))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("span", _hoisted_6, _toDisplayString(__props.titulo), 1 /* TEXT */)
                ]),
                _createElementVNode("h1", null, _toDisplayString(__props.titulo), 1 /* TEXT */)
              ]),
              (__props.atualizadoEm)
                ? (_openBlock(), _createElementBlock("small", _hoisted_7, [
                    _createVNode(IconeConsulta, { nome: "calendario" }),
                    _createElementVNode("time", { datetime: __props.atualizadoEm }, "Atualizado em " + _toDisplayString(_unref(formatarData)(__props.atualizadoEm)), 9 /* TEXT, PROPS */, _hoisted_8)
                  ]))
                : _createCommentVNode("v-if", true)
            ]),
            (__props.descricao)
              ? (_openBlock(), _createElementBlock("p", _hoisted_9, _toDisplayString(__props.descricao), 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _renderSlot(_ctx.$slots, "default")
    ])
  ]))
}
}

}
export default componente
