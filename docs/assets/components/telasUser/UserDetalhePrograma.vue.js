import { createElementVNode as _createElementVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, toDisplayString as _toDisplayString, createVNode as _createVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, unref as _unref, Fragment as _Fragment, renderList as _renderList, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  key: 0,
  class: "painel estado app-card"
}
const _hoisted_2 = {
  key: 1,
  class: "painel estado app-card app-feedback app-feedback--erro"
}
const _hoisted_3 = {
  class: "mensagem-erro",
  role: "alert"
}
const _hoisted_4 = {
  key: 2,
  class: "painel estado app-card"
}
const _hoisted_5 = { class: "metadados" }
const _hoisted_6 = { key: 0 }
const _hoisted_7 = ["datetime"]
const _hoisted_8 = ["datetime"]
const _hoisted_9 = { class: "visao-geral" }
const _hoisted_10 = {
  class: "painel app-card",
  "aria-labelledby": "titulo-sobre-programa"
}
const _hoisted_11 = {
  key: 0,
  class: "descricao-detalhe"
}
const _hoisted_12 = {
  key: 1,
  class: "responsaveis"
}
const _hoisted_13 = {
  class: "painel resumo app-card",
  "aria-labelledby": "titulo-resumo-projetos"
}
const _hoisted_14 = { class: "indicador-total" }
const _hoisted_15 = { key: 0 }
const _hoisted_16 = {
  class: "painel painel-tabela lista app-card",
  "aria-labelledby": "titulo-projetos-programa"
}
const _hoisted_17 = { class: "secao" }
const _hoisted_18 = { id: "titulo-projetos-programa" }
const _hoisted_19 = { class: "projetos" }
const _hoisted_20 = { scope: "row" }
const _hoisted_21 = ["datetime"]
const _hoisted_22 = {
  key: 1,
  "aria-label": "Sem previsão"
}
const _hoisted_23 = { class: "detalhes" }
const _hoisted_24 = {
  class: "painel painel-tabela lista app-card",
  "aria-labelledby": "titulo-participantes-programa"
}
const _hoisted_25 = { class: "participantes" }
const _hoisted_26 = { scope: "row" }
const _hoisted_27 = ["datetime"]
const _hoisted_28 = { key: 1 }

import AppTable from '../comum/AppTable.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import LinkConsulta from '../comum/LinkConsulta.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import { formatarData } from '../../utils/formatarData.js'
import { obterDetalhePrograma } from '../../services/detalhePrograma.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#programa-user'

const componente = {
  __name: 'UserDetalhePrograma',
  setup(__props) {

const secaoProgramas = { titulo: 'Programas', href: '#programas-user' }
const situacoes = {
  em_andamento: ['Em andamento', 'em andamento', 'em andamento'],
  planejado: ['Planejamento', 'planejado', 'planejados'],
  concluido: ['Concluído', 'concluído', 'concluídos'],
  suspenso: ['Suspenso', 'suspenso', 'suspensos'],
  cancelado: ['Cancelado', 'cancelado', 'cancelados']
}
const situacoesParticipacao = { ativa: 'Ativa', suspensa: 'Suspensa', desligada: 'Desligada' }

function lerId() {
  const [tela, id, ...resto] = window.location.hash.split('?')[0].split('/')
  return tela === rota && !resto.length && /^[1-9]\d{0,18}$/.test(id || '') &&
    BigInt(id) <= 9223372036854775807n ? id : ''
}

const auth = useAuth()
const usuario = ref(null)
const idPrograma = ref(lerId())
const detalhe = shallowRef(null)
const carregando = ref(true)
const erro = ref(null)
const saindo = ref(false)
let requisicaoAtual = 0

const programa = computed(() => detalhe.value?.programa)
const projetos = computed(() => detalhe.value?.projetos || [])
const resumoProjetos = computed(() => {
  const contagens = new Map()
  for (const projeto of projetos.value) {
    const status = projeto.statusProjeto
    contagens.set(status, (contagens.get(status) || 0) + 1)
  }
  return Object.entries(situacoes).flatMap(([status, [, singular, plural]]) => {
    const total = contagens.get(status)
    return total ? [`${total} ${total === 1 ? singular : plural}`] : []
  }).join(' · ')
})
function lidarComErro(falha, tentar) {
  if (falha.status === 401) {
    window.location.replace('#login-user')
    return
  }
  const mensagem = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
  erro.value = { mensagem, tentar }
}

async function carregar() {
  const requisicao = ++requisicaoAtual
  const id = idPrograma.value
  carregando.value = true
  erro.value = null
  detalhe.value = null
  try {
    if (!usuario.value) {
      const sessao = await auth.verificarSessaoUsuario()
      if (requisicao !== requisicaoAtual) return
      usuario.value = sessao.usuario
    }
    if (!id) return
    const dados = await obterDetalhePrograma(id)
    if (requisicao === requisicaoAtual) detalhe.value = dados
  } catch (falha) {
    if (requisicao === requisicaoAtual) lidarComErro(falha, carregar)
  } finally {
    if (requisicao === requisicaoAtual) carregando.value = false
  }
}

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

function sincronizarHash() {
  if (window.location.hash.split(/[/?]/, 1)[0] !== rota) return
  idPrograma.value = lerId()
}

watch(idPrograma, carregar)
onMounted(() => {
  window.addEventListener('hashchange', sincronizarHash)
  carregar()
})
onUnmounted(() => {
  requisicaoAtual++
  window.removeEventListener('hashchange', sincronizarHash)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(PortalConsulta, {
    class: "consulta-detalhe",
    titulo: programa.value?.nomePrograma || 'Detalhe de programa',
    "secao-anterior": secaoProgramas,
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    "atualizado-em": detalhe.value?.ultimaAtualizacao?.dataAtualizacao ?? '',
    onSair: sair
  }, {
    default: _withCtx(() => [
      (carregando.value)
        ? (_openBlock(), _createElementBlock("div", _hoisted_1, [...(_cache[1] || (_cache[1] = [
            _createElementVNode("p", { role: "status" }, "Carregando programa…", -1 /* CACHED */)
          ]))]))
        : (erro.value)
          ? (_openBlock(), _createElementBlock("div", _hoisted_2, [
              _createElementVNode("p", _hoisted_3, _toDisplayString(erro.value.mensagem), 1 /* TEXT */),
              _createElementVNode("button", {
                class: "acao app-button app-button--texto",
                type: "button",
                onClick: _cache[0] || (_cache[0] = $event => (erro.value.tentar()))
              }, "Tentar de novo")
            ]))
          : (!programa.value)
            ? (_openBlock(), _createElementBlock("div", _hoisted_4, [
                _createVNode(EmptyState, { mensagem: "Programa não encontrado." })
              ]))
            : (_openBlock(), _createElementBlock(_Fragment, { key: 3 }, [
                _createElementVNode("div", _hoisted_5, [
                  _createElementVNode("span", null, "Programa · ID " + _toDisplayString(programa.value.idPrograma), 1 /* TEXT */),
                  _createVNode(StatusChip, {
                    indicador: "",
                    class: "situacao",
                    situacao: programa.value.statusPrograma
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(_toDisplayString(situacoes[programa.value.statusPrograma][0]), 1 /* TEXT */)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["situacao"]),
                  (programa.value.dataInicio || programa.value.dataFimPrevista)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_6, [
                        (programa.value.dataInicio)
                          ? (_openBlock(), _createElementBlock("time", {
                              key: 0,
                              datetime: programa.value.dataInicio.slice(0, 10)
                            }, _toDisplayString(_unref(formatarData)(programa.value.dataInicio.slice(0, 10))), 9 /* TEXT, PROPS */, _hoisted_7))
                          : _createCommentVNode("v-if", true),
                        (programa.value.dataInicio && programa.value.dataFimPrevista)
                          ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                              _createTextVNode(" a ")
                            ], 64 /* STABLE_FRAGMENT */))
                          : _createCommentVNode("v-if", true),
                        (programa.value.dataFimPrevista)
                          ? (_openBlock(), _createElementBlock("time", {
                              key: 2,
                              datetime: programa.value.dataFimPrevista.slice(0, 10)
                            }, _toDisplayString(_unref(formatarData)(programa.value.dataFimPrevista.slice(0, 10))), 9 /* TEXT, PROPS */, _hoisted_8))
                          : _createCommentVNode("v-if", true)
                      ]))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_9, [
                  _createElementVNode("section", _hoisted_10, [
                    _cache[2] || (_cache[2] = _createElementVNode("h2", { id: "titulo-sobre-programa" }, "Sobre o programa", -1 /* CACHED */)),
                    (programa.value.descricao)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_11, _toDisplayString(programa.value.descricao), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    (detalhe.value.responsaveis.length)
                      ? (_openBlock(), _createElementBlock("ul", _hoisted_12, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(detalhe.value.responsaveis, (responsavel) => {
                            return (_openBlock(), _createElementBlock("li", {
                              key: responsavel.idResponsabilidade
                            }, [
                              _createTextVNode(" Responsável: " + _toDisplayString(responsavel.nomeUsuario), 1 /* TEXT */),
                              (responsavel.funcao)
                                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                    _createTextVNode(" · " + _toDisplayString(responsavel.funcao), 1 /* TEXT */)
                                  ], 64 /* STABLE_FRAGMENT */))
                                : _createCommentVNode("v-if", true)
                            ]))
                          }), 128 /* KEYED_FRAGMENT */))
                        ]))
                      : (_openBlock(), _createBlock(EmptyState, {
                          key: 2,
                          mensagem: "Nenhum responsável vinculado."
                        }))
                  ]),
                  _createElementVNode("section", _hoisted_13, [
                    _cache[3] || (_cache[3] = _createElementVNode("h2", { id: "titulo-resumo-projetos" }, "Projetos vinculados", -1 /* CACHED */)),
                    _createElementVNode("strong", _hoisted_14, _toDisplayString(projetos.value.length), 1 /* TEXT */),
                    (resumoProjetos.value)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_15, _toDisplayString(resumoProjetos.value), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ])
                ]),
                _createElementVNode("section", _hoisted_16, [
                  _createElementVNode("header", _hoisted_17, [
                    _createElementVNode("h2", _hoisted_18, "Projetos vinculados · " + _toDisplayString(projetos.value.length), 1 /* TEXT */)
                  ]),
                  (!projetos.value.length)
                    ? (_openBlock(), _createBlock(EmptyState, {
                        key: 0,
                        mensagem: "Nenhum projeto vinculado."
                      }))
                    : (_openBlock(), _createBlock(AppTable, {
                        key: 1,
                        class: "rolagem",
                        role: "region",
                        "aria-label": "Tabela de projetos vinculados",
                        tabindex: "0"
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("table", _hoisted_19, [
                            _cache[4] || (_cache[4] = _createElementVNode("thead", null, [
                              _createElementVNode("tr", null, [
                                _createElementVNode("th", { scope: "col" }, "Projeto"),
                                _createElementVNode("th", { scope: "col" }, "Situação"),
                                _createElementVNode("th", { scope: "col" }, "Fim previsto"),
                                _createElementVNode("th", {
                                  scope: "col",
                                  class: "detalhes"
                                })
                              ])
                            ], -1 /* CACHED */)),
                            _createElementVNode("tbody", null, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetos.value, (projeto) => {
                                return (_openBlock(), _createElementBlock("tr", {
                                  key: projeto.idProjeto
                                }, [
                                  _createElementVNode("th", _hoisted_20, _toDisplayString(projeto.nomeProjeto), 1 /* TEXT */),
                                  _createElementVNode("td", null, [
                                    _createVNode(StatusChip, {
                                      indicador: "",
                                      class: "situacao",
                                      situacao: projeto.statusProjeto
                                    }, {
                                      default: _withCtx(() => [
                                        _createTextVNode(_toDisplayString(situacoes[projeto.statusProjeto][0]), 1 /* TEXT */)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
                                  ]),
                                  _createElementVNode("td", null, [
                                    (projeto.dataFimPrevista)
                                      ? (_openBlock(), _createElementBlock("time", {
                                          key: 0,
                                          datetime: projeto.dataFimPrevista.slice(0, 10)
                                        }, _toDisplayString(_unref(formatarData)(projeto.dataFimPrevista, 'mesAno')), 9 /* TEXT, PROPS */, _hoisted_21))
                                      : (_openBlock(), _createElementBlock("span", _hoisted_22, "—"))
                                  ]),
                                  _createElementVNode("td", _hoisted_23, [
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
                      }))
                ]),
                _createElementVNode("section", _hoisted_24, [
                  _cache[7] || (_cache[7] = _createElementVNode("header", { class: "secao" }, [
                    _createElementVNode("h2", { id: "titulo-participantes-programa" }, "Participantes do programa")
                  ], -1 /* CACHED */)),
                  (!detalhe.value.participacoes.length)
                    ? (_openBlock(), _createBlock(EmptyState, {
                        key: 0,
                        mensagem: "Nenhum participante vinculado."
                      }))
                    : (_openBlock(), _createBlock(AppTable, {
                        key: 1,
                        class: "rolagem",
                        role: "region",
                        "aria-label": "Tabela de participantes do programa",
                        tabindex: "0"
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("table", _hoisted_25, [
                            _cache[6] || (_cache[6] = _createElementVNode("thead", null, [
                              _createElementVNode("tr", null, [
                                _createElementVNode("th", { scope: "col" }, "Participante"),
                                _createElementVNode("th", { scope: "col" }, "Vínculo"),
                                _createElementVNode("th", { scope: "col" }, "Ingresso"),
                                _createElementVNode("th", { scope: "col" }, "Situação")
                              ])
                            ], -1 /* CACHED */)),
                            _createElementVNode("tbody", null, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(detalhe.value.participacoes, (item) => {
                                return (_openBlock(), _createElementBlock("tr", {
                                  key: item.idParticipacao
                                }, [
                                  _createElementVNode("th", _hoisted_26, _toDisplayString([item.nomeParticipante, item.sobrenomeParticipante].filter(Boolean).join(' ') || '—'), 1 /* TEXT */),
                                  _cache[5] || (_cache[5] = _createElementVNode("td", null, "Participante do programa", -1 /* CACHED */)),
                                  _createElementVNode("td", null, [
                                    (item.dataIngresso)
                                      ? (_openBlock(), _createElementBlock("time", {
                                          key: 0,
                                          datetime: item.dataIngresso.slice(0, 10)
                                        }, _toDisplayString(_unref(formatarData)(item.dataIngresso.slice(0, 10))), 9 /* TEXT, PROPS */, _hoisted_27))
                                      : (_openBlock(), _createElementBlock("span", _hoisted_28, "—"))
                                  ]),
                                  _createElementVNode("td", null, _toDisplayString(situacoesParticipacao[item.statusParticipacao]), 1 /* TEXT */)
                                ]))
                              }), 128 /* KEYED_FRAGMENT */))
                            ])
                          ])
                        ]),
                        _: 1 /* STABLE */
                      }))
                ]),
                _cache[8] || (_cache[8] = _createElementVNode("footer", null, "Perfil de consulta", -1 /* CACHED */))
              ], 64 /* STABLE_FRAGMENT */))
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["titulo", "usuario", "sair-desabilitado", "atualizado-em"]))
}
}

}
componente.__scopeId="data-v-2893c8d3"
export default componente
