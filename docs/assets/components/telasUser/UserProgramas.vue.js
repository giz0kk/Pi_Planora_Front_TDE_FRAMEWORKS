import { createElementVNode as _createElementVNode, createVNode as _createVNode, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, createCommentVNode as _createCommentVNode, unref as _unref, createTextVNode as _createTextVNode, withCtx as _withCtx, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  class: "painel filtros filtros-lista app-card",
  role: "search",
  "aria-label": "Buscar programas"
}
const _hoisted_2 = { class: "campo campo-busca" }
const _hoisted_3 = { class: "campo" }
const _hoisted_4 = { class: "selecao" }
const _hoisted_5 = ["value", "disabled"]
const _hoisted_6 = ["value"]
const _hoisted_7 = {
  key: 0,
  class: "campo"
}
const _hoisted_8 = { class: "selecao" }
const _hoisted_9 = ["value", "disabled"]
const _hoisted_10 = ["value"]
const _hoisted_11 = {
  class: "painel painel-tabela resultados app-card",
  "aria-label": "Programas"
}
const _hoisted_12 = {
  key: 1,
  class: "mensagem app-feedback app-feedback--erro"
}
const _hoisted_13 = { role: "alert" }
const _hoisted_14 = {
  key: 0,
  scope: "col"
}
const _hoisted_15 = { scope: "row" }
const _hoisted_16 = { key: 0 }
const _hoisted_17 = { key: 0 }
const _hoisted_18 = { class: "quantidade-projetos" }
const _hoisted_19 = ["datetime"]
const _hoisted_20 = {
  key: 1,
  "aria-label": "Sem previsão"
}
const _hoisted_21 = { class: "detalhes" }
const _hoisted_22 = { role: "status" }
const _hoisted_23 = { "aria-live": "polite" }
const _hoisted_24 = { key: 0 }
const _hoisted_25 = { role: "alert" }

import FeedbackState from '../comum/FeedbackState.vue.js'
import { useRolagemConsulta } from './useRolagemConsulta.js'
import AppTable from '../comum/AppTable.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import IconeConsulta from '../comum/IconeConsulta.vue.js'
import LinkConsulta from '../comum/LinkConsulta.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'
import { formatarData } from '../../utils/formatarData.js'
import { idValido } from '../../utils/validarFiltros.js'
import { listarProgramas, listarResponsaveisDosProgramas } from '../../services/programas.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#programas-user'

const componente = {
  __name: 'UserProgramas',
  setup(__props) {

const situacoes = {
  planejado: 'Planejamento',
  em_andamento: 'Em andamento',
  concluido: 'Concluído',
  suspenso: 'Suspenso',
  cancelado: 'Cancelado'
}
function lerQuery() {
  const query = new URLSearchParams(window.location.hash.split('?')[1])
  const status = query.get('statusPrograma')
  const idUsuario = query.get('idUsuario') || ''
  return {
    busca: query.get('busca')?.trim() || '',
    statusPrograma: Object.hasOwn(situacoes, status) ? status : '',
    idUsuario: idValido(idUsuario) ? idUsuario : '',
    ordenacao: query.get('ordenacao') === 'nome' ? 'nome' : ''
  }
}

const auth = useAuth()
const usuario = ref(null)
const vinculos = shallowRef(null)
const responsaveis = computed(() => vinculos.value?.opcoes ?? [])
const filtros = ref(lerQuery())
const buscaDigitada = ref(filtros.value.busca)
const saindo = ref(false)
const temFiltros = computed(() => Boolean(filtros.value.busca || filtros.value.statusPrograma || filtros.value.idUsuario))
let tempoBusca

function atualizarQuery(alteracoes) {
  const proximosFiltros = { ...filtros.value, ...alteracoes }
  const query = new URLSearchParams()
  if (proximosFiltros.busca) query.set('busca', proximosFiltros.busca)
  if (proximosFiltros.statusPrograma) query.set('statusPrograma', proximosFiltros.statusPrograma)
  if (proximosFiltros.idUsuario) query.set('idUsuario', proximosFiltros.idUsuario)
  if (proximosFiltros.ordenacao) query.set('ordenacao', proximosFiltros.ordenacao)
  const hash = query.size ? `${rota}?${query}` : rota
  if (hash === window.location.hash) return

  window.history.pushState(null, '', hash)
  filtros.value = proximosFiltros
}

function sincronizarQuery() {
  if (window.location.hash.split('?')[0] !== rota) return
  clearTimeout(tempoBusca)
  filtros.value = lerQuery()
  buscaDigitada.value = filtros.value.busca
}

function agendarBusca(evento) {
  buscaDigitada.value = evento.target.value
  clearTimeout(tempoBusca)
  tempoBusca = setTimeout(() => {
    const busca = buscaDigitada.value.trim()
    if (busca !== filtros.value.busca) atualizarQuery({ busca })
  }, 300)
}

function limparFiltros() {
  clearTimeout(tempoBusca)
  buscaDigitada.value = ''
  atualizarQuery({ busca: '', statusPrograma: '', idUsuario: '' })
}

function mensagemDeErro(falha) {
  return falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
}

const {
  dados, total, carregando, carregandoMais, erroInicial: erro, erroMais, fimDaLista, recarregar
} = useRolagemConsulta(async ({ pagina, limite, signal }) => {
  const filtrosConsultados = filtros.value
  if (!usuario.value) {
    const sessao = await auth.verificarSessaoUsuario({ signal })
    signal.throwIfAborted()
    usuario.value = sessao.usuario
  }

  const responsaveisDosProgramas = vinculos.value ?? await listarResponsaveisDosProgramas({ signal })
  signal.throwIfAborted()
  vinculos.value = responsaveisDosProgramas
  return listarProgramas({ ...filtrosConsultados, pagina, limite, signal }, responsaveisDosProgramas.porPrograma)
}, 'idPrograma')

async function sair() {
  if (saindo.value) return
  saindo.value = true
  try {
    await auth.logout()
    window.location.replace('#login-user')
  } catch (falha) {
    if (falha.status === 401) window.location.replace('#login-user')
    else erro.value = { mensagem: mensagemDeErro(falha), tentar: sair }
  } finally {
    saindo.value = false
  }
}

watch(filtros, recarregar)
onMounted(() => {
  window.addEventListener('hashchange', sincronizarQuery)
  recarregar()
})
onUnmounted(() => {
  clearTimeout(tempoBusca)
  window.removeEventListener('hashchange', sincronizarQuery)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(PortalConsulta, {
    titulo: "Programas",
    descricao: "Conheça os programas e os projetos que fazem parte de cada iniciativa.",
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    onSair: sair
  }, {
    default: _withCtx(() => [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("div", _hoisted_2, [
          _cache[4] || (_cache[4] = _createElementVNode("label", { for: "busca-programas" }, "Buscar programas", -1 /* CACHED */)),
          _createVNode(SearchInput, {
            class: "busca-consulta",
            id: "busca-programas",
            type: "search",
            placeholder: "Buscar por nome do programa",
            "model-value": buscaDigitada.value,
            disabled: !usuario.value,
            onInput: agendarBusca
          }, null, 8 /* PROPS */, ["model-value", "disabled"])
        ]),
        _createElementVNode("div", _hoisted_3, [
          _cache[6] || (_cache[6] = _createElementVNode("label", { for: "situacao-programas" }, "Situação", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("select", {
              id: "situacao-programas",
              value: filtros.value.statusPrograma,
              disabled: !usuario.value,
              onChange: _cache[0] || (_cache[0] = $event => (atualizarQuery({ statusPrograma: $event.target.value })))
            }, [
              _cache[5] || (_cache[5] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(situacoes, (rotulo, status) => {
                return _createElementVNode("option", {
                  key: status,
                  value: status
                }, _toDisplayString(rotulo), 9 /* TEXT, PROPS */, _hoisted_6)
              }), 64 /* STABLE_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_5),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ]),
        (responsaveis.value.length)
          ? (_openBlock(), _createElementBlock("div", _hoisted_7, [
              _cache[8] || (_cache[8] = _createElementVNode("label", { for: "responsavel-programas" }, "Responsável", -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_8, [
                _createElementVNode("select", {
                  id: "responsavel-programas",
                  value: filtros.value.idUsuario,
                  disabled: !usuario.value,
                  onChange: _cache[1] || (_cache[1] = $event => (atualizarQuery({ idUsuario: $event.target.value })))
                }, [
                  _cache[7] || (_cache[7] = _createElementVNode("option", { value: "" }, "Todos os responsáveis", -1 /* CACHED */)),
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(responsaveis.value, (item) => {
                    return (_openBlock(), _createElementBlock("option", {
                      key: item.idUsuario,
                      value: String(item.idUsuario)
                    }, _toDisplayString(item.nomeUsuario), 9 /* TEXT, PROPS */, _hoisted_10))
                  }), 128 /* KEYED_FRAGMENT */))
                ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_9),
                _createVNode(IconeConsulta, { nome: "chevron" })
              ])
            ]))
          : _createCommentVNode("v-if", true)
      ]),
      _createElementVNode("section", _hoisted_11, [
        (_unref(carregando))
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "carregando",
              class: "mensagem"
            }, {
              default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                _createTextVNode("Carregando programas…", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            }))
          : (_unref(erro))
            ? (_openBlock(), _createElementBlock("div", _hoisted_12, [
                _createElementVNode("p", _hoisted_13, _toDisplayString(_unref(erro).mensagem), 1 /* TEXT */),
                _createElementVNode("button", {
                  class: "acao app-button app-button--texto",
                  type: "button",
                  onClick: _cache[2] || (_cache[2] = $event => (_unref(erro).tentar()))
                }, "Tentar de novo")
              ]))
            : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                _createVNode(AppTable, {
                  class: "rolagem",
                  role: "region",
                  "aria-label": "Tabela de programas",
                  tabindex: "0"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("table", null, [
                      _createElementVNode("thead", null, [
                        _createElementVNode("tr", null, [
                          _cache[10] || (_cache[10] = _createElementVNode("th", { scope: "col" }, "Programa", -1 /* CACHED */)),
                          _cache[11] || (_cache[11] = _createElementVNode("th", { scope: "col" }, "Situação", -1 /* CACHED */)),
                          (responsaveis.value.length)
                            ? (_openBlock(), _createElementBlock("th", _hoisted_14, "Responsável"))
                            : _createCommentVNode("v-if", true),
                          _cache[12] || (_cache[12] = _createElementVNode("th", { scope: "col" }, "Projetos", -1 /* CACHED */)),
                          _cache[13] || (_cache[13] = _createElementVNode("th", { scope: "col" }, "Fim previsto", -1 /* CACHED */)),
                          _cache[14] || (_cache[14] = _createElementVNode("th", {
                            scope: "col",
                            class: "detalhes"
                          }, null, -1 /* CACHED */))
                        ])
                      ]),
                      _createElementVNode("tbody", null, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_unref(dados), (programa) => {
                          return (_openBlock(), _createElementBlock("tr", {
                            key: programa.idPrograma
                          }, [
                            _createElementVNode("th", _hoisted_15, [
                              _createElementVNode("strong", null, _toDisplayString(programa.nomePrograma), 1 /* TEXT */),
                              (programa.descricao)
                                ? (_openBlock(), _createElementBlock("small", _hoisted_16, _toDisplayString(programa.descricao), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true)
                            ]),
                            _createElementVNode("td", null, [
                              _createVNode(StatusChip, {
                                indicador: "",
                                class: "situacao",
                                situacao: programa.statusPrograma
                              }, {
                                default: _withCtx(() => [
                                  _createTextVNode(_toDisplayString(situacoes[programa.statusPrograma]), 1 /* TEXT */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
                            ]),
                            (responsaveis.value.length)
                              ? (_openBlock(), _createElementBlock("td", _hoisted_17, _toDisplayString(programa.nomesResponsaveis || '—'), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            _createElementVNode("td", _hoisted_18, _toDisplayString(programa.quantidadeProjetos) + " " + _toDisplayString(programa.quantidadeProjetos === 1 ? 'projeto' : 'projetos'), 1 /* TEXT */),
                            _createElementVNode("td", null, [
                              (programa.dataFimPrevista)
                                ? (_openBlock(), _createElementBlock("time", {
                                    key: 0,
                                    datetime: programa.dataFimPrevista
                                  }, _toDisplayString(_unref(formatarData)(programa.dataFimPrevista, 'mesAno')), 9 /* TEXT, PROPS */, _hoisted_19))
                                : (_openBlock(), _createElementBlock("span", _hoisted_20, "—"))
                            ]),
                            _createElementVNode("td", _hoisted_21, [
                              _createVNode(LinkConsulta, {
                                compacto: "",
                                href: '#programa-user/' + programa.idPrograma,
                                rotulo: 'Abrir ' + programa.nomePrograma
                              }, null, 8 /* PROPS */, ["href", "rotulo"])
                            ])
                          ]))
                        }), 128 /* KEYED_FRAGMENT */))
                      ])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }),
                (!_unref(dados).length)
                  ? (_openBlock(), _createBlock(EmptyState, {
                      key: 0,
                      mensagem: "Nenhum programa encontrado."
                    }, {
                      default: _withCtx(() => [
                        (temFiltros.value)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              class: "acao app-button app-button--texto",
                              type: "button",
                              onClick: limparFiltros
                            }, "Limpar filtros"))
                          : _createCommentVNode("v-if", true)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", {
                  ref_key: "fimDaLista",
                  ref: fimDaLista,
                  class: "resultados-rodape"
                }, [
                  _createElementVNode("p", _hoisted_22, "Mostrando " + _toDisplayString(_unref(dados).length) + " de " + _toDisplayString(_unref(total)) + " " + _toDisplayString(_unref(total) === 1 ? 'programa' : 'programas'), 1 /* TEXT */),
                  _createElementVNode("span", _hoisted_23, _toDisplayString(_unref(carregandoMais) ? 'Carregando mais…' : ''), 1 /* TEXT */),
                  (_unref(erroMais))
                    ? (_openBlock(), _createElementBlock("div", _hoisted_24, [
                        _createElementVNode("p", _hoisted_25, _toDisplayString(_unref(erroMais).mensagem), 1 /* TEXT */),
                        _createElementVNode("button", {
                          class: "acao app-button app-button--texto",
                          type: "button",
                          onClick: _cache[3] || (_cache[3] = $event => (_unref(erroMais).tentar()))
                        }, "Tentar de novo")
                      ]))
                    : _createCommentVNode("v-if", true)
                ], 512 /* NEED_PATCH */)
              ], 64 /* STABLE_FRAGMENT */))
      ]),
      _cache[15] || (_cache[15] = _createElementVNode("footer", null, "Perfil de consulta", -1 /* CACHED */))
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["usuario", "sair-desabilitado"]))
}
}

}
componente.__scopeId="data-v-fb2b0949"
export default componente
