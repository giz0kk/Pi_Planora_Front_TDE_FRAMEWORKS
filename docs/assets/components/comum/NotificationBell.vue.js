import { unref as _unref, createElementVNode as _createElementVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, createCommentVNode as _createCommentVNode, renderList as _renderList, Fragment as _Fragment, createTextVNode as _createTextVNode, resolveDynamicComponent as _resolveDynamicComponent, normalizeClass as _normalizeClass, withCtx as _withCtx, createBlock as _createBlock, vShow as _vShow, withDirectives as _withDirectives } from "../../vendor/vue.js"

const _hoisted_1 = ["aria-label", "aria-expanded", "aria-controls"]
const _hoisted_2 = {
  key: 0,
  class: "contador",
  "aria-hidden": "true"
}
const _hoisted_3 = ["id", "aria-labelledby"]
const _hoisted_4 = { class: "cabecalho" }
const _hoisted_5 = ["id"]
const _hoisted_6 = ["aria-disabled"]
const _hoisted_7 = {
  key: 0,
  class: "vazio"
}
const _hoisted_8 = {
  key: 1,
  class: "lista"
}
const _hoisted_9 = {
  key: 0,
  class: "somente-leitor"
}
const _hoisted_10 = ["datetime"]

import { onMounted, onUnmounted, ref, toRef, useId } from '../../vendor/vue.js'
import { useNotificacoes } from '../../stores/notificacoes.js'


const componente = {
  __name: 'NotificationBell',
  props: {
  idUsuario: [Number, String],
  perfil: { type: String, required: true }
},
  setup(__props) {

const props = __props

const { itens, naoLidas, marcarComoLida, marcarTodasComoLidas } =
  useNotificacoes(toRef(props, 'idUsuario'), toRef(props, 'perfil'))
const raiz = ref(null)
const gatilho = ref(null)
const aberto = ref(false)
const painel = useId()
const agora = ref(Date.now())
const formatador = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto', style: 'short' })

function alternar() {
  aberto.value = !aberto.value
  if (aberto.value) agora.value = Date.now()
}

function tempoRelativo(dataCriacao) {
  const minutos = Math.max(0, Math.floor((agora.value - Date.parse(dataCriacao)) / 60000))
  if (minutos < 60) return formatador.format(-minutos, 'minute')
  const horas = Math.floor(minutos / 60)
  if (horas < 24) return formatador.format(-horas, 'hour')
  return formatador.format(-Math.floor(horas / 24), 'day')
}

function abrirItem(item) {
  marcarComoLida(item.id)
  if (item.link) {
    aberto.value = false
    gatilho.value?.focus()
  }
}

function aoClicarFora(evento) {
  if (aberto.value && !raiz.value?.contains(evento.target)) aberto.value = false
}

function aoPressionarTecla(evento) {
  if (evento.key !== 'Escape' || !aberto.value) return
  aberto.value = false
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
  return (_openBlock(), _createElementBlock("div", {
    ref_key: "raiz",
    ref: raiz,
    class: "notificacoes"
  }, [
    _createElementVNode("button", {
      ref_key: "gatilho",
      ref: gatilho,
      class: "sino",
      type: "button",
      "aria-label": `Notificações, ${_unref(naoLidas)} não lidas`,
      "aria-expanded": aberto.value,
      "aria-controls": _unref(painel),
      onClick: alternar
    }, [
      _cache[1] || (_cache[1] = _createElementVNode("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [
        _createElementVNode("path", { d: "M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" })
      ], -1 /* CACHED */)),
      (_unref(naoLidas))
        ? (_openBlock(), _createElementBlock("span", _hoisted_2, _toDisplayString(_unref(naoLidas) > 9 ? '9+' : _unref(naoLidas)), 1 /* TEXT */))
        : _createCommentVNode("v-if", true)
    ], 8 /* PROPS */, _hoisted_1),
    _withDirectives(_createElementVNode("section", {
      id: _unref(painel),
      class: "painel-notificacoes",
      "aria-labelledby": _unref(painel) + '-titulo'
    }, [
      _createElementVNode("div", _hoisted_4, [
        _createElementVNode("h2", {
          id: _unref(painel) + '-titulo'
        }, "Notificações", 8 /* PROPS */, _hoisted_5),
        _createElementVNode("button", {
          class: "marcar-todas",
          type: "button",
          "aria-disabled": !_unref(naoLidas),
          onClick: _cache[0] || (_cache[0] = (...args) => (_unref(marcarTodasComoLidas) && _unref(marcarTodasComoLidas)(...args)))
        }, " Marcar todas como lidas ", 8 /* PROPS */, _hoisted_6)
      ]),
      (!_unref(itens).length)
        ? (_openBlock(), _createElementBlock("p", _hoisted_7, "Nenhuma notificação"))
        : (_openBlock(), _createElementBlock("ul", _hoisted_8, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_unref(itens), (item) => {
              return (_openBlock(), _createElementBlock("li", {
                key: item.id
              }, [
                (_openBlock(), _createBlock(_resolveDynamicComponent(item.link ? 'a' : 'button'), {
                  href: item.link || undefined,
                  type: item.link ? undefined : 'button',
                  class: _normalizeClass(["item", { 'nao-lida': !item.lida }]),
                  onClick: $event => (abrirItem(item))
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("strong", null, [
                      (!item.lida)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_9, "Não lida. "))
                        : _createCommentVNode("v-if", true),
                      _createTextVNode(" " + _toDisplayString(item.titulo), 1 /* TEXT */)
                    ]),
                    _createElementVNode("span", null, _toDisplayString(item.descricao), 1 /* TEXT */),
                    _createElementVNode("time", {
                      datetime: item.dataCriacao
                    }, _toDisplayString(tempoRelativo(item.dataCriacao)), 9 /* TEXT, PROPS */, _hoisted_10)
                  ]),
                  _: 2 /* DYNAMIC */
                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["href", "type", "class", "onClick"]))
              ]))
            }), 128 /* KEYED_FRAGMENT */))
          ]))
    ], 8 /* PROPS */, _hoisted_3), [
      [_vShow, aberto.value]
    ])
  ], 512 /* NEED_PATCH */))
}
}

}
componente.__scopeId="data-v-6a77cd98"
export default componente
