import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, vModelSelect as _vModelSelect, withDirectives as _withDirectives, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, vModelText as _vModelText, createBlock as _createBlock, createCommentVNode as _createCommentVNode, withModifiers as _withModifiers, normalizeClass as _normalizeClass } from "../../vendor/vue.js"

const _hoisted_1 = { class: "reports-shell" }
const _hoisted_2 = { class: "reports-layout" }
const _hoisted_3 = { class: "reports-content app-content" }
const _hoisted_4 = { class: "reports-filter-grid" }
const _hoisted_5 = { class: "reports-initiative" }
const _hoisted_6 = ["value"]
const _hoisted_7 = ["value"]
const _hoisted_8 = { class: "reports-responsible" }
const _hoisted_9 = ["disabled"]
const _hoisted_10 = ["value"]
const _hoisted_11 = { class: "reports-filter-actions" }
const _hoisted_12 = ["disabled"]
const _hoisted_13 = ["disabled"]
const _hoisted_14 = {
  key: 0,
  class: "reports-preview",
  "aria-live": "polite"
}
const _hoisted_15 = { class: "reports-preview-header" }
const _hoisted_16 = { class: "reports-context" }
const _hoisted_17 = { class: "reports-metrics" }
const _hoisted_18 = { class: "reports-result" }
const _hoisted_19 = { key: 0 }
const _hoisted_20 = { key: 1 }

import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, reactive, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'


const componente = {
  __name: 'RelatoriosAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const programas = ref([])
const projetos = ref([])
const responsaveis = ref([])
const relatorio = ref(null)
const carregando = ref(false)
const carregandoResponsaveis = ref(false)
const erro = ref('')
const filtros = reactive({ tipoIniciativa: 'projeto', idIniciativa: '', status: '', idResponsavel: '', dataInicial: '', dataFinal: '' })

const statusIniciativa = [
  { valor: 'planejado', rotulo: 'Planejado' },
  { valor: 'em_andamento', rotulo: 'Em andamento' },
  { valor: 'concluido', rotulo: 'Concluído' },
  { valor: 'suspenso', rotulo: 'Suspenso' },
  { valor: 'cancelado', rotulo: 'Cancelado' }
]
const iniciativas = computed(() => {
  const dados = filtros.tipoIniciativa === 'programa' ? programas.value : projetos.value
  return filtros.status ? dados.filter(item => (filtros.tipoIniciativa === 'programa' ? item.statusPrograma : item.statusProjeto) === filtros.status) : dados
})
const iniciativaSelecionada = computed(() => iniciativas.value.find(item => String(filtros.idIniciativa) === String(filtros.tipoIniciativa === 'programa' ? item.idPrograma : item.idProjeto)) || null)
const rotulosStatus = Object.fromEntries(statusIniciativa.map(item => [item.valor, item.rotulo]))

function navegar(destino) { emit('navegar', destino) }
function formatarData(valor) {
  if (!valor) return 'Não informada'
  const partes = String(valor).slice(0, 10).split('-')
  return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : 'Não informada'
}
function dentroDoPeriodo(valor) {
  if (!filtros.dataInicial && !filtros.dataFinal) return true
  if (!valor) return false
  const dia = String(valor).slice(0, 10)
  return (!filtros.dataInicial || dia >= filtros.dataInicial) && (!filtros.dataFinal || dia <= filtros.dataFinal)
}
function nomeUsuario(item) { return [item.nomeUsuario, item.sobrenomeUsuario].filter(Boolean).join(' ') || 'Responsável sem nome' }
async function listarTudo(funcao, opcoes = {}) {
  const limite = 100
  let pagina = 1
  let total = 0
  const dados = []
  do {
    const resposta = await funcao({ ...opcoes, pagina, limite })
    dados.push(...resposta.dados)
    total = resposta.paginacao.total
    pagina += 1
  } while (dados.length < total)
  return dados
}

function trocarTipo() {
  filtros.idIniciativa = ''
  filtros.idResponsavel = ''
  responsaveis.value = []
  relatorio.value = null
  if (iniciativas.value.length) filtros.idIniciativa = String(filtros.tipoIniciativa === 'programa' ? iniciativas.value[0].idPrograma : iniciativas.value[0].idProjeto)
  carregarResponsaveis()
}
function trocarStatus() {
  if (!iniciativas.value.some(item => String(filtros.tipoIniciativa === 'programa' ? item.idPrograma : item.idProjeto) === String(filtros.idIniciativa))) {
    filtros.idIniciativa = iniciativas.value.length ? String(filtros.tipoIniciativa === 'programa' ? iniciativas.value[0].idPrograma : iniciativas.value[0].idProjeto) : ''
  }
  trocarIniciativa()
}
function trocarIniciativa() {
  filtros.idResponsavel = ''
  relatorio.value = null
  carregarResponsaveis()
}
async function carregarResponsaveis() {
  if (!filtros.idIniciativa) { responsaveis.value = []; return }
  carregandoResponsaveis.value = true
  erro.value = ''
  try {
    const opcoes = { pagina: 1, limite: 100, tipoIniciativa: filtros.tipoIniciativa, statusVinculo: 'em_exercicio' }
    opcoes[filtros.tipoIniciativa === 'programa' ? 'idPrograma' : 'idProjeto'] = filtros.idIniciativa
    responsaveis.value = await listarTudo(api.listarResponsaveis, opcoes)
  } catch (falha) { erro.value = falha.message }
  finally { carregandoResponsaveis.value = false }
}

async function gerarPrevia() {
  erro.value = ''
  relatorio.value = null
  if (!iniciativaSelecionada.value) { erro.value = 'Selecione uma iniciativa para gerar o relatório.'; return }
  if (filtros.dataInicial && filtros.dataFinal && filtros.dataInicial > filtros.dataFinal) {
    erro.value = 'A data inicial não pode ser posterior à data final.'
    return
  }
  carregando.value = true
  try {
    const iniciativa = iniciativaSelecionada.value
    const id = String(filtros.idIniciativa)
    const projetosDaIniciativa = filtros.tipoIniciativa === 'programa'
      ? await listarTudo(api.listarProjetos, { idPrograma: id })
      : [iniciativa]
    const idsProjeto = projetosDaIniciativa.map(projeto => String(projeto.idProjeto))
    const referencias = filtros.tipoIniciativa === 'programa'
      ? [{ idPrograma: id, idProjeto: '' }, ...idsProjeto.map(idProjeto => ({ idPrograma: '', idProjeto }))]
      : [{ idPrograma: '', idProjeto: id }]
    const [atividadesPorProjeto, participacoesPorIniciativa, metasPorIniciativa, atualizacoesPorIniciativa] = await Promise.all([
      Promise.all(idsProjeto.map(idProjeto => listarTudo(api.listarAtividades, { idProjeto }))),
      Promise.all(referencias.map(ref => listarTudo(api.listarParticipacoes, ref))),
      Promise.all(referencias.map(ref => listarTudo(api.listarMetas, ref))),
      Promise.all(referencias.map(ref => listarTudo(api.listarAtualizacoes, ref)))
    ])
    const atividades = atividadesPorProjeto.flat().filter(item => dentroDoPeriodo(item.dataConclusao || item.dataFimPrevista || item.dataInicio))
    const participacoes = participacoesPorIniciativa.flat().filter(item => !item.dataDesligamento && dentroDoPeriodo(item.dataIngresso))
    const metas = metasPorIniciativa.flat().filter(item => !item.prazo || dentroDoPeriodo(item.prazo))
    const atualizacoes = atualizacoesPorIniciativa.flat().filter(item => dentroDoPeriodo(item.dataAtualizacao)).sort((a, b) => String(b.dataAtualizacao).localeCompare(String(a.dataAtualizacao)))
    const responsavelSelecionado = responsaveis.value.find(item => String(item.idResponsabilidade) === String(filtros.idResponsavel))
    const status = filtros.tipoIniciativa === 'programa' ? iniciativa.statusPrograma : iniciativa.statusProjeto
    const periodoInicio = filtros.dataInicial || iniciativa.dataInicio
    const periodoFim = filtros.dataFinal || iniciativa.dataFimPrevista
    relatorio.value = {
      nome: filtros.tipoIniciativa === 'programa' ? iniciativa.nomePrograma : iniciativa.nomeProjeto,
      tipo: filtros.tipoIniciativa,
      status,
      nomePrograma: filtros.tipoIniciativa === 'programa' ? iniciativa.nomePrograma : iniciativa.nomePrograma || programas.value.find(item => String(item.idPrograma) === String(iniciativa.idPrograma))?.nomePrograma,
      responsavel: responsavelSelecionado ? nomeUsuario(responsavelSelecionado) : [...new Set(responsaveis.value.map(nomeUsuario))].join(', '),
      periodoInicio,
      periodoFim,
      totalAtividades: atividades.length,
      atividadesConcluidas: atividades.filter(item => item.statusAtividade === 'concluida').length,
      participacoesAtivas: participacoes.length,
      totalMetas: metas.length,
      metasAtingidas: metas.filter(item => item.statusMeta === 'atingida').length,
      ultimaAtualizacao: atualizacoes[0] || null,
      geradoEm: new Date()
    }
  } catch (falha) { erro.value = falha.message }
  finally { carregando.value = false }
}
function exportarRelatorio() {
  if (!relatorio.value) return
  window.print()
}
async function sair() {
  try { await auth.logout(); navegar('login') } catch (falha) { erro.value = falha.message }
}

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) { navegar('login'); return }
  try {
    const [listaProgramas, listaProjetos] = await Promise.all([
      listarTudo(api.listarProgramas),
      listarTudo(api.listarProjetos)
    ])
    programas.value = listaProgramas
    projetos.value = listaProjetos
    if (projetos.value.length) {
      filtros.idIniciativa = String(projetos.value[0].idProjeto)
      await carregarResponsaveis()
      await gerarPrevia()
    }
  } catch (falha) { erro.value = falha.message }
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "reports-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "reports-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[27] || (_cache[27] = _createElementVNode("div", { class: "reports-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Relatórios")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "reports-heading" }, {
          default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
            _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Relatórios"),
              _createElementVNode("p", null, "Reúna as informações das iniciativas em um só lugar.")
            ], -1 /* CACHED */)
          ]))]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("form", {
          class: "reports-filter-card",
          onSubmit: _withModifiers(gerarPrevia, ["prevent"])
        }, [
          _cache[17] || (_cache[17] = _createElementVNode("h2", null, "Defina o recorte do relatório", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("label", null, [
              _cache[8] || (_cache[8] = _createTextVNode("Tipo de iniciativa", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filtros.tipoIniciativa) = $event)),
                onChange: trocarTipo
              }, [...(_cache[7] || (_cache[7] = [
                _createElementVNode("option", { value: "projeto" }, "Projeto", -1 /* CACHED */),
                _createElementVNode("option", { value: "programa" }, "Programa", -1 /* CACHED */)
              ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                [_vModelSelect, filtros.tipoIniciativa]
              ])
            ]),
            _createElementVNode("label", _hoisted_5, [
              _cache[10] || (_cache[10] = _createTextVNode("Iniciativa", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtros.idIniciativa) = $event)),
                required: "",
                onChange: trocarIniciativa
              }, [
                _cache[9] || (_cache[9] = _createElementVNode("option", { value: "" }, "Selecione uma iniciativa", -1 /* CACHED */)),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(iniciativas.value, (item) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: item.idProjeto || item.idPrograma,
                    value: String(item.idProjeto || item.idPrograma)
                  }, _toDisplayString(item.nomeProjeto || item.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_6))
                }), 128 /* KEYED_FRAGMENT */))
              ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                [_vModelSelect, filtros.idIniciativa]
              ])
            ]),
            _createElementVNode("label", null, [
              _cache[12] || (_cache[12] = _createTextVNode("Situação", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filtros.status) = $event)),
                onChange: trocarStatus
              }, [
                _cache[11] || (_cache[11] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
                (_openBlock(), _createElementBlock(_Fragment, null, _renderList(statusIniciativa, (item) => {
                  return _createElementVNode("option", {
                    key: item.valor,
                    value: item.valor
                  }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_7)
                }), 64 /* STABLE_FRAGMENT */))
              ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                [_vModelSelect, filtros.status]
              ])
            ]),
            _createElementVNode("label", null, [
              _cache[13] || (_cache[13] = _createTextVNode("Data inicial", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filtros.dataInicial) = $event)),
                type: "date"
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, filtros.dataInicial]
              ])
            ]),
            _createElementVNode("label", null, [
              _cache[14] || (_cache[14] = _createTextVNode("Data final", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filtros.dataFinal) = $event)),
                type: "date"
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, filtros.dataFinal]
              ])
            ]),
            _createElementVNode("label", _hoisted_8, [
              _cache[16] || (_cache[16] = _createTextVNode("Responsável", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((filtros.idResponsavel) = $event)),
                disabled: carregandoResponsaveis.value
              }, [
                _cache[15] || (_cache[15] = _createElementVNode("option", { value: "" }, "Todos os responsáveis", -1 /* CACHED */)),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(responsaveis.value, (item) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: item.idResponsabilidade,
                    value: String(item.idResponsabilidade)
                  }, _toDisplayString(nomeUsuario(item)), 9 /* TEXT, PROPS */, _hoisted_10))
                }), 128 /* KEYED_FRAGMENT */))
              ], 8 /* PROPS */, _hoisted_9), [
                [_vModelSelect, filtros.idResponsavel]
              ])
            ])
          ]),
          _cache[18] || (_cache[18] = _createElementVNode("p", { class: "reports-hint" }, "O período considera atividades, participações, metas e atualizações registradas.", -1 /* CACHED */)),
          (erro.value)
            ? (_openBlock(), _createBlock(FeedbackState, {
                key: 0,
                tag: "p",
                tipo: "erro",
                class: "reports-error"
              }, {
                default: _withCtx(() => [
                  _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                ]),
                _: 1 /* STABLE */
              }))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_11, [
            _createElementVNode("button", {
              class: "reports-primary",
              type: "submit",
              disabled: carregando.value || !filtros.idIniciativa
            }, _toDisplayString(carregando.value ? 'Gerando…' : 'Gerar prévia'), 9 /* TEXT, PROPS */, _hoisted_12),
            _createElementVNode("button", {
              class: "reports-export",
              type: "button",
              disabled: !relatorio.value,
              onClick: exportarRelatorio
            }, "Visualizar / Exportar relatório", 8 /* PROPS */, _hoisted_13)
          ])
        ], 32 /* NEED_HYDRATION */),
        (relatorio.value)
          ? (_openBlock(), _createElementBlock("section", _hoisted_14, [
              _createElementVNode("header", _hoisted_15, [
                _createElementVNode("div", null, [
                  _cache[19] || (_cache[19] = _createElementVNode("h2", null, "Relatório de acompanhamento", -1 /* CACHED */)),
                  _createElementVNode("small", null, "PRÉVIA · " + _toDisplayString(relatorio.value.geradoEm.toLocaleDateString('pt-BR')), 1 /* TEXT */)
                ])
              ]),
              _createElementVNode("h3", null, _toDisplayString(relatorio.value.nome), 1 /* TEXT */),
              _createElementVNode("p", _hoisted_16, [
                (relatorio.value.tipo === 'projeto' && relatorio.value.nomePrograma)
                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                      _createTextVNode("Programa: " + _toDisplayString(relatorio.value.nomePrograma) + " · ", 1 /* TEXT */)
                    ], 64 /* STABLE_FRAGMENT */))
                  : _createCommentVNode("v-if", true),
                _createTextVNode("Responsável: " + _toDisplayString(relatorio.value.responsavel || 'Não atribuído'), 1 /* TEXT */)
              ]),
              _createVNode(StatusChip, {
                class: _normalizeClass(["reports-status", 'reports-status--' + relatorio.value.status])
              }, {
                default: _withCtx(() => [
                  _cache[20] || (_cache[20] = _createElementVNode("i", null, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(_unref(rotulosStatus)[relatorio.value.status] || relatorio.value.status), 1 /* TEXT */)
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["class"]),
              _createElementVNode("div", _hoisted_17, [
                _createElementVNode("article", null, [
                  _cache[21] || (_cache[21] = _createElementVNode("small", null, "Período da iniciativa", -1 /* CACHED */)),
                  _createElementVNode("strong", null, _toDisplayString(formatarData(relatorio.value.periodoInicio)) + " a " + _toDisplayString(formatarData(relatorio.value.periodoFim)), 1 /* TEXT */)
                ]),
                _createElementVNode("article", null, [
                  _cache[22] || (_cache[22] = _createElementVNode("small", null, "Atividades concluídas", -1 /* CACHED */)),
                  _createElementVNode("strong", null, _toDisplayString(relatorio.value.atividadesConcluidas) + " de " + _toDisplayString(relatorio.value.totalAtividades), 1 /* TEXT */)
                ]),
                _createElementVNode("article", null, [
                  _cache[23] || (_cache[23] = _createElementVNode("small", null, "Participações ativas", -1 /* CACHED */)),
                  _createElementVNode("strong", null, _toDisplayString(relatorio.value.participacoesAtivas), 1 /* TEXT */)
                ]),
                _createElementVNode("article", null, [
                  _cache[24] || (_cache[24] = _createElementVNode("small", null, "Metas atingidas", -1 /* CACHED */)),
                  _createElementVNode("strong", null, _toDisplayString(relatorio.value.metasAtingidas) + " de " + _toDisplayString(relatorio.value.totalMetas), 1 /* TEXT */)
                ])
              ]),
              _createElementVNode("section", _hoisted_18, [
                _cache[25] || (_cache[25] = _createElementVNode("h4", null, "Resultado registrado", -1 /* CACHED */)),
                (relatorio.value.ultimaAtualizacao)
                  ? (_openBlock(), _createElementBlock("p", _hoisted_19, _toDisplayString(relatorio.value.ultimaAtualizacao.resultado || relatorio.value.ultimaAtualizacao.descricao) + " Atualização registrada por " + _toDisplayString(relatorio.value.ultimaAtualizacao.nomeUsuario || 'usuário') + " em " + _toDisplayString(formatarData(relatorio.value.ultimaAtualizacao.dataAtualizacao)) + ".", 1 /* TEXT */))
                  : (_openBlock(), _createElementBlock("p", _hoisted_20, "Nenhuma atualização foi registrada no período selecionado."))
              ]),
              _cache[26] || (_cache[26] = _createElementVNode("small", { class: "reports-caption" }, "Prévia reúne dados existentes de programas, projetos, atividades, responsáveis, participações, metas e atualizações.", -1 /* CACHED */))
            ]))
          : _createCommentVNode("v-if", true),
        _cache[28] || (_cache[28] = _createElementVNode("footer", { class: "reports-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-5aa5bd30"
export default componente
