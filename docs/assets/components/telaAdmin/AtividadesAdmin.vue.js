import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, vModelSelect as _vModelSelect, withDirectives as _withDirectives, createBlock as _createBlock, createCommentVNode as _createCommentVNode, withModifiers as _withModifiers, normalizeClass as _normalizeClass, vModelText as _vModelText } from "../../vendor/vue.js"

const _hoisted_1 = { class: "activities-shell" }
const _hoisted_2 = { class: "activities-layout" }
const _hoisted_3 = { class: "activities-content app-content" }
const _hoisted_4 = { class: "activities-filters" }
const _hoisted_5 = ["value"]
const _hoisted_6 = ["value"]
const _hoisted_7 = ["value"]
const _hoisted_8 = {
  key: 1,
  class: "activities-success",
  role: "status"
}
const _hoisted_9 = { class: "activities-card activities-list-card app-card" }
const _hoisted_10 = ["onClick"]
const _hoisted_11 = ["onClick"]
const _hoisted_12 = { class: "activities-row-actions" }
const _hoisted_13 = ["onClick"]
const _hoisted_14 = ["onClick"]
const _hoisted_15 = ["onClick"]
const _hoisted_16 = { key: 0 }
const _hoisted_17 = { key: 1 }
const _hoisted_18 = {
  colspan: "7",
  class: "activities-empty"
}
const _hoisted_19 = ["disabled"]
const _hoisted_20 = ["disabled"]
const _hoisted_21 = {
  class: "activities-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "titulo-detalhe-atividade"
}
const _hoisted_22 = { id: "titulo-detalhe-atividade" }
const _hoisted_23 = { class: "activities-details" }
const _hoisted_24 = { class: "activities-details-wide" }
const _hoisted_25 = { class: "activities-detail-actions" }
const _hoisted_26 = {
  class: "activities-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "titulo-modal-atividade"
}
const _hoisted_27 = { id: "titulo-modal-atividade" }
const _hoisted_28 = ["value"]
const _hoisted_29 = ["value"]
const _hoisted_30 = { class: "activities-form-grid activities-form-grid--three" }
const _hoisted_31 = { class: "activities-form-grid activities-status-row" }
const _hoisted_32 = ["value"]
const _hoisted_33 = { class: "activities-form-footer" }
const _hoisted_34 = ["disabled"]

import AppPagination from '../comum/AppPagination.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, nextTick, onMounted, reactive, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'

const limiteAtividades = 10

const componente = {
  __name: 'AtividadesAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const projetos = ref([])
const programas = ref([])
const usuarios = ref([])
const atividades = ref([])
const projetoSelecionado = ref('')
const programaFiltro = ref('')
const statusFiltro = ref('')
const buscaAtividade = ref('')
const atividadeSelecionada = ref(null)
const atividadeEmEdicao = ref(null)
const atividadeEmDetalhe = ref(null)
const carregando = ref(true)
const salvando = ref(false)
const erro = ref('')
const mensagem = ref('')
const modalAtividade = ref(false)
const formularioEl = ref(null)
const tituloEl = ref(null)
const paginaAtividades = ref(1)
const formulario = reactive({
  titulo: '', descricao: '', idProjeto: '', idResponsavel: '', dataInicio: '',
  dataFimPrevista: '', dataConclusao: '', statusAtividade: 'a_fazer'
})

const status = [
  { valor: 'a_fazer', rotulo: 'Planejado' },
  { valor: 'em_andamento', rotulo: 'Em andamento' },
  { valor: 'concluida', rotulo: 'Concluída' },
  { valor: 'bloqueada', rotulo: 'Suspensa' },
  { valor: 'cancelada', rotulo: 'Cancelada' }
]
const atividadeAtual = computed(() => atividades.value.find((item) => item.idAtividade === atividadeSelecionada.value) || null)
const projetosFiltrados = computed(() => programaFiltro.value
  ? projetos.value.filter((projeto) => String(projeto.idPrograma || '') === String(programaFiltro.value))
  : projetos.value)
const idsProjetosFiltrados = computed(() => new Set(projetosFiltrados.value.map((projeto) => String(projeto.idProjeto))))
const atividadesFiltradas = computed(() => {
  const termo = buscaAtividade.value.trim().toLocaleLowerCase('pt-BR')
  return atividades.value.filter((atividade) => {
    if (projetoSelecionado.value && String(atividade.idProjeto) !== String(projetoSelecionado.value)) return false
    if (!projetoSelecionado.value && programaFiltro.value && !idsProjetosFiltrados.value.has(String(atividade.idProjeto))) return false
    return !termo || `${atividade.titulo} ${atividade.descricao || ''}`.toLocaleLowerCase('pt-BR').includes(termo)
  })
})
const atividadesPaginadas = computed(() => {
  const inicio = (paginaAtividades.value - 1) * limiteAtividades
  return atividadesFiltradas.value.slice(inicio, inicio + limiteAtividades)
})
const totalPaginasAtividades = computed(() => Math.max(1, Math.ceil(atividadesFiltradas.value.length / limiteAtividades)))

function trocarPrograma() {
  projetoSelecionado.value = ''
  paginaAtividades.value = 1
  atividadeSelecionada.value = null
  limparFormulario()
  carregarAtividades()
}

function trocarProjeto() {
  paginaAtividades.value = 1
  atividadeSelecionada.value = null
  limparFormulario()
  carregarAtividades()
}

function rotuloStatus(valor) { return status.find((item) => item.valor === valor)?.rotulo || valor }
function nomeProgramaDaAtividade(atividade) {
  const projeto = projetos.value.find((item) => String(item.idProjeto) === String(atividade.idProjeto))
  return projeto?.nomePrograma || programas.value.find((item) => String(item.idPrograma) === String(projeto?.idPrograma))?.nomePrograma || 'Sem programa'
}
function formatarData(valor) {
  if (!valor) return 'Não definida'
  const data = new Date(`${valor}T00:00:00`)
  return Number.isNaN(data.getTime()) ? 'Não definida' : data.toLocaleDateString('pt-BR')
}
function limparFormulario() {
  Object.assign(formulario, {
    titulo: '', descricao: '', idProjeto: '', idResponsavel: '', dataInicio: '',
    dataFimPrevista: '', dataConclusao: '', statusAtividade: 'a_fazer'
  })
  atividadeEmEdicao.value = null
}

async function carregarAtividades() {
  carregando.value = true
  erro.value = ''
  try {
    const dados = []
    let numeroPagina = 1
    let total = Infinity
    while (dados.length < total) {
      const resposta = await api.listarAtividades({
        pagina: numeroPagina,
        limite: 100,
        idProjeto: projetoSelecionado.value,
        statusAtividade: statusFiltro.value
      })
      dados.push(...resposta.dados)
      total = resposta.paginacao.total
      if (!resposta.dados.length) break
      numeroPagina += 1
    }
    atividades.value = dados
    if (!atividades.value.some((item) => item.idAtividade === atividadeSelecionada.value)) {
      atividadeSelecionada.value = null
    }
    if (paginaAtividades.value > totalPaginasAtividades.value) paginaAtividades.value = totalPaginasAtividades.value
  } catch (falha) {
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
}

function selecionarAtividade(atividade) {
  if (atividadeEmEdicao.value && atividadeEmEdicao.value !== atividade.idAtividade) limparFormulario()
  atividadeSelecionada.value = atividade.idAtividade
  mensagem.value = ''
}

function abrirAtividade(atividade) {
  atividadeEmDetalhe.value = atividade
}

async function novaAtividade() {
  limparFormulario()
  formulario.idProjeto = projetoSelecionado.value
  atividadeSelecionada.value = null
  mensagem.value = ''
  erro.value = ''
  modalAtividade.value = true
  await nextTick()
  tituloEl.value?.focus({ preventScroll: true })
}

function editarAtividadeSelecionada(atividade = atividadeAtual.value) {
  if (!atividade) return
  atividadeSelecionada.value = atividade.idAtividade
  Object.assign(formulario, {
    titulo: atividade.titulo,
    descricao: atividade.descricao || '',
    idProjeto: String(atividade.idProjeto),
    idResponsavel: atividade.idResponsavel ? String(atividade.idResponsavel) : '',
    dataInicio: atividade.dataInicio || '',
    dataFimPrevista: atividade.dataFimPrevista || '',
    dataConclusao: atividade.dataConclusao || '',
    statusAtividade: atividade.statusAtividade
  })
  atividadeEmEdicao.value = atividade.idAtividade
  erro.value = ''
  mensagem.value = ''
  modalAtividade.value = true
}

async function salvarAtividade() {
  if (!formulario.idProjeto) {
    erro.value = 'Selecione um projeto antes de salvar a atividade.'
    return
  }
  salvando.value = true
  erro.value = ''
  mensagem.value = ''
  const dados = {
    idProjeto: formulario.idProjeto,
    titulo: formulario.titulo.trim(),
    descricao: formulario.descricao.trim() || null,
    idResponsavel: formulario.idResponsavel || null,
    dataInicio: formulario.dataInicio || null,
    dataFimPrevista: formulario.dataFimPrevista || null,
    dataConclusao: formulario.dataConclusao || null,
    statusAtividade: formulario.statusAtividade
  }
  const criando = !atividadeEmEdicao.value
  try {
    if (!criando) {
      await api.atualizarAtividade(atividadeEmEdicao.value, dados)
      mensagem.value = 'Atividade atualizada.'
    } else {
      await api.criarAtividade(dados)
      mensagem.value = 'Atividade criada.'
    }
    if (criando) projetoSelecionado.value = String(dados.idProjeto)
    limparFormulario()
    atividadeSelecionada.value = null
    modalAtividade.value = false
    await carregarAtividades()
  } catch (falha) {
    erro.value = falha.message
  } finally {
    salvando.value = false
  }
}

async function excluirAtividadeSelecionada(atividade = atividadeAtual.value) {
  if (!atividade) return
  if (!window.confirm(`Excluir a atividade “${atividade.titulo}”?`)) return
  erro.value = ''
  mensagem.value = ''
  try {
    await api.excluirAtividade(atividade.idAtividade)
    atividadeSelecionada.value = null
    limparFormulario()
    mensagem.value = 'Atividade excluída.'
    await carregarAtividades()
  } catch (falha) {
    erro.value = falha.message
  }
}

async function sair() {
  try { await auth.logout(); emit('navegar', 'login') }
  catch (falha) { erro.value = falha.message }
}

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) {
    emit('navegar', 'login')
    return
  }
  try {
    const [respostaProgramas, respostaProjetos, respostaUsuarios] = await Promise.all([
      api.listarProgramas({ pagina: 1, limite: 100 }),
      api.listarProjetos({ pagina: 1, limite: 100 }),
      api.listarUsuarios({ pagina: 1, limite: 100, statusConta: 'ativa' })
    ])
    programas.value = respostaProgramas.dados
    projetos.value = respostaProjetos.dados
    usuarios.value = respostaUsuarios.dados
    await carregarAtividades()
  } catch (falha) {
    erro.value = falha.message
    carregando.value = false
  }
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "activities-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "activities-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[56] || (_cache[56] = _createElementVNode("div", { class: "activities-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Atividades")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "activities-heading" }, {
          default: _withCtx(() => [
            _cache[24] || (_cache[24] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Atividades"),
              _createElementVNode("p", null, "Planeje ações, responsáveis e prazos de cada projeto.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "activities-primary activities-create",
              type: "button",
              onClick: novaAtividade
            }, [...(_cache[23] || (_cache[23] = [
              _createElementVNode("span", { "aria-hidden": "true" }, "+", -1 /* CACHED */),
              _createTextVNode(" Nova atividade", -1 /* CACHED */)
            ]))])
          ]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("div", _hoisted_4, [
          _createElementVNode("label", null, [
            _cache[25] || (_cache[25] = _createTextVNode("Buscar atividade", -1 /* CACHED */)),
            _createVNode(SearchInput, {
              modelValue: buscaAtividade.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((buscaAtividade).value = $event)),
              type: "search",
              placeholder: "Título ou descrição",
              onInput: _cache[1] || (_cache[1] = $event => (paginaAtividades.value = 1))
            }, null, 8 /* PROPS */, ["modelValue"])
          ]),
          _createElementVNode("label", null, [
            _cache[27] || (_cache[27] = _createTextVNode("Programa", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((programaFiltro).value = $event)),
              onChange: trocarPrograma
            }, [
              _cache[26] || (_cache[26] = _createElementVNode("option", { value: "" }, "Todos os programas", -1 /* CACHED */)),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(programas.value, (programa) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: programa.idPrograma,
                  value: String(programa.idPrograma)
                }, _toDisplayString(programa.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_5))
              }), 128 /* KEYED_FRAGMENT */))
            ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, programaFiltro.value]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[29] || (_cache[29] = _createTextVNode("Projeto", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((projetoSelecionado).value = $event)),
              onChange: trocarProjeto
            }, [
              _cache[28] || (_cache[28] = _createElementVNode("option", { value: "" }, "Todos os projetos", -1 /* CACHED */)),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetosFiltrados.value, (projeto) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: projeto.idProjeto,
                  value: String(projeto.idProjeto)
                }, _toDisplayString(projeto.nomeProjeto), 9 /* TEXT, PROPS */, _hoisted_6))
              }), 128 /* KEYED_FRAGMENT */))
            ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, projetoSelecionado.value]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[31] || (_cache[31] = _createTextVNode("Situação", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((statusFiltro).value = $event)),
              onChange: _cache[5] || (_cache[5] = $event => {paginaAtividades.value = 1; atividadeSelecionada.value = null; limparFormulario(); carregarAtividades()})
            }, [
              _cache[30] || (_cache[30] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(status, (item) => {
                return _createElementVNode("option", {
                  key: item.valor,
                  value: item.valor
                }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_7)
              }), 64 /* STABLE_FRAGMENT */))
            ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, statusFiltro.value]
            ])
          ])
        ]),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "activities-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        (mensagem.value)
          ? (_openBlock(), _createElementBlock("p", _hoisted_8, _toDisplayString(mensagem.value), 1 /* TEXT */))
          : _createCommentVNode("v-if", true),
        _createElementVNode("section", _hoisted_9, [
          _createVNode(AppTable, { class: "activities-table-scroll" }, {
            default: _withCtx(() => [
              _createElementVNode("table", null, [
                _cache[33] || (_cache[33] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "ATIVIDADE"),
                    _createElementVNode("th", null, "RESPONSÁVEL (OPCIONAL)"),
                    _createElementVNode("th", null, "PROGRAMA"),
                    _createElementVNode("th", null, "PROJETO"),
                    _createElementVNode("th", null, "SITUAÇÃO"),
                    _createElementVNode("th", null, "FIM PREVISTO"),
                    _createElementVNode("th", null, "AÇÕES")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(atividadesPaginadas.value, (atividade) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: atividade.idAtividade,
                      class: _normalizeClass({ selected: atividadeSelecionada.value === atividade.idAtividade }),
                      onClick: $event => (selecionarAtividade(atividade))
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("button", {
                          class: "activities-title-button",
                          type: "button",
                          onClick: _withModifiers($event => (abrirAtividade(atividade)), ["stop"])
                        }, _toDisplayString(atividade.titulo), 9 /* TEXT, PROPS */, _hoisted_11)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(atividade.nomeResponsavel || 'Não atribuído'), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(nomeProgramaDaAtividade(atividade)), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(atividade.nomeProjeto || 'Projeto'), 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, {
                          situacao: atividade.statusAtividade,
                          class: _normalizeClass(["activities-status", `activities-status--${atividade.statusAtividade}`])
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(rotuloStatus(atividade.statusAtividade)), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao", "class"])
                      ]),
                      _createElementVNode("td", null, _toDisplayString(formatarData(atividade.dataFimPrevista)), 1 /* TEXT */),
                      _createElementVNode("td", _hoisted_12, [
                        _createElementVNode("button", {
                          type: "button",
                          onClick: _withModifiers($event => (abrirAtividade(atividade)), ["stop"])
                        }, "Abrir", 8 /* PROPS */, _hoisted_13),
                        _createElementVNode("button", {
                          type: "button",
                          onClick: _withModifiers($event => (editarAtividadeSelecionada(atividade)), ["stop"])
                        }, "Editar", 8 /* PROPS */, _hoisted_14),
                        _createElementVNode("button", {
                          type: "button",
                          onClick: _withModifiers($event => (excluirAtividadeSelecionada(atividade)), ["stop"])
                        }, "Excluir", 8 /* PROPS */, _hoisted_15)
                      ])
                    ], 10 /* CLASS, PROPS */, _hoisted_10))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_16, [...(_cache[32] || (_cache[32] = [
                        _createElementVNode("td", {
                          colspan: "7",
                          class: "activities-empty"
                        }, "Carregando atividades…", -1 /* CACHED */)
                      ]))]))
                    : (!atividadesFiltradas.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_17, [
                          _createElementVNode("td", _hoisted_18, _toDisplayString(buscaAtividade.value.trim() ? 'Nenhuma atividade corresponde à busca.' : 'Nenhuma atividade encontrada para os filtros selecionados.'), 1 /* TEXT */)
                        ]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(AppPagination, {
            tag: "div",
            class: "activities-table-footer"
          }, {
            default: _withCtx(() => [
              _createElementVNode("span", null, _toDisplayString(atividadesFiltradas.value.length ? `Exibindo ${(paginaAtividades.value - 1) * limiteAtividades + 1}–${Math.min(paginaAtividades.value * limiteAtividades, atividadesFiltradas.value.length)} de ${atividadesFiltradas.value.length} atividades` : 'Nenhuma atividade cadastrada'), 1 /* TEXT */),
              _createElementVNode("div", null, [
                _createElementVNode("button", {
                  type: "button",
                  disabled: paginaAtividades.value <= 1 || carregando.value,
                  onClick: _cache[6] || (_cache[6] = $event => (paginaAtividades.value -= 1))
                }, "Anterior", 8 /* PROPS */, _hoisted_19),
                _createElementVNode("span", null, _toDisplayString(paginaAtividades.value) + " / " + _toDisplayString(totalPaginasAtividades.value), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  disabled: paginaAtividades.value >= totalPaginasAtividades.value || carregando.value,
                  onClick: _cache[7] || (_cache[7] = $event => (paginaAtividades.value += 1))
                }, "Próxima", 8 /* PROPS */, _hoisted_20)
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _cache[57] || (_cache[57] = _createElementVNode("aside", { class: "activities-note" }, [
          _createElementVNode("h2", null, "Programa → Projeto → Atividades"),
          _createElementVNode("p", null, "Organize responsáveis, prazos e situações para acompanhar a execução de cada projeto.")
        ], -1 /* CACHED */)),
        (atividadeEmDetalhe.value)
          ? (_openBlock(), _createElementBlock("div", {
              key: 2,
              class: "activities-modal-backdrop",
              onClick: _cache[11] || (_cache[11] = _withModifiers($event => (atividadeEmDetalhe.value = null), ["self"]))
            }, [
              _createElementVNode("section", _hoisted_21, [
                _createElementVNode("button", {
                  class: "activities-modal-close",
                  type: "button",
                  "aria-label": "Fechar",
                  onClick: _cache[8] || (_cache[8] = $event => (atividadeEmDetalhe.value = null))
                }, "×"),
                _createElementVNode("h2", _hoisted_22, _toDisplayString(atividadeEmDetalhe.value.titulo), 1 /* TEXT */),
                _cache[41] || (_cache[41] = _createElementVNode("p", { class: "activities-modal-intro" }, "Detalhes da atividade", -1 /* CACHED */)),
                _createElementVNode("dl", _hoisted_23, [
                  _createElementVNode("div", null, [
                    _cache[34] || (_cache[34] = _createElementVNode("dt", null, "Projeto", -1 /* CACHED */)),
                    _createElementVNode("dd", null, _toDisplayString(atividadeEmDetalhe.value.nomeProjeto || projetos.value.find((projeto) => String(projeto.idProjeto) === String(atividadeEmDetalhe.value.idProjeto))?.nomeProjeto || 'Projeto'), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _cache[35] || (_cache[35] = _createElementVNode("dt", null, "Responsável (opcional)", -1 /* CACHED */)),
                    _createElementVNode("dd", null, _toDisplayString(atividadeEmDetalhe.value.nomeResponsavel || 'Não atribuído'), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _cache[36] || (_cache[36] = _createElementVNode("dt", null, "Situação", -1 /* CACHED */)),
                    _createElementVNode("dd", null, [
                      _createVNode(StatusChip, {
                        situacao: atividadeEmDetalhe.value.statusAtividade,
                        class: _normalizeClass(["activities-status", `activities-status--${atividadeEmDetalhe.value.statusAtividade}`])
                      }, {
                        default: _withCtx(() => [
                          _createTextVNode(_toDisplayString(rotuloStatus(atividadeEmDetalhe.value.statusAtividade)), 1 /* TEXT */)
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["situacao", "class"])
                    ])
                  ]),
                  _createElementVNode("div", null, [
                    _cache[37] || (_cache[37] = _createElementVNode("dt", null, "Data de início", -1 /* CACHED */)),
                    _createElementVNode("dd", null, _toDisplayString(formatarData(atividadeEmDetalhe.value.dataInicio)), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _cache[38] || (_cache[38] = _createElementVNode("dt", null, "Fim previsto", -1 /* CACHED */)),
                    _createElementVNode("dd", null, _toDisplayString(formatarData(atividadeEmDetalhe.value.dataFimPrevista)), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _cache[39] || (_cache[39] = _createElementVNode("dt", null, "Data de conclusão", -1 /* CACHED */)),
                    _createElementVNode("dd", null, _toDisplayString(formatarData(atividadeEmDetalhe.value.dataConclusao)), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", _hoisted_24, [
                    _cache[40] || (_cache[40] = _createElementVNode("dt", null, "Descrição", -1 /* CACHED */)),
                    _createElementVNode("dd", null, _toDisplayString(atividadeEmDetalhe.value.descricao || 'Sem descrição cadastrada.'), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_25, [
                  _createElementVNode("button", {
                    class: "activities-secondary",
                    type: "button",
                    onClick: _cache[9] || (_cache[9] = $event => (atividadeEmDetalhe.value = null))
                  }, "Fechar"),
                  _createElementVNode("button", {
                    class: "activities-primary",
                    type: "button",
                    onClick: _cache[10] || (_cache[10] = $event => {editarAtividadeSelecionada(atividadeEmDetalhe.value); atividadeEmDetalhe.value = null})
                  }, "Editar atividade")
                ])
              ])
            ]))
          : _createCommentVNode("v-if", true),
        (modalAtividade.value)
          ? (_openBlock(), _createElementBlock("div", {
              key: 3,
              class: "activities-modal-backdrop",
              onClick: _cache[22] || (_cache[22] = _withModifiers($event => (modalAtividade.value = false), ["self"]))
            }, [
              _createElementVNode("section", _hoisted_26, [
                _createElementVNode("button", {
                  class: "activities-modal-close",
                  type: "button",
                  "aria-label": "Fechar",
                  onClick: _cache[12] || (_cache[12] = $event => (modalAtividade.value = false))
                }, "×"),
                _createElementVNode("h2", _hoisted_27, _toDisplayString(atividadeEmEdicao.value ? 'Editar atividade' : 'Nova atividade'), 1 /* TEXT */),
                _cache[55] || (_cache[55] = _createElementVNode("p", { class: "activities-modal-intro" }, "Preencha os dados da atividade.", -1 /* CACHED */)),
                _createElementVNode("form", {
                  ref_key: "formularioEl",
                  ref: formularioEl,
                  class: "activities-modal-form",
                  onSubmit: _withModifiers(salvarAtividade, ["prevent"])
                }, [
                  _createElementVNode("label", null, [
                    _cache[42] || (_cache[42] = _createTextVNode("Nome da atividade", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("input", {
                      ref_key: "tituloEl",
                      ref: tituloEl,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((formulario.titulo) = $event)),
                      required: "",
                      placeholder: "Informe o nome da atividade"
                    }, null, 512 /* NEED_PATCH */), [
                      [
                        _vModelText,
                        formulario.titulo,
                        void 0,
                        { trim: true }
                      ]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[44] || (_cache[44] = _createTextVNode("Projeto *", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formulario.idProjeto) = $event)),
                      required: ""
                    }, [
                      _cache[43] || (_cache[43] = _createElementVNode("option", { value: "" }, "Selecione um projeto", -1 /* CACHED */)),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetosFiltrados.value, (projeto) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: projeto.idProjeto,
                          value: String(projeto.idProjeto)
                        }, _toDisplayString(projeto.nomeProjeto), 9 /* TEXT, PROPS */, _hoisted_28))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.idProjeto]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[46] || (_cache[46] = _createTextVNode("Responsável (opcional)", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((formulario.idResponsavel) = $event))
                    }, [
                      _cache[45] || (_cache[45] = _createElementVNode("option", { value: "" }, "Sem responsável", -1 /* CACHED */)),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuarios.value, (usuario) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: usuario.idUsuario,
                          value: String(usuario.idUsuario)
                        }, _toDisplayString(usuario.nome) + " " + _toDisplayString(usuario.sobrenome), 9 /* TEXT, PROPS */, _hoisted_29))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.idResponsavel]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[47] || (_cache[47] = _createTextVNode("Descrição", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("textarea", {
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((formulario.descricao) = $event)),
                      rows: "2",
                      placeholder: "Descreva o que será realizado."
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelText, formulario.descricao]
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_30, [
                    _createElementVNode("label", null, [
                      _cache[48] || (_cache[48] = _createTextVNode("Data de início", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formulario.dataInicio) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataInicio]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[49] || (_cache[49] = _createTextVNode("Fim previsto", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((formulario.dataFimPrevista) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataFimPrevista]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[50] || (_cache[50] = _createTextVNode("Data de conclusão", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((formulario.dataConclusao) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataConclusao]
                      ])
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_31, [
                    _createElementVNode("label", null, [
                      _cache[51] || (_cache[51] = _createTextVNode("Situação *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((formulario.statusAtividade) = $event))
                      }, [
                        (_openBlock(), _createElementBlock(_Fragment, null, _renderList(status, (item) => {
                          return _createElementVNode("option", {
                            key: item.valor,
                            value: item.valor
                          }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_32)
                        }), 64 /* STABLE_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formulario.statusAtividade]
                      ])
                    ]),
                    _cache[52] || (_cache[52] = _createElementVNode("p", null, "Planejado · Em andamento · Concluída · Suspensa · Cancelada", -1 /* CACHED */))
                  ]),
                  _cache[54] || (_cache[54] = _createElementVNode("p", { class: "activities-form-hint" }, "A previsão e a conclusão não podem ser anteriores à data de início.", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_33, [
                    _cache[53] || (_cache[53] = _createElementVNode("p", null, "Planejado · Em andamento · Concluída · Suspensa · Cancelada", -1 /* CACHED */)),
                    _createElementVNode("div", null, [
                      _createElementVNode("button", {
                        class: "activities-secondary",
                        type: "button",
                        onClick: _cache[21] || (_cache[21] = $event => (modalAtividade.value = false))
                      }, "Cancelar"),
                      _createElementVNode("button", {
                        class: "activities-primary",
                        type: "submit",
                        disabled: salvando.value
                      }, _toDisplayString(salvando.value ? 'Salvando…' : atividadeEmEdicao.value ? 'Salvar alterações' : 'Salvar atividade'), 9 /* TEXT, PROPS */, _hoisted_34)
                    ])
                  ])
                ], 544 /* NEED_HYDRATION, NEED_PATCH */)
              ])
            ]))
          : _createCommentVNode("v-if", true),
        _cache[58] || (_cache[58] = _createElementVNode("footer", { class: "activities-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-c9061ccf"
export default componente
