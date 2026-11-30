import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, vModelText as _vModelText, withDirectives as _withDirectives, vModelSelect as _vModelSelect, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, withModifiers as _withModifiers, createBlock as _createBlock, createCommentVNode as _createCommentVNode, normalizeClass as _normalizeClass } from "../../vendor/vue.js"

const _hoisted_1 = { class: "history-shell" }
const _hoisted_2 = { class: "history-layout" }
const _hoisted_3 = { class: "history-content app-content" }
const _hoisted_4 = ["value"]
const _hoisted_5 = { class: "history-columns" }
const _hoisted_6 = { class: "history-timeline-card" }
const _hoisted_7 = {
  key: 0,
  class: "history-empty",
  role: "status"
}
const _hoisted_8 = {
  key: 1,
  class: "history-empty",
  role: "status"
}
const _hoisted_9 = ["onClick"]
const _hoisted_10 = { class: "history-event-body" }
const _hoisted_11 = ["disabled"]
const _hoisted_12 = ["disabled"]
const _hoisted_13 = { class: "history-detail-card" }
const _hoisted_14 = { class: "history-detail-entity" }
const _hoisted_15 = {
  key: 0,
  class: "history-changes"
}
const _hoisted_16 = {
  key: 1,
  class: "history-empty"
}
const _hoisted_17 = { class: "history-audit-meta" }
const _hoisted_18 = {
  key: 1,
  class: "history-empty"
}

import AppPagination from '../comum/AppPagination.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import { computed, onMounted, reactive, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'


const componente = {
  __name: 'HistoricoAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const itens = ref([])
const usuarios = ref([])
const selecionado = ref(null)
const pagina = ref(1)
const paginacao = ref({ pagina: 1, limite: 20, total: 0 })
const carregando = ref(false)
const erro = ref('')
const filtros = reactive({ entidade: '', idRegistro: '', idUsuario: '', operacao: '', dataInicial: '', dataFinal: '' })
const paginas = computed(() => Math.max(1, Math.ceil(paginacao.value.total / paginacao.value.limite)))

function navegar(destino) { emit('navegar', destino) }
function dataHora(valor) {
  if (!valor) return 'Data indisponível'
  const data = new Date(valor)
  return Number.isNaN(data.getTime()) ? 'Data indisponível' : data.toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })
}
function dataCurta(valor) {
  if (!valor) return '—'
  const data = new Date(`${valor}T00:00:00`)
  return Number.isNaN(data.getTime()) ? valor : data.toLocaleDateString('pt-BR')
}
function rotulo(chave) {
  return String(chave).replaceAll('_', ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, letra => letra.toUpperCase())
}
function valorLegivel(valor) {
  if (valor === null || valor === undefined || valor === '') return '—'
  if (typeof valor === 'object') return JSON.stringify(valor, null, 2)
  return String(valor)
}
const camposAlterados = computed(() => {
  if (!selecionado.value) return []
  const anterior = selecionado.value.dadosAnteriores || {}
  const novo = selecionado.value.dadosNovos || {}
  const chaves = [...new Set([...Object.keys(anterior), ...Object.keys(novo)])]
  return chaves.filter(chave => JSON.stringify(anterior[chave]) !== JSON.stringify(novo[chave])).map(chave => ({ chave, antes: anterior[chave], depois: novo[chave] }))
})

async function carregar(numero = pagina.value) {
  carregando.value = true
  erro.value = ''
  try {
    const resposta = await api.listarHistoricoAlteracoes({ pagina: numero, limite: paginacao.value.limite, ...filtros })
    itens.value = resposta.dados
    paginacao.value = resposta.paginacao
    pagina.value = resposta.paginacao.pagina
    if (!selecionado.value || !itens.value.some(item => item.idHistorico === selecionado.value.idHistorico)) selecionado.value = itens.value[0] || null
  } catch (falha) {
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
}
function aplicarFiltros() { carregar(1) }
function limparFiltros() {
  Object.assign(filtros, { entidade: '', idRegistro: '', idUsuario: '', operacao: '', dataInicial: '', dataFinal: '' })
  carregar(1)
}
async function sair() {
  try { await auth.logout(); navegar('login') } catch (falha) { erro.value = falha.message }
}

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) { navegar('login'); return }
  try {
    const resposta = await api.listarUsuarios({ pagina: 1, limite: 100 })
    usuarios.value = resposta.dados
  } catch (falha) { erro.value = falha.message }
  await carregar(1)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "history-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "history-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[23] || (_cache[23] = _createElementVNode("div", { class: "history-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Histórico")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "history-heading" }, {
          default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
            _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Histórico de alterações"),
              _createElementVNode("p", null, "Consulte quem alterou cada registro e quando.")
            ], -1 /* CACHED */)
          ]))]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("form", {
          class: "history-filters",
          onSubmit: _withModifiers(aplicarFiltros, ["prevent"])
        }, [
          _createElementVNode("label", null, [
            _cache[9] || (_cache[9] = _createTextVNode("Entidade", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filtros.entidade) = $event)),
              placeholder: "Ex.: projeto"
            }, null, 512 /* NEED_PATCH */), [
              [_vModelText, filtros.entidade]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[10] || (_cache[10] = _createTextVNode("Registro", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtros.idRegistro) = $event)),
              type: "number",
              min: "1",
              placeholder: "Todos"
            }, null, 512 /* NEED_PATCH */), [
              [_vModelText, filtros.idRegistro]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[12] || (_cache[12] = _createTextVNode("Operação", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filtros.operacao) = $event))
            }, [...(_cache[11] || (_cache[11] = [
              _createElementVNode("option", { value: "" }, "Todas", -1 /* CACHED */),
              _createElementVNode("option", { value: "INSERT" }, "INSERT", -1 /* CACHED */),
              _createElementVNode("option", { value: "UPDATE" }, "UPDATE", -1 /* CACHED */),
              _createElementVNode("option", { value: "DELETE" }, "DELETE", -1 /* CACHED */)
            ]))], 512 /* NEED_PATCH */), [
              [_vModelSelect, filtros.operacao]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[14] || (_cache[14] = _createTextVNode("Autor", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filtros.idUsuario) = $event))
            }, [
              _cache[13] || (_cache[13] = _createElementVNode("option", { value: "" }, "Todos os usuários", -1 /* CACHED */)),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuarios.value, (usuario) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: usuario.idUsuario,
                  value: String(usuario.idUsuario)
                }, _toDisplayString(usuario.nome) + " " + _toDisplayString(usuario.sobrenome), 9 /* TEXT, PROPS */, _hoisted_4))
              }), 128 /* KEYED_FRAGMENT */))
            ], 512 /* NEED_PATCH */), [
              [_vModelSelect, filtros.idUsuario]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[15] || (_cache[15] = _createTextVNode("Data inicial", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filtros.dataInicial) = $event)),
              type: "date"
            }, null, 512 /* NEED_PATCH */), [
              [_vModelText, filtros.dataInicial]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[16] || (_cache[16] = _createTextVNode("Data final", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((filtros.dataFinal) = $event)),
              type: "date"
            }, null, 512 /* NEED_PATCH */), [
              [_vModelText, filtros.dataFinal]
            ])
          ]),
          _createElementVNode("div", { class: "history-filter-actions" }, [
            _cache[17] || (_cache[17] = _createElementVNode("button", {
              class: "history-primary",
              type: "submit"
            }, "Aplicar filtros", -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "history-secondary",
              type: "button",
              onClick: limparFiltros
            }, "Limpar")
          ])
        ], 32 /* NEED_HYDRATION */),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "history-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        _createElementVNode("div", _hoisted_5, [
          _createElementVNode("section", _hoisted_6, [
            _createElementVNode("h2", null, _toDisplayString(selecionado.value ? `Alterações de ${selecionado.value.entidade} #${selecionado.value.idRegistro}` : 'Alterações'), 1 /* TEXT */),
            (carregando.value)
              ? (_openBlock(), _createElementBlock("div", _hoisted_7, "Carregando histórico…"))
              : (!erro.value && !itens.value.length)
                ? (_openBlock(), _createElementBlock("div", _hoisted_8, "Nenhuma alteração encontrada."))
                : _createCommentVNode("v-if", true),
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(itens.value, (item) => {
              return (_openBlock(), _createElementBlock("button", {
                key: item.idHistorico,
                class: _normalizeClass(["history-event", { 'history-event--selected': selecionado.value?.idHistorico === item.idHistorico }]),
                type: "button",
                onClick: $event => (selecionado.value = item)
              }, [
                _cache[18] || (_cache[18] = _createElementVNode("span", { class: "history-dot" }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_10, [
                  _createElementVNode("small", null, [
                    _createTextVNode(_toDisplayString(dataHora(item.dataAlteracao)), 1 /* TEXT */),
                    (item.nomeUsuario)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                          _createTextVNode(" · " + _toDisplayString(item.nomeUsuario), 1 /* TEXT */)
                        ], 64 /* STABLE_FRAGMENT */))
                      : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                          _createTextVNode(" · Usuário indisponível")
                        ], 64 /* STABLE_FRAGMENT */))
                  ]),
                  _createElementVNode("strong", null, _toDisplayString(item.operacao === 'INSERT' ? 'Registro criado' : item.operacao === 'DELETE' ? 'Registro excluído' : 'Registro atualizado'), 1 /* TEXT */),
                  _createElementVNode("span", null, _toDisplayString(item.entidade) + " #" + _toDisplayString(item.idRegistro) + " · Operação: " + _toDisplayString(item.operacao), 1 /* TEXT */)
                ])
              ], 10 /* CLASS, PROPS */, _hoisted_9))
            }), 128 /* KEYED_FRAGMENT */)),
            _createVNode(AppPagination, {
              tag: "div",
              class: "history-pagination"
            }, {
              default: _withCtx(() => [
                _createElementVNode("span", null, _toDisplayString(paginacao.value.total) + " registros", 1 /* TEXT */),
                _createElementVNode("div", null, [
                  _createElementVNode("button", {
                    type: "button",
                    disabled: pagina.value <= 1 || carregando.value,
                    onClick: _cache[6] || (_cache[6] = $event => (carregar(pagina.value - 1)))
                  }, "Anterior", 8 /* PROPS */, _hoisted_11),
                  _createElementVNode("span", null, _toDisplayString(pagina.value) + " / " + _toDisplayString(paginas.value), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "button",
                    disabled: pagina.value >= paginas.value || carregando.value,
                    onClick: _cache[7] || (_cache[7] = $event => (carregar(pagina.value + 1)))
                  }, "Próxima", 8 /* PROPS */, _hoisted_12)
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _createElementVNode("aside", _hoisted_13, [
            _cache[22] || (_cache[22] = _createElementVNode("h2", null, "Detalhe da alteração", -1 /* CACHED */)),
            (selecionado.value)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _createElementVNode("p", _hoisted_14, _toDisplayString(selecionado.value.entidade) + " #" + _toDisplayString(selecionado.value.idRegistro) + " · " + _toDisplayString(selecionado.value.operacao), 1 /* TEXT */),
                  (camposAlterados.value.length)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_15, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(camposAlterados.value, (campo) => {
                          return (_openBlock(), _createElementBlock("article", {
                            key: campo.chave
                          }, [
                            _createElementVNode("strong", null, _toDisplayString(rotulo(campo.chave)), 1 /* TEXT */),
                            _cache[19] || (_cache[19] = _createElementVNode("small", null, "ANTES", -1 /* CACHED */)),
                            _createElementVNode("pre", null, _toDisplayString(valorLegivel(campo.antes)), 1 /* TEXT */),
                            _cache[20] || (_cache[20] = _createElementVNode("small", null, "DEPOIS", -1 /* CACHED */)),
                            _createElementVNode("pre", null, _toDisplayString(valorLegivel(campo.depois)), 1 /* TEXT */)
                          ]))
                        }), 128 /* KEYED_FRAGMENT */))
                      ]))
                    : (_openBlock(), _createElementBlock("p", _hoisted_16, "Este registro não possui dados anteriores ou novos detalhados.")),
                  _createElementVNode("div", _hoisted_17, [
                    _createElementVNode("span", null, "Autor: " + _toDisplayString(selecionado.value.nomeUsuario || 'Usuário indisponível'), 1 /* TEXT */),
                    _createElementVNode("span", null, _toDisplayString(dataHora(selecionado.value.dataAlteracao)), 1 /* TEXT */),
                    _createElementVNode("span", null, "Registro de auditoria #" + _toDisplayString(selecionado.value.idHistorico), 1 /* TEXT */)
                  ]),
                  _cache[21] || (_cache[21] = _createElementVNode("small", { class: "history-readonly" }, "Consulta somente leitura.", -1 /* CACHED */))
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock("p", _hoisted_18, "Selecione uma alteração para ver os detalhes."))
          ])
        ]),
        _cache[24] || (_cache[24] = _createElementVNode("footer", { class: "history-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-cf218ef2"
export default componente
