import { createElementVNode as _createElementVNode, createVNode as _createVNode, toDisplayString as _toDisplayString, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, renderList as _renderList, Fragment as _Fragment, unref as _unref, createTextVNode as _createTextVNode, withCtx as _withCtx, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  class: "painel filtros filtros-lista app-card",
  role: "search",
  "aria-label": "Buscar atividades"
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
const _hoisted_12 = ["aria-labelledby", "aria-label"]
const _hoisted_13 = {
  key: 0,
  class: "secao"
}
const _hoisted_14 = { id: "titulo-atividades-projeto" }
const _hoisted_15 = {
  key: 2,
  class: "mensagem app-feedback app-feedback--erro"
}
const _hoisted_16 = { role: "alert" }
const _hoisted_17 = { class: "tabela-atividades" }
const _hoisted_18 = { scope: "row" }
const _hoisted_19 = { class: "prazo" }
const _hoisted_20 = ["datetime"]
const _hoisted_21 = {
  key: 1,
  "aria-label": "Sem prazo"
}
const _hoisted_22 = { role: "status" }
const _hoisted_23 = { "aria-live": "polite" }
const _hoisted_24 = { key: 0 }
const _hoisted_25 = { role: "alert" }

import FeedbackState from '../comum/FeedbackState.vue.js'
import { useRolagemConsulta } from './useRolagemConsulta.js'
import AppTable from '../comum/AppTable.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, onUnmounted, ref, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import IconeConsulta from '../comum/IconeConsulta.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'
import { formatarData } from '../../utils/formatarData.js'
import { idValido } from '../../utils/validarFiltros.js'
import { listarAtividades, listarProjetosParaFiltro } from '../../services/atividades.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#atividades-user'

const componente = {
  __name: 'UserListaAtividades',
  setup(__props) {

const camposFiltro = ['busca', 'idProjeto', 'statusAtividade']
const situacoes = {
  a_fazer: 'Planejada',
  em_andamento: 'Em andamento',
  concluida: 'Concluída',
  bloqueada: 'Bloqueada',
  cancelada: 'Cancelada'
}

function lerQuery() {
  const query = new URLSearchParams(window.location.hash.split('?')[1])
  const idProjeto = query.get('idProjeto') || ''
  const status = query.get('statusAtividade')
  return {
    busca: query.get('busca')?.trim() || '',
    idProjeto: idValido(idProjeto) ? idProjeto : '',
    statusAtividade: Object.hasOwn(situacoes, status) ? status : '',
    ordenacao: query.get('ordenacao') === 'titulo' ? 'titulo' : ''
  }
}

const auth = useAuth()
const usuario = ref(null)
const filtros = ref(lerQuery())
const buscaDigitada = ref(filtros.value.busca)
const projetos = ref(null)
const projetoSelecionado = computed(() =>
  projetos.value?.find(projeto => String(projeto.idProjeto) === filtros.value.idProjeto)
)
const saindo = ref(false)
const temFiltros = computed(() => camposFiltro.some(campo => filtros.value[campo]))
let tempoBusca

function atualizarQuery(alteracoes) {
  const proximosFiltros = { ...filtros.value, ...alteracoes }
  const query = new URLSearchParams()
  for (const campo of [...camposFiltro, 'ordenacao']) {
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
  atualizarQuery({ ...Object.fromEntries(camposFiltro.map(campo => [campo, ''])) })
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
    listarAtividades({ ...filtrosConsultados, pagina, limite, signal }),
    projetos.value ?? listarProjetosParaFiltro({ signal })
  ])
  signal.throwIfAborted()
  projetos.value = opcoes
  return lista
}, 'idAtividade')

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
    titulo: "Atividades",
    descricao: "Acompanhe as ações, os responsáveis e os prazos dos projetos.",
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    onSair: sair
  }, {
    default: _withCtx(() => [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("div", _hoisted_2, [
          _cache[4] || (_cache[4] = _createElementVNode("label", { for: "busca-atividades" }, "Buscar atividades", -1 /* CACHED */)),
          _createVNode(SearchInput, {
            class: "busca-consulta",
            id: "busca-atividades",
            type: "search",
            placeholder: "Buscar por título da atividade",
            "model-value": buscaDigitada.value,
            disabled: projetos.value === null,
            onInput: agendarBusca
          }, null, 8 /* PROPS */, ["model-value", "disabled"])
        ]),
        _createElementVNode("div", _hoisted_3, [
          _cache[6] || (_cache[6] = _createElementVNode("label", { for: "projeto-atividades" }, "Projeto", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("select", {
              id: "projeto-atividades",
              value: filtros.value.idProjeto,
              disabled: projetos.value === null,
              onChange: _cache[0] || (_cache[0] = $event => (atualizarQuery({ idProjeto: $event.target.value })))
            }, [
              _cache[5] || (_cache[5] = _createElementVNode("option", { value: "" }, "Todos os projetos", -1 /* CACHED */)),
              (filtros.value.idProjeto && !projetoSelecionado.value)
                ? (_openBlock(), _createElementBlock("option", {
                    key: 0,
                    value: filtros.value.idProjeto
                  }, " Projeto " + _toDisplayString(filtros.value.idProjeto), 9 /* TEXT, PROPS */, _hoisted_6))
                : _createCommentVNode("v-if", true),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetos.value, (projeto) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: projeto.idProjeto,
                  value: String(projeto.idProjeto)
                }, _toDisplayString(projeto.nomeProjeto), 9 /* TEXT, PROPS */, _hoisted_7))
              }), 128 /* KEYED_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_5),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ]),
        _createElementVNode("div", _hoisted_8, [
          _cache[8] || (_cache[8] = _createElementVNode("label", { for: "situacao-atividades" }, "Situação", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_9, [
            _createElementVNode("select", {
              id: "situacao-atividades",
              value: filtros.value.statusAtividade,
              disabled: projetos.value === null,
              onChange: _cache[1] || (_cache[1] = $event => (atualizarQuery({ statusAtividade: $event.target.value })))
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
      _createElementVNode("section", {
        class: "painel painel-tabela resultados app-card",
        "aria-labelledby": projetoSelecionado.value ? 'titulo-atividades-projeto' : undefined,
        "aria-label": projetoSelecionado.value ? undefined : 'Atividades'
      }, [
        (projetoSelecionado.value)
          ? (_openBlock(), _createElementBlock("header", _hoisted_13, [
              _createElementVNode("h2", _hoisted_14, "Atividades do projeto · " + _toDisplayString(projetoSelecionado.value.nomeProjeto), 1 /* TEXT */)
            ]))
          : _createCommentVNode("v-if", true),
        (_unref(carregando))
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 1,
              tag: "p",
              tipo: "carregando",
              class: "mensagem"
            }, {
              default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                _createTextVNode("Carregando atividades…", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            }))
          : (_unref(erro))
            ? (_openBlock(), _createElementBlock("div", _hoisted_15, [
                _createElementVNode("p", _hoisted_16, _toDisplayString(_unref(erro).mensagem), 1 /* TEXT */),
                _createElementVNode("button", {
                  class: "acao app-button app-button--texto",
                  type: "button",
                  onClick: _cache[2] || (_cache[2] = $event => (_unref(erro).tentar()))
                }, "Tentar de novo")
              ]))
            : (_openBlock(), _createElementBlock(_Fragment, { key: 3 }, [
                _createVNode(AppTable, {
                  class: "rolagem",
                  role: "region",
                  "aria-label": "Tabela de atividades",
                  tabindex: "0"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("table", _hoisted_17, [
                      _cache[10] || (_cache[10] = _createElementVNode("thead", null, [
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", { scope: "col" }, "Atividade"),
                          _createElementVNode("th", { scope: "col" }, "Responsável"),
                          _createElementVNode("th", { scope: "col" }, "Prazo"),
                          _createElementVNode("th", { scope: "col" }, "Situação")
                        ])
                      ], -1 /* CACHED */)),
                      _createElementVNode("tbody", null, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_unref(dados), (atividade) => {
                          return (_openBlock(), _createElementBlock("tr", {
                            key: atividade.idAtividade
                          }, [
                            _createElementVNode("th", _hoisted_18, _toDisplayString(atividade.titulo), 1 /* TEXT */),
                            _createElementVNode("td", null, _toDisplayString(atividade.nomeResponsavel || '—'), 1 /* TEXT */),
                            _createElementVNode("td", _hoisted_19, [
                              (atividade.dataFimPrevista)
                                ? (_openBlock(), _createElementBlock("time", {
                                    key: 0,
                                    datetime: atividade.dataFimPrevista.slice(0, 10)
                                  }, _toDisplayString(_unref(formatarData)(atividade.dataFimPrevista.slice(0, 10))), 9 /* TEXT, PROPS */, _hoisted_20))
                                : (_openBlock(), _createElementBlock("span", _hoisted_21, "—"))
                            ]),
                            _createElementVNode("td", null, [
                              _createVNode(StatusChip, {
                                indicador: "",
                                class: "situacao",
                                situacao: atividade.statusAtividade
                              }, {
                                default: _withCtx(() => [
                                  _createTextVNode(_toDisplayString(situacoes[atividade.statusAtividade]), 1 /* TEXT */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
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
                      mensagem: "Nenhuma atividade encontrada."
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
                  _createElementVNode("p", _hoisted_22, "Mostrando " + _toDisplayString(_unref(dados).length) + " de " + _toDisplayString(_unref(total)) + " " + _toDisplayString(_unref(total) === 1 ? 'atividade' : 'atividades'), 1 /* TEXT */),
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
      ], 8 /* PROPS */, _hoisted_12),
      _cache[11] || (_cache[11] = _createElementVNode("footer", null, "Perfil de consulta · Datas previstas das atividades", -1 /* CACHED */))
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["usuario", "sair-desabilitado"]))
}
}

}
componente.__scopeId="data-v-71d64257"
export default componente
