import { createElementVNode as _createElementVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, toDisplayString as _toDisplayString, createVNode as _createVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, renderList as _renderList, Fragment as _Fragment, createBlock as _createBlock, unref as _unref } from "../../vendor/vue.js"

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
const _hoisted_7 = { key: 1 }
const _hoisted_8 = { class: "visao-geral" }
const _hoisted_9 = {
  class: "painel app-card",
  "aria-labelledby": "titulo-sobre-projeto"
}
const _hoisted_10 = {
  key: 0,
  class: "descricao-detalhe"
}
const _hoisted_11 = {
  key: 1,
  class: "responsaveis"
}
const _hoisted_12 = {
  class: "painel resumo app-card",
  "aria-labelledby": "titulo-progresso-projeto"
}
const _hoisted_13 = { class: "resumo-cabecalho" }
const _hoisted_14 = { class: "indicador-total" }
const _hoisted_15 = {
  key: 0,
  class: "metas"
}
const _hoisted_16 = {
  class: "painel painel-tabela lista app-card",
  "aria-labelledby": "titulo-cronograma-projeto"
}
const _hoisted_17 = { class: "secao" }
const _hoisted_18 = { id: "titulo-cronograma-projeto" }
const _hoisted_19 = { class: "atividades tabela-atividades" }
const _hoisted_20 = { scope: "row" }
const _hoisted_21 = ["datetime"]
const _hoisted_22 = {
  key: 1,
  "aria-label": "Sem prazo"
}
const _hoisted_23 = {
  class: "painel painel-tabela lista app-card",
  "aria-labelledby": "titulo-participantes-projeto"
}
const _hoisted_24 = { class: "participantes" }
const _hoisted_25 = { scope: "row" }
const _hoisted_26 = ["datetime"]
const _hoisted_27 = { key: 1 }

import AppProgress from '../comum/AppProgress.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import { formatarData } from '../../utils/formatarData.js'
import { obterDetalheProjeto } from '../../services/detalheProjeto.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#projeto-user'

const componente = {
  __name: 'UserDetalheProjeto',
  setup(__props) {

const secaoProjetos = { titulo: 'Projetos', href: '#projetos-user' }
const situacoes = {
  planejado: 'Planejamento', em_andamento: 'Em andamento', concluido: 'Concluído',
  suspenso: 'Suspenso', cancelado: 'Cancelado'
}
const situacoesAtividade = {
  a_fazer: 'Planejada', em_andamento: 'Em andamento', concluida: 'Concluída',
  bloqueada: 'Bloqueada', cancelada: 'Cancelada'
}
const situacoesParticipacao = { ativa: 'Ativa', suspensa: 'Suspensa', desligada: 'Desligada' }
const atividadesEmAberto = new Set(['a_fazer', 'em_andamento', 'bloqueada'])
const formatoDia = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', timeZone: 'UTC' })
const formatoNumero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })

function lerId() {
  const [tela, id = '', ...resto] = window.location.hash.split('?')[0].split('/')
  const digitos = id.replace(/^0+/, '')
  return tela === rota && !resto.length && /^[1-9]\d{0,18}$/.test(digitos) &&
    BigInt(digitos) <= 9223372036854775807n ? digitos : ''
}

const auth = useAuth()
const usuario = ref(null)
const idProjeto = ref(lerId())
const detalhe = shallowRef(null)
const carregando = ref(true)
const erro = ref(null)
const saindo = ref(false)
let requisicaoAtual = 0

const projeto = computed(() => detalhe.value?.projeto)
const atividades = computed(() => projeto.value?.atividades || [])
const atividadesOrdenadas = computed(() => {
  const abertas = atividades.value.filter(item => atividadesEmAberto.has(item.statusAtividade))
  const fechadas = atividades.value.filter(item => !atividadesEmAberto.has(item.statusAtividade))
  return abertas.concat(fechadas)
})
const participantes = computed(() => projeto.value?.participantes || [])
const responsaveis = computed(() => projeto.value?.responsaveis || [])
const totalAtividades = computed(() => projeto.value?.totalAtividades ?? atividades.value.length)
const concluidas = computed(() => projeto.value?.atividadesConcluidas ??
  atividades.value.filter(item => item.statusAtividade === 'concluida').length
)
const progresso = computed(() => totalAtividades.value ? Math.round(concluidas.value * 100 / totalAtividades.value) : 0)
const resumoMetas = computed(() => (detalhe.value?.metas || [])
  .filter(item => item.valorAlcancado != null && item.valorPrevisto != null)
  .map(item => {
    const valores = `${formatoNumero.format(item.valorAlcancado)}/${formatoNumero.format(item.valorPrevisto)}`
    return [valores, item.unidadeMedida || item.indicador || item.descricao].filter(Boolean).join(' ')
  }).join(' · '))
const periodo = computed(() => {
  const { dataInicio, dataFimPrevista } = projeto.value || {}
  if (!dataInicio || !dataFimPrevista) {
    return dataInicio || dataFimPrevista ? formatarPrazo(dataInicio || dataFimPrevista) : ''
  }
  const mesmoAno = dataInicio.slice(0, 4) === dataFimPrevista.slice(0, 4)
  return `${formatarPrazo(dataInicio, !mesmoAno)} a ${formatarPrazo(dataFimPrevista)}`
})
function formatarPrazo(data, incluirAno = true) {
  const dia = data.slice(0, 10)
  if (incluirAno) return formatarData(dia)
  return formatoDia.formatToParts(new Date(dia + 'T00:00:00Z'))
    .filter(parte => parte.type !== 'literal').map(parte => parte.value).join(' ')
}

function nomeCompleto(pessoa) {
  return [pessoa.nome, pessoa.sobrenome].filter(Boolean).join(' ')
}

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
  const id = idProjeto.value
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
    const dados = await obterDetalheProjeto(id)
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
  if (window.location.hash.split(/[/?]/, 1)[0] === rota) idProjeto.value = lerId()
}

watch(idProjeto, carregar)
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
    titulo: projeto.value?.nomeProjeto || 'Detalhe de projeto',
    "secao-anterior": secaoProjetos,
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    "atualizado-em": projeto.value?.ultimaAtualizacao?.dataAtualizacao ?? '',
    onSair: sair
  }, {
    default: _withCtx(() => [
      (carregando.value)
        ? (_openBlock(), _createElementBlock("div", _hoisted_1, [...(_cache[1] || (_cache[1] = [
            _createElementVNode("p", { role: "status" }, "Carregando projeto…", -1 /* CACHED */)
          ]))]))
        : (erro.value)
          ? (_openBlock(), _createElementBlock("div", _hoisted_2, [
              _createElementVNode("p", _hoisted_3, _toDisplayString(erro.value.mensagem), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "acao app-button app-button--texto",
                onClick: _cache[0] || (_cache[0] = $event => (erro.value.tentar()))
              }, "Tentar de novo")
            ]))
          : (!projeto.value)
            ? (_openBlock(), _createElementBlock("div", _hoisted_4, [
                _createVNode(EmptyState, { mensagem: "Projeto não encontrado." })
              ]))
            : (_openBlock(), _createElementBlock(_Fragment, { key: 3 }, [
                _createElementVNode("div", _hoisted_5, [
                  _createElementVNode("span", null, "Projeto · ID " + _toDisplayString(projeto.value.idProjeto), 1 /* TEXT */),
                  _createVNode(StatusChip, {
                    indicador: "",
                    class: "situacao",
                    situacao: projeto.value.statusProjeto
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(_toDisplayString(situacoes[projeto.value.statusProjeto]), 1 /* TEXT */)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["situacao"]),
                  (projeto.value.nomePrograma)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_6, "Programa: " + _toDisplayString(projeto.value.nomePrograma), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  (periodo.value)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_7, _toDisplayString(periodo.value), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_8, [
                  _createElementVNode("section", _hoisted_9, [
                    _cache[2] || (_cache[2] = _createElementVNode("h2", { id: "titulo-sobre-projeto" }, "Sobre o projeto", -1 /* CACHED */)),
                    (projeto.value.descricao)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_10, _toDisplayString(projeto.value.descricao), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    (responsaveis.value.length)
                      ? (_openBlock(), _createElementBlock("ul", _hoisted_11, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(responsaveis.value, (responsavel, indice) => {
                            return (_openBlock(), _createElementBlock("li", { key: indice }, [
                              _createTextVNode(" Responsável: " + _toDisplayString(nomeCompleto(responsavel)), 1 /* TEXT */),
                              (responsavel.funcao)
                                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                    _createTextVNode(" · " + _toDisplayString(responsavel.funcao), 1 /* TEXT */)
                                  ], 64 /* STABLE_FRAGMENT */))
                                : _createCommentVNode("v-if", true)
                            ]))
                          }), 128 /* KEYED_FRAGMENT */))
                        ]))
                      : _createCommentVNode("v-if", true),
                    (!projeto.value.descricao && !responsaveis.value.length)
                      ? (_openBlock(), _createBlock(EmptyState, {
                          key: 2,
                          mensagem: "Nenhuma informação adicional cadastrada."
                        }))
                      : _createCommentVNode("v-if", true)
                  ]),
                  _createElementVNode("section", _hoisted_12, [
                    _createElementVNode("div", _hoisted_13, [
                      _cache[3] || (_cache[3] = _createElementVNode("h2", { id: "titulo-progresso-projeto" }, "Atividades concluídas", -1 /* CACHED */)),
                      _createElementVNode("strong", _hoisted_14, _toDisplayString(progresso.value) + "%", 1 /* TEXT */)
                    ]),
                    _createVNode(AppProgress, {
                      class: "barra-progresso",
                      valor: progresso.value,
                      "aria-labelledby": "titulo-progresso-projeto"
                    }, null, 8 /* PROPS */, ["valor"]),
                    _createElementVNode("p", null, _toDisplayString(concluidas.value) + " de " + _toDisplayString(totalAtividades.value) + " atividades concluídas", 1 /* TEXT */),
                    (resumoMetas.value)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_15, "Metas: " + _toDisplayString(resumoMetas.value), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ])
                ]),
                _createElementVNode("section", _hoisted_16, [
                  _createElementVNode("header", _hoisted_17, [
                    _createElementVNode("h2", _hoisted_18, "Cronograma e atividades · " + _toDisplayString(atividades.value.length), 1 /* TEXT */)
                  ]),
                  (!atividades.value.length)
                    ? (_openBlock(), _createBlock(EmptyState, {
                        key: 0,
                        mensagem: "Nenhuma atividade vinculada."
                      }))
                    : (_openBlock(), _createBlock(AppTable, {
                        key: 1,
                        class: "rolagem",
                        role: "region",
                        "aria-label": "Tabela do cronograma de atividades",
                        tabindex: "0"
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("table", _hoisted_19, [
                            _cache[4] || (_cache[4] = _createElementVNode("thead", null, [
                              _createElementVNode("tr", null, [
                                _createElementVNode("th", { scope: "col" }, "Atividade"),
                                _createElementVNode("th", { scope: "col" }, "Responsável"),
                                _createElementVNode("th", { scope: "col" }, "Prazo"),
                                _createElementVNode("th", { scope: "col" }, "Situação")
                              ])
                            ], -1 /* CACHED */)),
                            _createElementVNode("tbody", null, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(atividadesOrdenadas.value, (atividade) => {
                                return (_openBlock(), _createElementBlock("tr", {
                                  key: atividade.idAtividade
                                }, [
                                  _createElementVNode("th", _hoisted_20, _toDisplayString(atividade.titulo), 1 /* TEXT */),
                                  _createElementVNode("td", null, _toDisplayString(atividade.nomeResponsavel || '—'), 1 /* TEXT */),
                                  _createElementVNode("td", null, [
                                    (atividade.dataFimPrevista)
                                      ? (_openBlock(), _createElementBlock("time", {
                                          key: 0,
                                          datetime: atividade.dataFimPrevista.slice(0, 10)
                                        }, _toDisplayString(formatarPrazo(atividade.dataFimPrevista)), 9 /* TEXT, PROPS */, _hoisted_21))
                                      : (_openBlock(), _createElementBlock("span", _hoisted_22, "—"))
                                  ]),
                                  _createElementVNode("td", null, [
                                    _createVNode(StatusChip, {
                                      indicador: "",
                                      class: "situacao",
                                      situacao: atividade.statusAtividade
                                    }, {
                                      default: _withCtx(() => [
                                        _createTextVNode(_toDisplayString(situacoesAtividade[atividade.statusAtividade]), 1 /* TEXT */)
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
                      }))
                ]),
                _createElementVNode("section", _hoisted_23, [
                  _cache[7] || (_cache[7] = _createElementVNode("header", { class: "secao" }, [
                    _createElementVNode("h2", { id: "titulo-participantes-projeto" }, "Participantes do projeto")
                  ], -1 /* CACHED */)),
                  (!participantes.value.length)
                    ? (_openBlock(), _createBlock(EmptyState, {
                        key: 0,
                        mensagem: "Nenhum participante vinculado."
                      }))
                    : (_openBlock(), _createBlock(AppTable, {
                        key: 1,
                        class: "rolagem",
                        role: "region",
                        "aria-label": "Tabela de participantes do projeto",
                        tabindex: "0"
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("table", _hoisted_24, [
                            _cache[6] || (_cache[6] = _createElementVNode("thead", null, [
                              _createElementVNode("tr", null, [
                                _createElementVNode("th", { scope: "col" }, "Participante"),
                                _createElementVNode("th", { scope: "col" }, "Vínculo"),
                                _createElementVNode("th", { scope: "col" }, "Ingresso"),
                                _createElementVNode("th", { scope: "col" }, "Situação")
                              ])
                            ], -1 /* CACHED */)),
                            _createElementVNode("tbody", null, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(participantes.value, (item) => {
                                return (_openBlock(), _createElementBlock("tr", {
                                  key: item.idParticipacao
                                }, [
                                  _createElementVNode("th", _hoisted_25, _toDisplayString(nomeCompleto(item)), 1 /* TEXT */),
                                  _cache[5] || (_cache[5] = _createElementVNode("td", null, "Participante do projeto", -1 /* CACHED */)),
                                  _createElementVNode("td", null, [
                                    (item.dataIngresso)
                                      ? (_openBlock(), _createElementBlock("time", {
                                          key: 0,
                                          datetime: item.dataIngresso.slice(0, 10)
                                        }, _toDisplayString(_unref(formatarData)(item.dataIngresso.slice(0, 10))), 9 /* TEXT, PROPS */, _hoisted_26))
                                      : (_openBlock(), _createElementBlock("span", _hoisted_27, "—"))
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
componente.__scopeId="data-v-26027cf1"
export default componente
