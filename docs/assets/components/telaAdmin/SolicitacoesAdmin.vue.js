import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, toDisplayString as _toDisplayString, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, createElementBlock as _createElementBlock, vModelSelect as _vModelSelect, withDirectives as _withDirectives, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass, withModifiers as _withModifiers, createStaticVNode as _createStaticVNode } from "../../vendor/vue.js"

const _hoisted_1 = { class: "requests-shell" }
const _hoisted_2 = { class: "requests-layout" }
const _hoisted_3 = { class: "requests-content app-content" }
const _hoisted_4 = {
  key: 1,
  class: "requests-success",
  role: "status"
}
const _hoisted_5 = { class: "requests-card" }
const _hoisted_6 = { class: "requests-section-heading" }
const _hoisted_7 = { class: "requests-table" }
const _hoisted_8 = ["onClick"]
const _hoisted_9 = ["onClick"]
const _hoisted_10 = { key: 0 }
const _hoisted_11 = { key: 1 }
const _hoisted_12 = {
  key: 2,
  class: "requests-card requests-review"
}
const _hoisted_13 = { class: "requests-review-grid" }
const _hoisted_14 = { key: 0 }
const _hoisted_15 = { class: "requests-hint" }
const _hoisted_16 = {
  key: 0,
  class: "requests-actions"
}
const _hoisted_17 = ["disabled"]
const _hoisted_18 = ["disabled"]

import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'


const componente = {
  __name: 'SolicitacoesAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const solicitacoes = ref([])
const instituicoes = ref([])
const selecionada = ref(null)
const statusFiltro = ref('pendente')
const carregando = ref(true)
const avaliando = ref(false)
const erro = ref('')
const mensagem = ref('')
const solicitacoesFiltradas = computed(() => solicitacoes.value)
const nomeCompleto = item => [item?.nomeSolicitante, item?.sobrenomeSolicitante].filter(Boolean).join(' ')
const instituicaoDa = item => instituicoes.value.find(instituicao => String(instituicao.idInstituicao) === String(item?.idInstituicao))
const statusLabel = { pendente: 'Pendente', aprovada: 'Aprovada', rejeitada: 'Rejeitada', cancelada: 'Cancelada' }

function navegar(destino) { emit('navegar', destino) }
function dataHora(valor) {
  if (!valor) return 'Não informada'
  const data = new Date(valor)
  return Number.isNaN(data.getTime()) ? 'Não informada' : data.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
}
async function listarTudo(funcao) {
  const dados = []
  let pagina = 1
  let total = 0
  do {
    const resposta = await funcao({ pagina, limite: 100 })
    dados.push(...resposta.dados)
    total = resposta.paginacao.total
    pagina += 1
  } while (dados.length < total)
  return dados
}
async function carregar() {
  carregando.value = true
  erro.value = ''
  try {
    const [listaSolicitacoes, listaInstituicoes] = await Promise.all([
      listarSolicitacoes(),
      listarTudo(api.listarInstituicoes)
    ])
    solicitacoes.value = listaSolicitacoes
    instituicoes.value = listaInstituicoes
    if (!solicitacoes.value.some(item => String(item.idSolicitacao) === String(selecionada.value?.idSolicitacao))) selecionada.value = solicitacoes.value[0] || null
  } catch (falha) { erro.value = falha.message }
  finally { carregando.value = false }
}
async function listarSolicitacoes() {
  const dados = []
  let pagina = 1
  let total = 0
  do {
    const resposta = await api.listarSolicitacoesAcesso({ pagina, limite: 100, statusSolicitacao: statusFiltro.value })
    dados.push(...resposta.dados)
    total = resposta.paginacao.total
    pagina += 1
  } while (dados.length < total)
  return dados
}
async function avaliar(statusSolicitacao) {
  if (!selecionada.value || selecionada.value.statusSolicitacao !== 'pendente') return
  avaliando.value = true
  erro.value = ''
  mensagem.value = ''
  try {
    const nome = nomeCompleto(selecionada.value)
    await api.avaliarSolicitacaoAcesso(selecionada.value.idSolicitacao, statusSolicitacao)
    mensagem.value = `Solicitação de ${nome} ${statusSolicitacao === 'aprovada' ? 'aprovada' : 'rejeitada'}.`
    await carregar()
  } catch (falha) { erro.value = falha.message }
  finally { avaliando.value = false }
}
async function sair() { try { await auth.logout(); navegar('login') } catch (falha) { erro.value = falha.message } }

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) { navegar('login'); return }
  await carregar()
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "requests-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "requests-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[12] || (_cache[12] = _createElementVNode("div", { class: "requests-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Solicitações de acesso")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "requests-heading" }, {
          default: _withCtx(() => [
            _cache[4] || (_cache[4] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Solicitações e autorizações"),
              _createElementVNode("p", null, "Avalie solicitações e gerencie códigos de autorização.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "requests-primary",
              type: "button",
              onClick: _cache[0] || (_cache[0] = $event => (navegar('codigos')))
            }, "Códigos de autorização")
          ]),
          _: 1 /* STABLE */
        }),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "requests-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        (mensagem.value)
          ? (_openBlock(), _createElementBlock("p", _hoisted_4, _toDisplayString(mensagem.value), 1 /* TEXT */))
          : _createCommentVNode("v-if", true),
        _createElementVNode("section", _hoisted_5, [
          _createElementVNode("header", _hoisted_6, [
            _createElementVNode("div", null, [
              _cache[5] || (_cache[5] = _createElementVNode("h2", null, "Solicitações de acesso administrativo", -1 /* CACHED */)),
              _createElementVNode("small", null, _toDisplayString(solicitacoesFiltradas.value.length) + " solicitação(ões) nesta lista", 1 /* TEXT */)
            ]),
            _createElementVNode("label", null, [
              _cache[7] || (_cache[7] = _createTextVNode("Filtrar por situação", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((statusFiltro).value = $event)),
                onChange: carregar
              }, [...(_cache[6] || (_cache[6] = [
                _createStaticVNode("<option value=\"pendente\" data-v-c811fdcf>Pendentes</option><option value=\"aprovada\" data-v-c811fdcf>Aprovadas</option><option value=\"rejeitada\" data-v-c811fdcf>Rejeitadas</option><option value=\"cancelada\" data-v-c811fdcf>Canceladas</option><option value=\"\" data-v-c811fdcf>Todas</option>", 5)
              ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                [_vModelSelect, statusFiltro.value]
              ])
            ])
          ]),
          _createVNode(AppTable, { class: "requests-table-wrap" }, {
            default: _withCtx(() => [
              _createElementVNode("table", _hoisted_7, [
                _cache[11] || (_cache[11] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "SOLICITANTE"),
                    _createElementVNode("th", null, "CARGO / SETOR"),
                    _createElementVNode("th", null, "INSTITUIÇÃO"),
                    _createElementVNode("th", null, "SITUAÇÃO"),
                    _createElementVNode("th", null, "AÇÃO")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(solicitacoesFiltradas.value, (item) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: item.idSolicitacao,
                      class: _normalizeClass({ 'is-selected': String(selecionada.value?.idSolicitacao) === String(item.idSolicitacao) }),
                      onClick: $event => (selecionada.value = item)
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(nomeCompleto(item)), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(item.emailSolicitante), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(item.cargoSetor || 'Não informado'), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(instituicaoDa(item)?.sigla || instituicaoDa(item)?.nomeInstituicao || 'Não informada'), 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, {
                          class: _normalizeClass(["requests-status", 'requests-status--' + item.statusSolicitacao])
                        }, {
                          default: _withCtx(() => [
                            _cache[8] || (_cache[8] = _createElementVNode("i", null, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(statusLabel[item.statusSolicitacao] || item.statusSolicitacao), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["class"])
                      ]),
                      _createElementVNode("td", null, [
                        _createElementVNode("button", {
                          class: "requests-link",
                          type: "button",
                          onClick: _withModifiers($event => (selecionada.value = item), ["stop"])
                        }, _toDisplayString(item.statusSolicitacao === 'pendente' ? 'Avaliar solicitação' : 'Ver solicitação'), 9 /* TEXT, PROPS */, _hoisted_9)
                      ])
                    ], 10 /* CLASS, PROPS */, _hoisted_8))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_10, [...(_cache[9] || (_cache[9] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "requests-empty"
                        }, "Carregando solicitações…", -1 /* CACHED */)
                      ]))]))
                    : (!solicitacoesFiltradas.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_11, [...(_cache[10] || (_cache[10] = [
                          _createElementVNode("td", {
                            colspan: "5",
                            class: "requests-empty"
                          }, "Nenhuma solicitação nesta situação.", -1 /* CACHED */)
                        ]))]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        (selecionada.value)
          ? (_openBlock(), _createElementBlock("section", _hoisted_12, [
              _createElementVNode("h2", null, _toDisplayString(selecionada.value.statusSolicitacao === 'pendente' ? `Avaliar solicitação #${selecionada.value.idSolicitacao}` : `Solicitação #${selecionada.value.idSolicitacao}`), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_13, [
                _createElementVNode("div", null, [
                  _createElementVNode("h3", null, _toDisplayString(nomeCompleto(selecionada.value)), 1 /* TEXT */),
                  _createElementVNode("p", null, _toDisplayString(selecionada.value.emailSolicitante), 1 /* TEXT */),
                  _createElementVNode("p", null, "Telefone: " + _toDisplayString(selecionada.value.telefoneSolicitante || 'não informado'), 1 /* TEXT */),
                  _createElementVNode("small", null, "Conta vinculada: " + _toDisplayString(selecionada.value.idUsuario ? `usuário #${selecionada.value.idUsuario}` : 'sem usuário associado') + " · Código de autorização: " + _toDisplayString(selecionada.value.idCodigoAutorizacao ? `#${selecionada.value.idCodigoAutorizacao}` : 'não informado'), 1 /* TEXT */)
                ]),
                _createElementVNode("div", null, [
                  _createElementVNode("p", null, "Cargo / setor: " + _toDisplayString(selecionada.value.cargoSetor || 'não informado'), 1 /* TEXT */),
                  _createElementVNode("p", null, "Instituição: " + _toDisplayString(instituicaoDa(selecionada.value)?.nomeInstituicao || 'não informada'), 1 /* TEXT */),
                  _createElementVNode("p", null, "Solicitada em " + _toDisplayString(dataHora(selecionada.value.dataSolicitacao)), 1 /* TEXT */),
                  (selecionada.value.dataAvaliacao)
                    ? (_openBlock(), _createElementBlock("p", _hoisted_14, "Avaliada em " + _toDisplayString(dataHora(selecionada.value.dataAvaliacao)), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ])
              ]),
              _createElementVNode("p", _hoisted_15, _toDisplayString(selecionada.value.statusSolicitacao === 'pendente' ? 'Avalie a autorização antes de conceder acesso administrativo. A decisão registra o avaliador e a data da avaliação.' : `Situação atual: ${statusLabel[selecionada.value.statusSolicitacao]}.`), 1 /* TEXT */),
              (selecionada.value.statusSolicitacao === 'pendente')
                ? (_openBlock(), _createElementBlock("div", _hoisted_16, [
                    _createElementVNode("button", {
                      class: "requests-reject",
                      type: "button",
                      disabled: avaliando.value,
                      onClick: _cache[2] || (_cache[2] = $event => (avaliar('rejeitada')))
                    }, _toDisplayString(avaliando.value ? 'Processando…' : 'Rejeitar solicitação'), 9 /* TEXT, PROPS */, _hoisted_17),
                    _createElementVNode("button", {
                      class: "requests-approve",
                      type: "button",
                      disabled: avaliando.value,
                      onClick: _cache[3] || (_cache[3] = $event => (avaliar('aprovada')))
                    }, _toDisplayString(avaliando.value ? 'Processando…' : 'Aprovar solicitação'), 9 /* TEXT, PROPS */, _hoisted_18)
                  ]))
                : _createCommentVNode("v-if", true)
            ]))
          : _createCommentVNode("v-if", true),
        _cache[13] || (_cache[13] = _createElementVNode("footer", { class: "requests-footer" }, "Estados previstos: pendente, aprovada, rejeitada e cancelada · Ambiente administrativo · Planora SESFA.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-c811fdcf"
export default componente
