import { createElementVNode as _createElementVNode, createVNode as _createVNode, toDisplayString as _toDisplayString, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, renderList as _renderList, Fragment as _Fragment, unref as _unref, createTextVNode as _createTextVNode, withCtx as _withCtx, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  class: "painel filtros filtros-lista app-card",
  role: "search",
  "aria-label": "Buscar projetos"
}
const _hoisted_2 = { class: "campo campo-busca" }
const _hoisted_3 = { class: "campo" }
const _hoisted_4 = { class: "selecao" }
const _hoisted_5 = ["value", "disabled"]
const _hoisted_6 = ["value"]
const _hoisted_7 = ["value"]
const _hoisted_8 = { class: "campo" }
const _hoisted_9 = { class: "selecao" }
const _hoisted_10 = ["value", "disabled"]
const _hoisted_11 = ["value"]
const _hoisted_12 = {
  class: "painel painel-tabela resultados app-card",
  "aria-label": "Projetos"
}
const _hoisted_13 = {
  key: 1,
  class: "mensagem app-feedback app-feedback--erro"
}
const _hoisted_14 = { role: "alert" }
const _hoisted_15 = { scope: "row" }
const _hoisted_16 = { key: 0 }
const _hoisted_17 = { class: "prazo" }
const _hoisted_18 = ["datetime"]
const _hoisted_19 = {
  key: 1,
  "aria-label": "Sem previsão"
}
const _hoisted_20 = { class: "detalhes" }
const _hoisted_21 = { role: "status" }
const _hoisted_22 = { "aria-live": "polite" }
const _hoisted_23 = { key: 0 }
const _hoisted_24 = { role: "alert" }

import FeedbackState from '../comum/FeedbackState.vue.js'
import { useRolagemConsulta } from './useRolagemConsulta.js'
import AppTable from '../comum/AppTable.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, onUnmounted, ref, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import IconeConsulta from '../comum/IconeConsulta.vue.js'
import LinkConsulta from '../comum/LinkConsulta.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'
import { formatarData } from '../../utils/formatarData.js'
import { idValido } from '../../utils/validarFiltros.js'
import { listarProgramasDoUsuario, listarProjetos } from '../../services/projetos.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#projetos-user'

const componente = {
  __name: 'UserProjetos',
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
  const idPrograma = query.get('idPrograma') || ''
  const status = query.get('statusProjeto')
  return {
    busca: query.get('busca')?.trim() || '',
    idPrograma: idValido(idPrograma) ? idPrograma : '',
    statusProjeto: Object.hasOwn(situacoes, status) ? status : '',
    ordenacao: query.get('ordenacao') === 'nome' ? 'nome' : ''
  }
}

const auth = useAuth()
const usuario = ref(null)
const filtros = ref(lerQuery())
const buscaDigitada = ref(filtros.value.busca)
const programas = ref(null)
const saindo = ref(false)
const temFiltros = computed(() => Boolean(filtros.value.busca || filtros.value.idPrograma || filtros.value.statusProjeto))
const programaForaDoFiltro = computed(() =>
  filtros.value.idPrograma && !programas.value?.some(programa => String(programa.idPrograma) === filtros.value.idPrograma)
)
let tempoBusca

function atualizarQuery(alteracoes) {
  const proximosFiltros = { ...filtros.value, ...alteracoes }
  const query = new URLSearchParams()
  for (const campo of ['busca', 'idPrograma', 'statusProjeto', 'ordenacao']) {
    if (proximosFiltros[campo]) query.set(campo, proximosFiltros[campo])
  }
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
  atualizarQuery({ busca: '', idPrograma: '', statusProjeto: '' })
}

function lidarComErro(falha, tentar) {
  if (falha.status === 401) {
    window.location.replace('#login-user')
    return
  }
  const mensagem = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
  erro.value = { mensagem, tentar }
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

  const [lista, opcoes] = await Promise.all([
    listarProjetos({ ...filtrosConsultados, pagina, limite, signal }),
    programas.value ?? listarProgramasDoUsuario({ signal })
  ])
  signal.throwIfAborted()
  programas.value = opcoes
  return lista
}, 'idProjeto')

async function sair() {
  if (saindo.value) return
  saindo.value = true
  try {
    await auth.logout()
    window.location.replace('#login-user')
  } catch (falha) {
    lidarComErro(falha, sair)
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
    titulo: "Projetos",
    descricao: "Consulte as iniciativas e acompanhe seu andamento.",
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    onSair: sair
  }, {
    default: _withCtx(() => [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("div", _hoisted_2, [
          _cache[4] || (_cache[4] = _createElementVNode("label", { for: "busca-projetos" }, "Buscar projetos", -1 /* CACHED */)),
          _createVNode(SearchInput, {
            class: "busca-consulta",
            id: "busca-projetos",
            type: "search",
            placeholder: "Buscar por nome do projeto",
            "model-value": buscaDigitada.value,
            disabled: !usuario.value,
            onInput: agendarBusca
          }, null, 8 /* PROPS */, ["model-value", "disabled"])
        ]),
        _createElementVNode("div", _hoisted_3, [
          _cache[6] || (_cache[6] = _createElementVNode("label", { for: "programa-projetos" }, "Programa", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("select", {
              id: "programa-projetos",
              value: filtros.value.idPrograma,
              disabled: programas.value === null,
              onChange: _cache[0] || (_cache[0] = $event => (atualizarQuery({ idPrograma: $event.target.value })))
            }, [
              _cache[5] || (_cache[5] = _createElementVNode("option", { value: "" }, "Todos os programas", -1 /* CACHED */)),
              (programaForaDoFiltro.value)
                ? (_openBlock(), _createElementBlock("option", {
                    key: 0,
                    value: filtros.value.idPrograma
                  }, "Programa " + _toDisplayString(filtros.value.idPrograma), 9 /* TEXT, PROPS */, _hoisted_6))
                : _createCommentVNode("v-if", true),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(programas.value, (programa) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: programa.idPrograma,
                  value: String(programa.idPrograma)
                }, _toDisplayString(programa.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_7))
              }), 128 /* KEYED_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_5),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ]),
        _createElementVNode("div", _hoisted_8, [
          _cache[8] || (_cache[8] = _createElementVNode("label", { for: "situacao-projetos" }, "Situação", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_9, [
            _createElementVNode("select", {
              id: "situacao-projetos",
              value: filtros.value.statusProjeto,
              disabled: !usuario.value,
              onChange: _cache[1] || (_cache[1] = $event => (atualizarQuery({ statusProjeto: $event.target.value })))
            }, [
              _cache[7] || (_cache[7] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(situacoes, (rotulo, status) => {
                return _createElementVNode("option", {
                  key: status,
                  value: status
                }, _toDisplayString(rotulo), 9 /* TEXT, PROPS */, _hoisted_11)
              }), 64 /* STABLE_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_10),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ])
      ]),
      _createElementVNode("section", _hoisted_12, [
        (_unref(carregando))
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "carregando",
              class: "mensagem"
            }, {
              default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                _createTextVNode("Carregando projetos…", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            }))
          : (_unref(erro))
            ? (_openBlock(), _createElementBlock("div", _hoisted_13, [
                _createElementVNode("p", _hoisted_14, _toDisplayString(_unref(erro).mensagem), 1 /* TEXT */),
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
                  "aria-label": "Tabela de projetos",
                  tabindex: "0"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("table", null, [
                      _cache[10] || (_cache[10] = _createElementVNode("thead", null, [
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", { scope: "col" }, "Projeto"),
                          _createElementVNode("th", { scope: "col" }, "Situação"),
                          _createElementVNode("th", { scope: "col" }, "Programa"),
                          _createElementVNode("th", { scope: "col" }, "Fim previsto"),
                          _createElementVNode("th", {
                            scope: "col",
                            class: "detalhes"
                          })
                        ])
                      ], -1 /* CACHED */)),
                      _createElementVNode("tbody", null, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_unref(dados), (projeto) => {
                          return (_openBlock(), _createElementBlock("tr", {
                            key: projeto.idProjeto
                          }, [
                            _createElementVNode("th", _hoisted_15, [
                              _createElementVNode("strong", null, _toDisplayString(projeto.nomeProjeto), 1 /* TEXT */),
                              (projeto.descricao)
                                ? (_openBlock(), _createElementBlock("small", _hoisted_16, _toDisplayString(projeto.descricao), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true)
                            ]),
                            _createElementVNode("td", null, [
                              _createVNode(StatusChip, {
                                indicador: "",
                                class: "situacao",
                                situacao: projeto.statusProjeto
                              }, {
                                default: _withCtx(() => [
                                  _createTextVNode(_toDisplayString(situacoes[projeto.statusProjeto]), 1 /* TEXT */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
                            ]),
                            _createElementVNode("td", null, _toDisplayString(projeto.nomePrograma || '—'), 1 /* TEXT */),
                            _createElementVNode("td", _hoisted_17, [
                              (projeto.dataFimPrevista)
                                ? (_openBlock(), _createElementBlock("time", {
                                    key: 0,
                                    datetime: projeto.dataFimPrevista.slice(0, 10)
                                  }, _toDisplayString(_unref(formatarData)(projeto.dataFimPrevista, 'mesAno')), 9 /* TEXT, PROPS */, _hoisted_18))
                                : (_openBlock(), _createElementBlock("span", _hoisted_19, "—"))
                            ]),
                            _createElementVNode("td", _hoisted_20, [
                              _createVNode(LinkConsulta, {
                                compacto: "",
                                href: '#projeto-user/' + projeto.idProjeto,
                                rotulo: 'Abrir ' + projeto.nomeProjeto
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
                      mensagem: "Nenhum projeto encontrado."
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
                  _createElementVNode("p", _hoisted_21, "Mostrando " + _toDisplayString(_unref(dados).length) + " de " + _toDisplayString(_unref(total)) + " " + _toDisplayString(_unref(total) === 1 ? 'projeto' : 'projetos'), 1 /* TEXT */),
                  _createElementVNode("span", _hoisted_22, _toDisplayString(_unref(carregandoMais) ? 'Carregando mais…' : ''), 1 /* TEXT */),
                  (_unref(erroMais))
                    ? (_openBlock(), _createElementBlock("div", _hoisted_23, [
                        _createElementVNode("p", _hoisted_24, _toDisplayString(_unref(erroMais).mensagem), 1 /* TEXT */),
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
      _cache[11] || (_cache[11] = _createElementVNode("footer", null, "Perfil de consulta", -1 /* CACHED */))
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["usuario", "sair-desabilitado"]))
}
}

}
componente.__scopeId="data-v-77fbb217"
export default componente
