import { renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, toDisplayString as _toDisplayString, unref as _unref, createCommentVNode as _createCommentVNode, withCtx as _withCtx, createVNode as _createVNode, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  class: "simbolos",
  "aria-hidden": "true"
}
const _hoisted_2 = ["id"]
const _hoisted_3 = ["d"]
const _hoisted_4 = {
  key: 0,
  class: "atualizado-em"
}
const _hoisted_5 = { class: "boas-vindas" }
const _hoisted_6 = { class: "cartoes" }
const _hoisted_7 = { "aria-hidden": "true" }
const _hoisted_8 = ["href"]
const _hoisted_9 = {
  class: "painel app-card app-card--painel",
  "aria-labelledby": "titulo-projetos-inicio"
}
const _hoisted_10 = { class: "secao" }
const _hoisted_11 = { scope: "row" }
const _hoisted_12 = {
  key: 0,
  class: "progresso"
}
const _hoisted_13 = {
  key: 1,
  "aria-label": "Progresso indisponível"
}
const _hoisted_14 = { class: "detalhes" }
const _hoisted_15 = { key: 0 }

import { computed, onMounted, onUnmounted, ref } from '../../vendor/vue.js'
import AppProgress from '../comum/AppProgress.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import LinkConsulta from '../comum/LinkConsulta.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import { listarAtividades } from '../../services/atividades.js'
import { listarProjetosEmAndamento } from '../../services/projetos.js'
import { useAuth } from '../../stores/auth.js'
import { formatarData } from '../../utils/formatarData.js'


const componente = {
  __name: 'UserInicio',
  setup(__props) {

const icones = {
  programas: 'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  projetos: 'M3 6h6l2 2h10v11H3z',
  'lista-atividades': 'M9 4H6v17h12V4h-3 M9 3h6v4H9z M8 13l2 2 6-6 M8 18h8',
  calendario: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  'shield-check': 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M8.5 11.5l2.5 2.5 4.5-4.5'
}
const rotulos = { planejado: 'Planejamento', em_andamento: 'Em andamento', concluido: 'Concluído', suspenso: 'Suspenso', cancelado: 'Cancelado', a_fazer: 'A fazer', concluida: 'Concluída', bloqueada: 'Bloqueada', cancelada: 'Cancelada' }
const auth = useAuth()
const usuario = ref(null)
const programas = ref(null)
const projetos = ref(null)
const projetosAtivos = ref(null)
const atividades = ref(null)
const consultadoEm = ref('')
const carregando = ref(true)
const erro = ref('')
let ativo = true
async function todas(listar) {
  const itens = []
  for (let pagina = 1; ativo; pagina++) {
    const resposta = await listar({ pagina, limite: 100 })
    if (!Array.isArray(resposta?.dados) || !Number.isInteger(resposta.paginacao?.total)) {
      throw new Error('O servidor retornou uma lista de iniciativas inválida.')
    }
    itens.push(...resposta.dados)
    if (!resposta.dados.length || pagina * 100 >= resposta.paginacao.total) break
  }
  return itens
}
async function carregar() {
  erro.value = ''
  carregando.value = true
  programas.value = null
  projetos.value = null
  projetosAtivos.value = null
  atividades.value = null
  consultadoEm.value = ''
  try {
    const resumo = await auth.verificarSessaoUsuario()
    if (!ativo) return
    if (!Array.isArray(resumo.programas)) {
      throw new Error('O servidor retornou um resumo inválido.')
    }
    usuario.value = resumo.usuario
    programas.value = resumo.programas
    consultadoEm.value = resumo.consultadoEm
    const [resultadoProjetos, resultadoAtividades] = await Promise.allSettled([
      listarProjetosEmAndamento(),
      todas(listarAtividades)
    ])
    if (!ativo) return

    const resultados = [resultadoProjetos, resultadoAtividades]
    if (resultados.some(resultado => resultado.status === 'rejected' && resultado.reason?.status === 401)) {
      window.location.replace('#login-user')
      return
    }
    if (resultadoProjetos.status === 'fulfilled') {
      projetos.value = resultadoProjetos.value.dados
      projetosAtivos.value = resultadoProjetos.value.paginacao.total
    }
    if (resultadoAtividades.status === 'fulfilled') atividades.value = resultadoAtividades.value
    const falhaLista = resultados.find(resultado => resultado.status === 'rejected')
    if (falhaLista) {
      erro.value = falhaLista.reason instanceof TypeError
        ? 'Não foi possível carregar todos os projetos e atividades.'
        : falhaLista.reason.message
    }
  } catch (falha) {
    if (!ativo) return
    if (falha.status === 401) window.location.replace('#login-user')
    else erro.value = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
  }
  finally { carregando.value = false }
}
const saindo = ref(false)
async function sair() {
  if (saindo.value) return
  saindo.value = true
  try {
    await auth.logout()
    if (ativo) window.location.replace('#login-user')
  } catch (falha) {
    if (falha.status === 401) window.location.replace('#login-user')
    else erro.value = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
  } finally {
    saindo.value = false
  }
}
onMounted(carregar)
onUnmounted(() => {
  ativo = false
})
const indicadores = computed(() => [
  { id: 'programas', nome: 'Programas ativos', total: programas.value?.filter(p => p.statusPrograma === 'em_andamento').length, legenda: 'Iniciativas de impacto coletivo' },
  { id: 'projetos', nome: 'Projetos ativos', total: projetosAtivos.value, legenda: 'Entregas que fazem a diferença' },
  { id: 'atividades', nome: 'Atividades ativas', total: atividades.value?.filter(a => ['a_fazer', 'em_andamento'].includes(a.statusAtividade)).length, legenda: 'Ações conectadas aos projetos' }
])
const progresso = computed(() => {
  const mapa = new Map()
  for (const a of atividades.value ?? []) {
    const item = mapa.get(a.idProjeto) || { total: 0, concluidas: 0 }
    item.total++
    if (a.statusAtividade === 'concluida') item.concluidas++
    mapa.set(a.idProjeto, item)
  }
  return new Map([...mapa].map(([id, item]) => [id, Math.round(100 * item.concluidas / item.total)]))
})

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(PortalConsulta, {
    class: "portal",
    titulo: "Painel de iniciativas",
    usuario: usuario.value,
    saindo: saindo.value,
    "sair-desabilitado": saindo.value,
    onSair: sair
  }, {
    cabecalho: _withCtx(({ titulo }) => [
      (_openBlock(), _createElementBlock("svg", _hoisted_1, [
        _createElementVNode("defs", null, [
          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(icones, (d, id) => {
            return _createElementVNode("symbol", {
              id: 'iu-' + id,
              key: id,
              viewBox: "0 0 24 24"
            }, [
              _createElementVNode("path", { d: d }, null, 8 /* PROPS */, _hoisted_3)
            ], 8 /* PROPS */, _hoisted_2)
          }), 64 /* STABLE_FRAGMENT */))
        ])
      ])),
      _createVNode(PageHeading, { class: "cabecalho-pagina contexto" }, {
        default: _withCtx(() => [
          _createElementVNode("div", null, [
            _cache[0] || (_cache[0] = _createElementVNode("nav", {
              class: "app-breadcrumb",
              "aria-label": "Localização"
            }, [
              _createTextVNode("Início"),
              _createElementVNode("span", { "aria-hidden": "true" }, "/"),
              _createTextVNode("Visão geral")
            ], -1 /* CACHED */)),
            _createElementVNode("h1", null, _toDisplayString(titulo), 1 /* TEXT */)
          ]),
          (consultadoEm.value)
            ? (_openBlock(), _createElementBlock("small", _hoisted_4, [
                _cache[1] || (_cache[1] = _createElementVNode("svg", { "aria-hidden": "true" }, [
                  _createElementVNode("use", { href: "#iu-calendario" })
                ], -1 /* CACHED */)),
                _createTextVNode(" Atualizado em " + _toDisplayString(_unref(formatarData)(consultadoEm.value)), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true)
        ]),
        _: 2 /* DYNAMIC */
      }, 1024 /* DYNAMIC_SLOTS */)
    ]),
    default: _withCtx(() => [
      (carregando.value)
        ? (_openBlock(), _createBlock(FeedbackState, {
            key: 0,
            tag: "p",
            tipo: "carregando",
            class: "mensagem"
          }, {
            default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
              _createTextVNode("Carregando iniciativas…", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }))
        : (erro.value && !usuario.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 1,
              tipo: "erro"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value) + " ", 1 /* TEXT */),
                _createElementVNode("button", {
                  class: "app-button app-button--texto",
                  type: "button",
                  onClick: carregar
                }, "Tentar de novo")
              ]),
              _: 1 /* STABLE */
            }))
          : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
              (erro.value)
                ? (_openBlock(), _createBlock(FeedbackState, {
                    key: 0,
                    tipo: "erro"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(_toDisplayString(erro.value) + " ", 1 /* TEXT */),
                      _createElementVNode("button", {
                        class: "app-button app-button--texto",
                        type: "button",
                        onClick: carregar
                      }, "Tentar de novo")
                    ]),
                    _: 1 /* STABLE */
                  }))
                : _createCommentVNode("v-if", true),
              _createElementVNode("section", _hoisted_5, [
                _createElementVNode("div", null, [
                  _createElementVNode("h2", null, "Olá, " + _toDisplayString(usuario.value?.nome), 1 /* TEXT */),
                  _cache[3] || (_cache[3] = _createElementVNode("p", null, [
                    _createTextVNode("Acompanhe as iniciativas que transformam o nosso futuro."),
                    _createElementVNode("br"),
                    _createTextVNode("Explore programas, projetos e atividades com transparência.")
                  ], -1 /* CACHED */))
                ]),
                _cache[4] || (_cache[4] = _createElementVNode("span", null, [
                  _createElementVNode("svg", { "aria-hidden": "true" }, [
                    _createElementVNode("use", { href: "#iu-shield-check" })
                  ]),
                  _createTextVNode(" Perfil de consulta")
                ], -1 /* CACHED */))
              ]),
              _createElementVNode("div", _hoisted_6, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(indicadores.value, (i) => {
                  return (_openBlock(), _createElementBlock("article", {
                    key: i.id,
                    class: "app-card app-card--painel"
                  }, [
                    _createElementVNode("span", null, _toDisplayString(i.nome), 1 /* TEXT */),
                    _createElementVNode("i", null, [
                      (_openBlock(), _createElementBlock("svg", _hoisted_7, [
                        _createElementVNode("use", {
                          href: i.id === 'atividades' ? '#iu-lista-atividades' : '#iu-' + i.id
                        }, null, 8 /* PROPS */, _hoisted_8)
                      ]))
                    ]),
                    _createElementVNode("strong", null, _toDisplayString(i.total ?? '—'), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(i.legenda), 1 /* TEXT */)
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ]),
              _createElementVNode("section", _hoisted_9, [
                _createElementVNode("div", _hoisted_10, [
                  _cache[5] || (_cache[5] = _createElementVNode("div", null, [
                    _createElementVNode("h2", { id: "titulo-projetos-inicio" }, "Projetos em Andamento"),
                    _createElementVNode("small", null, "Uma visão rápida do progresso das iniciativas.")
                  ], -1 /* CACHED */)),
                  _createVNode(LinkConsulta, {
                    href: "/projetos#projetos-user",
                    rotulo: "Ver todos os projetos"
                  })
                ]),
                (projetos.value)
                  ? (_openBlock(), _createBlock(AppTable, {
                      key: 0,
                      class: "rolagem",
                      role: "region",
                      "aria-label": "Tabela de projetos em andamento",
                      tabindex: "0"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("table", null, [
                          _cache[7] || (_cache[7] = _createElementVNode("thead", null, [
                            _createElementVNode("tr", null, [
                              _createElementVNode("th", { scope: "col" }, "Projeto / Programa"),
                              _createElementVNode("th", { scope: "col" }, "Status"),
                              _createElementVNode("th", { scope: "col" }, "Progresso"),
                              _createElementVNode("th", { scope: "col" }, "Previsão de conclusão"),
                              _createElementVNode("th", {
                                scope: "col",
                                class: "detalhes",
                                "aria-label": "Ação"
                              })
                            ])
                          ], -1 /* CACHED */)),
                          _createElementVNode("tbody", null, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetos.value, (p) => {
                              return (_openBlock(), _createElementBlock("tr", {
                                key: p.idProjeto
                              }, [
                                _createElementVNode("th", _hoisted_11, [
                                  _createTextVNode(_toDisplayString(p.nomeProjeto), 1 /* TEXT */),
                                  _createElementVNode("small", null, _toDisplayString(p.nomePrograma || 'Sem programa vinculado'), 1 /* TEXT */)
                                ]),
                                _createElementVNode("td", null, [
                                  _createVNode(StatusChip, {
                                    situacao: p.statusProjeto,
                                    indicador: ""
                                  }, {
                                    default: _withCtx(() => [
                                      _createTextVNode(_toDisplayString(rotulos[p.statusProjeto]), 1 /* TEXT */)
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
                                ]),
                                _createElementVNode("td", null, [
                                  (atividades.value)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_12, [
                                        _createVNode(AppProgress, {
                                          valor: progresso.value.get(p.idProjeto) || 0,
                                          "aria-label": 'Progresso de ' + p.nomeProjeto
                                        }, null, 8 /* PROPS */, ["valor", "aria-label"]),
                                        _createTextVNode(" " + _toDisplayString(progresso.value.get(p.idProjeto) || 0) + "% ", 1 /* TEXT */)
                                      ]))
                                    : (_openBlock(), _createElementBlock("span", _hoisted_13, "—"))
                                ]),
                                _createElementVNode("td", null, _toDisplayString(_unref(formatarData)(p.dataFimPrevista, 'mesAno')), 1 /* TEXT */),
                                _createElementVNode("td", _hoisted_14, [
                                  _createVNode(LinkConsulta, {
                                    href: '/projetos/' + p.idProjeto + '#projeto-user/' + p.idProjeto,
                                    rotulo: 'Abrir ' + p.nomeProjeto,
                                    compacto: ""
                                  }, null, 8 /* PROPS */, ["href", "rotulo"])
                                ])
                              ]))
                            }), 128 /* KEYED_FRAGMENT */)),
                            (!projetos.value.length)
                              ? (_openBlock(), _createElementBlock("tr", _hoisted_15, [...(_cache[6] || (_cache[6] = [
                                  _createElementVNode("td", {
                                    colspan: "5",
                                    class: "mensagem"
                                  }, "Nenhum projeto em andamento.", -1 /* CACHED */)
                                ]))]))
                              : _createCommentVNode("v-if", true)
                          ])
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true)
              ])
            ], 64 /* STABLE_FRAGMENT */))
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["usuario", "saindo", "sair-desabilitado"]))
}
}

}
componente.__scopeId="data-v-b5a4a35c"
export default componente
