import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, withCtx as _withCtx, renderList as _renderList, vModelSelect as _vModelSelect, withDirectives as _withDirectives, withModifiers as _withModifiers, createBlock as _createBlock, normalizeClass as _normalizeClass, vModelText as _vModelText } from "../../vendor/vue.js"

const _hoisted_1 = { class: "projects-shell" }
const _hoisted_2 = { class: "projects-layout" }
const _hoisted_3 = { class: "projects-content app-content" }
const _hoisted_4 = { class: "projects-breadcrumb app-breadcrumb" }
const _hoisted_5 = ["value"]
const _hoisted_6 = ["value"]
const _hoisted_7 = { class: "projects-table-card" }
const _hoisted_8 = ["onClick"]
const _hoisted_9 = { class: "projects-count" }
const _hoisted_10 = { class: "projects-actions" }
const _hoisted_11 = ["onClick"]
const _hoisted_12 = ["onClick"]
const _hoisted_13 = ["onClick"]
const _hoisted_14 = { key: 0 }
const _hoisted_15 = { key: 1 }
const _hoisted_16 = ["disabled"]
const _hoisted_17 = ["disabled"]
const _hoisted_18 = {
  class: "projects-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "titulo-modal-projeto"
}
const _hoisted_19 = { id: "titulo-modal-projeto" }
const _hoisted_20 = { class: "projects-modal-intro" }
const _hoisted_21 = ["value"]
const _hoisted_22 = ["value"]
const _hoisted_23 = { class: "projects-form-grid projects-form-grid--three" }
const _hoisted_24 = { class: "projects-form-grid" }
const _hoisted_25 = ["value"]
const _hoisted_26 = { class: "projects-form-actions" }
const _hoisted_27 = ["disabled"]
const _hoisted_28 = {
  key: 1,
  class: "projects-empty"
}
const _hoisted_29 = { class: "projects-detail-meta" }
const _hoisted_30 = { class: "projects-tag" }
const _hoisted_31 = { class: "projects-detail-actions" }
const _hoisted_32 = {
  class: "projects-tabs",
  "aria-label": "Seções do projeto"
}
const _hoisted_33 = { class: "projects-detail-grid" }
const _hoisted_34 = { class: "projects-info-card" }
const _hoisted_35 = { key: 0 }
const _hoisted_36 = { key: 1 }
const _hoisted_37 = { class: "projects-info-card" }
const _hoisted_38 = { class: "projects-metric" }
const _hoisted_39 = { class: "projects-info-card projects-results" }
const _hoisted_40 = { key: 0 }
const _hoisted_41 = { key: 1 }
const _hoisted_42 = {
  key: 1,
  class: "projects-info-card"
}
const _hoisted_43 = { key: 0 }
const _hoisted_44 = {
  key: 2,
  class: "projects-info-card"
}
const _hoisted_45 = { key: 0 }

import AppPagination from '../comum/AppPagination.vue.js'
import AppProgress from '../comum/AppProgress.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, onUnmounted, reactive, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'


const componente = {
  __name: 'ProjetosAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const projetos = ref([])
const programas = ref([])
const usuarios = ref([])
const responsaveisEdicao = ref([])
const selecionado = ref(null)
const paginacao = ref({ pagina: 1, limite: 10, total: 0 })
const pagina = ref(1)
const carregando = ref(true)
const salvando = ref(false)
const erro = ref('')
const modo = ref('lista')
const abaDetalhe = ref('geral')
const filtro = reactive({ busca: '', idPrograma: '', statusProjeto: '' })
let temporizadorBusca = null
const formulario = reactive({
  nomeProjeto: '', idPrograma: '', idResponsavel: '', descricao: '', dataInicio: '',
  dataFimPrevista: '', dataConclusao: '', statusProjeto: 'planejado'
})

const status = [
  { valor: 'planejado', rotulo: 'Planejado' },
  { valor: 'em_andamento', rotulo: 'Em andamento' },
  { valor: 'concluido', rotulo: 'Concluído' },
  { valor: 'suspenso', rotulo: 'Suspenso' },
  { valor: 'cancelado', rotulo: 'Cancelado' }
]
const progresso = computed(() => selecionado.value?.totalAtividades
  ? Math.round(selecionado.value.atividadesConcluidas * 100 / selecionado.value.totalAtividades)
  : 0)

function lerRota() {
  const partes = window.location.hash.slice(1).split('/')
  if (partes.length === 1) return { modo: 'lista' }
  if (partes[1] === 'novo') return { modo: 'novo' }
  return { modo: partes[2] === 'editar' ? 'editar' : 'detalhe', id: partes[1] }
}

function navegar(destino) {
  if (window.location.hash === `#${destino}`) {
    atualizarRota()
    return
  }
  emit('navegar', destino)
}

function atualizarRota() {
  const rota = lerRota()
  modo.value = rota.modo
  erro.value = ''
  if (rota.modo === 'novo') {
    selecionado.value = null
    limparFormulario()
  } else if (rota.id) carregarDetalhe(rota.id)
  else carregarProjetos(1)
}

async function carregarProjetos(numeroPagina = pagina.value) {
  carregando.value = true
  erro.value = ''
  try {
    const resultado = await api.listarProjetos({
      pagina: numeroPagina,
      limite: paginacao.value.limite,
      busca: filtro.busca.trim(),
      idPrograma: filtro.idPrograma,
      statusProjeto: filtro.statusProjeto
    })
    projetos.value = await Promise.all(resultado.dados.map(async (projeto) => {
      try {
        const detalhe = await api.obterProjeto(projeto.idProjeto)
        const responsaveis = detalhe.responsaveis || []
        return {
          ...projeto,
          totalAtividades: detalhe.totalAtividades ?? null,
          nomesResponsaveis: responsaveis.map((item) => [item.nome, item.sobrenome].filter(Boolean).join(' ')).filter(Boolean)
        }
      } catch {
        return { ...projeto, totalAtividades: null, nomesResponsaveis: [] }
      }
    }))
    paginacao.value = resultado.paginacao
    pagina.value = resultado.paginacao.pagina
  } catch (falha) {
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
}

function pesquisar() {
  clearTimeout(temporizadorBusca)
  carregarProjetos(1)
}

function buscarAoDigitar() {
  clearTimeout(temporizadorBusca)
  temporizadorBusca = setTimeout(() => carregarProjetos(1), 300)
}

async function carregarDetalhe(idProjeto) {
  carregando.value = true
  erro.value = ''
  try {
    selecionado.value = await api.obterProjeto(idProjeto)
    if (modo.value === 'editar') preencherFormulario(selecionado.value)
  } catch (falha) {
    selecionado.value = null
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
}

function rotuloStatus(valor) { return status.find((item) => item.valor === valor)?.rotulo || valor }
function rotuloStatusAtividade(valor) {
  return ({ a_fazer: 'Planejado', em_andamento: 'Em andamento', concluida: 'Concluída', bloqueada: 'Suspensa', cancelada: 'Cancelada' })[valor] || valor || 'Não informada'
}
function rotuloStatusParticipacao(valor) {
  return ({ ativa: 'Ativa', desligada: 'Desligada', suspensa: 'Suspensa' })[valor] || valor
}
function formatarData(valor) {
  if (!valor) return 'Não informada'
  const texto = String(valor)
  const data = new Date(texto.includes('T') ? texto : `${texto}T00:00:00`)
  return Number.isNaN(data.getTime()) ? 'Não informada' : data.toLocaleDateString('pt-BR')
}
function formatarPeriodo(projeto) {
  if (!projeto.dataInicio && !projeto.dataFimPrevista) return 'Não definido'
  return `${formatarData(projeto.dataInicio)} – ${formatarData(projeto.dataFimPrevista)}`
}
function limparFormulario() {
  Object.assign(formulario, {
    nomeProjeto: '', idPrograma: '', idResponsavel: '', descricao: '', dataInicio: '',
    dataFimPrevista: '', dataConclusao: '', statusProjeto: 'planejado'
  })
}
function preencherFormulario(projeto) {
  Object.assign(formulario, {
    nomeProjeto: projeto.nomeProjeto,
    idPrograma: projeto.idPrograma ? String(projeto.idPrograma) : '',
    descricao: projeto.descricao || '',
    dataInicio: projeto.dataInicio || '',
    dataFimPrevista: projeto.dataFimPrevista || '',
    dataConclusao: projeto.dataConclusao || '',
    statusProjeto: projeto.statusProjeto
  })
}
function novoProjeto() {
  erro.value = ''
  selecionado.value = null
  responsaveisEdicao.value = []
  limparFormulario()
  modo.value = 'novo'
}
function abrirProjeto(projeto) { navegar(`projetos/${projeto.idProjeto}`) }
async function editarProjeto(projeto = selecionado.value) {
  if (!projeto) return
  erro.value = ''
  try {
    const resposta = await api.listarResponsaveis({ idProjeto: String(projeto.idProjeto), statusVinculo: 'em_exercicio', limite: 100 })
    responsaveisEdicao.value = resposta.dados
    for (const responsavel of resposta.dados) {
      if (!usuarios.value.some((usuario) => String(usuario.idUsuario) === String(responsavel.idUsuario))) {
        usuarios.value.push({ idUsuario: responsavel.idUsuario, nome: responsavel.nomeUsuario, sobrenome: '' })
      }
    }
  } catch (falha) {
    erro.value = falha.message
    return
  }
  selecionado.value = projeto
  preencherFormulario(projeto)
  formulario.idResponsavel = responsaveisEdicao.value[0] ? String(responsaveisEdicao.value[0].idUsuario) : ''
  modo.value = 'editar'
}

async function salvarResponsavelProjeto(idProjeto) {
  const responsaveisAtuais = responsaveisEdicao.value
  const idEscolhido = String(formulario.idResponsavel || '')
  if (String(responsaveisAtuais[0]?.idUsuario || '') === idEscolhido) return
  let novoVinculo = null
  const vinculosEncerrados = []
  try {
    if (idEscolhido) novoVinculo = await api.criarResponsavel({ idUsuario: idEscolhido, idProjeto })
    for (const responsavel of responsaveisAtuais) {
      await api.atualizarResponsavel(responsavel.idResponsabilidade, { dataEncerramento: new Date().toISOString() })
      vinculosEncerrados.push(responsavel)
    }
  } catch (falha) {
    const errosRestauracao = []
    if (novoVinculo?.idResponsabilidade) {
      try { await api.atualizarResponsavel(novoVinculo.idResponsabilidade, { dataEncerramento: new Date().toISOString() }) }
      catch (erroRestauracao) { errosRestauracao.push(erroRestauracao.message) }
    }
    for (const responsavel of vinculosEncerrados) {
      try { await api.atualizarResponsavel(responsavel.idResponsabilidade, { dataEncerramento: null }) }
      catch (erroRestauracao) { errosRestauracao.push(erroRestauracao.message) }
    }
    if (errosRestauracao.length) throw new Error(`${falha.message} A restauração dos vínculos também falhou: ${errosRestauracao.join('; ')}`)
    throw falha
  }
}

async function salvarProjeto() {
  salvando.value = true
  erro.value = ''
  const dados = {
    nomeProjeto: formulario.nomeProjeto.trim(),
    idPrograma: formulario.idPrograma || null,
    descricao: formulario.descricao.trim() || null,
    dataInicio: formulario.dataInicio || null,
    dataFimPrevista: formulario.dataFimPrevista || null,
    dataConclusao: formulario.dataConclusao || null,
    statusProjeto: formulario.statusProjeto
  }
  try {
    const criando = modo.value === 'novo'
    let avisoVinculo = ''
    if (criando) {
      const criado = await api.criarProjeto(dados)
      if (formulario.idResponsavel) {
        try {
          await api.criarResponsavel({ idUsuario: formulario.idResponsavel, idProjeto: criado.idProjeto })
        } catch (falhaVinculo) {
          avisoVinculo = `Projeto criado, mas não foi possível vincular o responsável: ${falhaVinculo.message}`
        }
      }
    }
    else {
      await api.atualizarProjeto(selecionado.value.idProjeto, dados)
      await salvarResponsavelProjeto(selecionado.value.idProjeto)
    }
    modo.value = 'lista'
    await carregarProjetos(criando ? 1 : pagina.value)
    if (avisoVinculo) erro.value = avisoVinculo
  } catch (falha) {
    erro.value = falha.message
  } finally {
    salvando.value = false
  }
}

async function excluirProjeto(projeto = selecionado.value) {
  if (!projeto) return
  if (!window.confirm(`Excluir o projeto “${projeto.nomeProjeto}”? Ele deixará de aparecer nas listagens e seus dados relacionados serão preservados.`)) return
  try {
    await api.excluirProjeto(projeto.idProjeto)
    navegar('projetos')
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
    const [respostaProgramas, respostaUsuarios] = await Promise.all([
      api.listarProgramas({ pagina: 1, limite: 100 }),
      api.listarUsuarios({ pagina: 1, limite: 100, statusConta: 'ativa' })
    ])
    programas.value = respostaProgramas.dados
    usuarios.value = respostaUsuarios.dados
  } catch (falha) { erro.value = falha.message }
  window.addEventListener('hashchange', atualizarRota)
  atualizarRota()
})
onUnmounted(() => {
  window.removeEventListener('hashchange', atualizarRota)
  clearTimeout(temporizadorBusca)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "projects-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "projects-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _createElementVNode("div", _hoisted_4, [
          _cache[25] || (_cache[25] = _createTextVNode("Administração ", -1 /* CACHED */)),
          _cache[26] || (_cache[26] = _createElementVNode("span", null, "/", -1 /* CACHED */)),
          _cache[27] || (_cache[27] = _createTextVNode()),
          _createElementVNode("button", {
            type: "button",
            onClick: _cache[0] || (_cache[0] = $event => (navegar('projetos')))
          }, "Projetos"),
          (modo.value !== 'lista')
            ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                _cache[24] || (_cache[24] = _createElementVNode("span", null, "/", -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(modo.value === 'novo' ? 'Novo projeto' : modo.value === 'editar' ? 'Editar projeto' : selecionado.value?.nomeProjeto), 1 /* TEXT */)
              ], 64 /* STABLE_FRAGMENT */))
            : _createCommentVNode("v-if", true)
        ]),
        (modo.value !== 'detalhe')
          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
              _createVNode(PageHeading, { class: "projects-heading" }, {
                default: _withCtx(() => [
                  _cache[29] || (_cache[29] = _createElementVNode("div", null, [
                    _createElementVNode("h1", null, "Projetos"),
                    _createElementVNode("p", null, "Consulte e gerencie os projetos da instituição.")
                  ], -1 /* CACHED */)),
                  _createElementVNode("button", {
                    class: "projects-primary projects-create app-button app-button--admin app-button--primario",
                    type: "button",
                    onClick: novoProjeto
                  }, [...(_cache[28] || (_cache[28] = [
                    _createElementVNode("span", { "aria-hidden": "true" }, "+", -1 /* CACHED */),
                    _createTextVNode(" Novo projeto", -1 /* CACHED */)
                  ]))])
                ]),
                _: 1 /* STABLE */
              }),
              _createElementVNode("form", {
                class: "projects-filters",
                onSubmit: _withModifiers(pesquisar, ["prevent"])
              }, [
                _createElementVNode("label", null, [
                  _cache[30] || (_cache[30] = _createTextVNode("Buscar projeto", -1 /* CACHED */)),
                  _createVNode(SearchInput, {
                    modelValue: filtro.busca,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtro.busca) = $event)),
                    type: "search",
                    placeholder: "Nome do projeto",
                    onInput: buscarAoDigitar
                  }, null, 8 /* PROPS */, ["modelValue"])
                ]),
                _createElementVNode("label", null, [
                  _cache[32] || (_cache[32] = _createTextVNode("Programa", -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("select", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filtro.idPrograma) = $event)),
                    onChange: pesquisar
                  }, [
                    _cache[31] || (_cache[31] = _createElementVNode("option", { value: "" }, "Todos os programas", -1 /* CACHED */)),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(programas.value, (programa) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: programa.idPrograma,
                        value: String(programa.idPrograma)
                      }, _toDisplayString(programa.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_5))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                    [_vModelSelect, filtro.idPrograma]
                  ])
                ]),
                _createElementVNode("label", null, [
                  _cache[34] || (_cache[34] = _createTextVNode("Situação", -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("select", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filtro.statusProjeto) = $event)),
                    onChange: pesquisar
                  }, [
                    _cache[33] || (_cache[33] = _createElementVNode("option", { value: "" }, "Todas", -1 /* CACHED */)),
                    (_openBlock(), _createElementBlock(_Fragment, null, _renderList(status, (item) => {
                      return _createElementVNode("option", {
                        key: item.valor,
                        value: item.valor
                      }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_6)
                    }), 64 /* STABLE_FRAGMENT */))
                  ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                    [_vModelSelect, filtro.statusProjeto]
                  ])
                ])
              ], 32 /* NEED_HYDRATION */),
              (erro.value)
                ? (_openBlock(), _createBlock(FeedbackState, {
                    key: 0,
                    tag: "p",
                    tipo: "erro",
                    class: "projects-error"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                    ]),
                    _: 1 /* STABLE */
                  }))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_7, [
                _createVNode(AppTable, { class: "projects-table-scroll" }, {
                  default: _withCtx(() => [
                    _createElementVNode("table", null, [
                      _cache[37] || (_cache[37] = _createElementVNode("thead", null, [
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, "PROJETO"),
                          _createElementVNode("th", null, "RESPONSÁVEL"),
                          _createElementVNode("th", null, "PROGRAMA"),
                          _createElementVNode("th", { class: "projects-count" }, "ATIVIDADES"),
                          _createElementVNode("th", null, "SITUAÇÃO"),
                          _createElementVNode("th", null, "FIM PREVISTO"),
                          _createElementVNode("th", null, "AÇÕES")
                        ])
                      ], -1 /* CACHED */)),
                      _createElementVNode("tbody", null, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetos.value, (projeto) => {
                          return (_openBlock(), _createElementBlock("tr", {
                            key: projeto.idProjeto
                          }, [
                            _createElementVNode("td", null, [
                              _createElementVNode("button", {
                                class: "projects-name",
                                type: "button",
                                onClick: $event => (abrirProjeto(projeto))
                              }, _toDisplayString(projeto.nomeProjeto), 9 /* TEXT, PROPS */, _hoisted_8),
                              _createElementVNode("small", null, "Projeto #" + _toDisplayString(projeto.idProjeto), 1 /* TEXT */)
                            ]),
                            _createElementVNode("td", null, _toDisplayString(projeto.nomesResponsaveis?.length ? projeto.nomesResponsaveis.join(', ') : 'Não atribuído'), 1 /* TEXT */),
                            _createElementVNode("td", null, _toDisplayString(projeto.nomePrograma || 'Sem programa vinculado'), 1 /* TEXT */),
                            _createElementVNode("td", _hoisted_9, _toDisplayString(projeto.totalAtividades ?? '—'), 1 /* TEXT */),
                            _createElementVNode("td", null, [
                              _createVNode(StatusChip, {
                                situacao: projeto.statusProjeto,
                                class: _normalizeClass(["projects-status", `projects-status--${projeto.statusProjeto}`])
                              }, {
                                default: _withCtx(() => [
                                  _createTextVNode(_toDisplayString(rotuloStatus(projeto.statusProjeto)), 1 /* TEXT */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao", "class"])
                            ]),
                            _createElementVNode("td", null, _toDisplayString(formatarData(projeto.dataFimPrevista)), 1 /* TEXT */),
                            _createElementVNode("td", _hoisted_10, [
                              _createElementVNode("button", {
                                type: "button",
                                onClick: $event => (abrirProjeto(projeto))
                              }, "Abrir", 8 /* PROPS */, _hoisted_11),
                              _createElementVNode("button", {
                                type: "button",
                                onClick: $event => (editarProjeto(projeto))
                              }, "Editar", 8 /* PROPS */, _hoisted_12),
                              _createElementVNode("button", {
                                type: "button",
                                onClick: $event => (excluirProjeto(projeto))
                              }, "Excluir", 8 /* PROPS */, _hoisted_13)
                            ])
                          ]))
                        }), 128 /* KEYED_FRAGMENT */)),
                        (carregando.value)
                          ? (_openBlock(), _createElementBlock("tr", _hoisted_14, [...(_cache[35] || (_cache[35] = [
                              _createElementVNode("td", {
                                colspan: "7",
                                class: "projects-empty"
                              }, "Carregando projetos…", -1 /* CACHED */)
                            ]))]))
                          : (!projetos.value.length)
                            ? (_openBlock(), _createElementBlock("tr", _hoisted_15, [...(_cache[36] || (_cache[36] = [
                                _createElementVNode("td", {
                                  colspan: "7",
                                  class: "projects-empty"
                                }, "Nenhum projeto encontrado para os filtros selecionados.", -1 /* CACHED */)
                              ]))]))
                            : _createCommentVNode("v-if", true)
                      ])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }),
                _createVNode(AppPagination, {
                  tag: "div",
                  class: "projects-table-footer"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("span", null, _toDisplayString(paginacao.value.total ? `Exibindo ${(pagina.value - 1) * paginacao.value.limite + 1}–${Math.min(pagina.value * paginacao.value.limite, paginacao.value.total)} de ${paginacao.value.total} projetos` : 'Nenhum projeto cadastrado'), 1 /* TEXT */),
                    _createElementVNode("div", null, [
                      _createElementVNode("button", {
                        type: "button",
                        disabled: pagina.value <= 1 || carregando.value,
                        onClick: _cache[4] || (_cache[4] = $event => (carregarProjetos(pagina.value - 1)))
                      }, "Anterior", 8 /* PROPS */, _hoisted_16),
                      _createElementVNode("span", null, _toDisplayString(pagina.value) + " / " + _toDisplayString(Math.max(1, Math.ceil(paginacao.value.total / paginacao.value.limite))), 1 /* TEXT */),
                      _createElementVNode("button", {
                        type: "button",
                        disabled: pagina.value >= Math.ceil(paginacao.value.total / paginacao.value.limite) || carregando.value,
                        onClick: _cache[5] || (_cache[5] = $event => (carregarProjetos(pagina.value + 1)))
                      }, "Próxima", 8 /* PROPS */, _hoisted_17)
                    ])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _cache[38] || (_cache[38] = _createElementVNode("aside", { class: "projects-note" }, [
                _createElementVNode("h2", null, "Programa → Projeto → Atividades"),
                _createElementVNode("p", null, "Abra um projeto para consultar responsáveis, participantes, atividades e metas vinculadas.")
              ], -1 /* CACHED */))
            ], 64 /* STABLE_FRAGMENT */))
          : _createCommentVNode("v-if", true),
        (modo.value === 'novo' || modo.value === 'editar')
          ? (_openBlock(), _createElementBlock("div", {
              key: 1,
              class: "projects-modal-backdrop",
              onClick: _cache[17] || (_cache[17] = _withModifiers($event => (modo.value = 'lista'), ["self"]))
            }, [
              _createElementVNode("section", _hoisted_18, [
                _createElementVNode("button", {
                  class: "projects-modal-close",
                  type: "button",
                  "aria-label": "Fechar",
                  onClick: _cache[6] || (_cache[6] = $event => (modo.value = 'lista'))
                }, "×"),
                _createElementVNode("h2", _hoisted_19, _toDisplayString(modo.value === 'novo' ? 'Novo projeto' : 'Editar projeto'), 1 /* TEXT */),
                _createElementVNode("p", _hoisted_20, _toDisplayString(modo.value === 'novo' ? 'Cadastre um projeto e vincule-o a um programa.' : `Atualize as informações de ${selecionado.value?.nomeProjeto || 'projeto'}.`), 1 /* TEXT */),
                (erro.value)
                  ? (_openBlock(), _createBlock(FeedbackState, {
                      key: 0,
                      tag: "p",
                      tipo: "erro",
                      class: "projects-error"
                    }, {
                      default: _withCtx(() => [
                        _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("form", {
                  class: "projects-form-card projects-modal-form",
                  onSubmit: _withModifiers(salvarProjeto, ["prevent"])
                }, [
                  _createElementVNode("label", null, [
                    _cache[39] || (_cache[39] = _createTextVNode("Nome do projeto *", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((formulario.nomeProjeto) = $event)),
                      required: "",
                      maxlength: "300"
                    }, null, 512 /* NEED_PATCH */), [
                      [
                        _vModelText,
                        formulario.nomeProjeto,
                        void 0,
                        { trim: true }
                      ]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[41] || (_cache[41] = _createTextVNode("Programa", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formulario.idPrograma) = $event))
                    }, [
                      _cache[40] || (_cache[40] = _createElementVNode("option", { value: "" }, "Sem programa vinculado", -1 /* CACHED */)),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(programas.value, (programa) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: programa.idPrograma,
                          value: String(programa.idPrograma)
                        }, _toDisplayString(programa.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_21))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.idPrograma]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[43] || (_cache[43] = _createTextVNode("Responsável", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((formulario.idResponsavel) = $event))
                    }, [
                      _cache[42] || (_cache[42] = _createElementVNode("option", { value: "" }, "Sem responsável", -1 /* CACHED */)),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuarios.value, (usuario) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: usuario.idUsuario,
                          value: String(usuario.idUsuario)
                        }, _toDisplayString(usuario.nome) + " " + _toDisplayString(usuario.sobrenome || ''), 9 /* TEXT, PROPS */, _hoisted_22))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.idResponsavel]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[44] || (_cache[44] = _createTextVNode("Descrição", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("textarea", {
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formulario.descricao) = $event)),
                      rows: "3"
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelText, formulario.descricao]
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_23, [
                    _createElementVNode("label", null, [
                      _cache[45] || (_cache[45] = _createTextVNode("Data de início", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((formulario.dataInicio) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataInicio]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[46] || (_cache[46] = _createTextVNode("Fim previsto", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formulario.dataFimPrevista) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataFimPrevista]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[47] || (_cache[47] = _createTextVNode("Data da conclusão", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((formulario.dataConclusao) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataConclusao]
                      ])
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_24, [
                    _createElementVNode("label", null, [
                      _cache[48] || (_cache[48] = _createTextVNode("Situação", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formulario.statusProjeto) = $event))
                      }, [
                        (_openBlock(), _createElementBlock(_Fragment, null, _renderList(status, (item) => {
                          return _createElementVNode("option", {
                            key: item.valor,
                            value: item.valor
                          }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_25)
                        }), 64 /* STABLE_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formulario.statusProjeto]
                      ])
                    ]),
                    _cache[49] || (_cache[49] = _createElementVNode("p", { class: "projects-hint projects-status-help" }, [
                      _createTextVNode("Planejado · Em andamento · Concluído"),
                      _createElementVNode("br"),
                      _createTextVNode("Suspenso · Cancelado")
                    ], -1 /* CACHED */))
                  ]),
                  _cache[50] || (_cache[50] = _createElementVNode("p", { class: "projects-hint" }, "A previsão e a conclusão não podem ser anteriores à data de início.", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_26, [
                    (modo.value === 'editar')
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          class: "projects-danger",
                          type: "button",
                          onClick: _cache[15] || (_cache[15] = $event => (excluirProjeto()))
                        }, "Excluir projeto"))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("button", {
                      class: "program-secondary",
                      type: "button",
                      onClick: _cache[16] || (_cache[16] = $event => (modo.value = 'lista'))
                    }, "Cancelar"),
                    _createElementVNode("button", {
                      class: "program-primary",
                      type: "submit",
                      disabled: salvando.value
                    }, _toDisplayString(salvando.value ? 'Salvando…' : modo.value === 'novo' ? 'Salvar projeto' : 'Salvar alterações'), 9 /* TEXT, PROPS */, _hoisted_27)
                  ])
                ], 32 /* NEED_HYDRATION */)
              ])
            ]))
          : _createCommentVNode("v-if", true),
        (modo.value === 'detalhe')
          ? (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
              (erro.value)
                ? (_openBlock(), _createBlock(FeedbackState, {
                    key: 0,
                    tag: "p",
                    tipo: "erro",
                    class: "projects-error"
                  }, {
                    default: _withCtx(() => [
                      _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                    ]),
                    _: 1 /* STABLE */
                  }))
                : _createCommentVNode("v-if", true),
              (carregando.value)
                ? (_openBlock(), _createElementBlock("p", _hoisted_28, "Carregando projeto…"))
                : (selecionado.value)
                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                      _createVNode(PageHeading, { class: "projects-heading projects-detail-heading" }, {
                        default: _withCtx(() => [
                          _createElementVNode("div", null, [
                            _createElementVNode("h1", null, _toDisplayString(selecionado.value.nomeProjeto), 1 /* TEXT */),
                            _createElementVNode("p", _hoisted_29, [
                              _cache[51] || (_cache[51] = _createElementVNode("span", { class: "projects-tag" }, "Projeto", -1 /* CACHED */)),
                              _createElementVNode("span", _hoisted_30, "ID: " + _toDisplayString(selecionado.value.idProjeto), 1 /* TEXT */),
                              _createVNode(StatusChip, {
                                situacao: selecionado.value.statusProjeto,
                                class: _normalizeClass(["projects-status", `projects-status--${selecionado.value.statusProjeto}`])
                              }, {
                                default: _withCtx(() => [
                                  _createTextVNode(_toDisplayString(rotuloStatus(selecionado.value.statusProjeto)), 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              }, 8 /* PROPS */, ["situacao", "class"]),
                              _createElementVNode("span", null, "Programa: " + _toDisplayString(selecionado.value.nomePrograma || 'Não vinculado'), 1 /* TEXT */)
                            ])
                          ])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createElementVNode("div", _hoisted_31, [
                        _createElementVNode("button", {
                          class: "projects-secondary app-button app-button--admin",
                          type: "button",
                          onClick: _cache[18] || (_cache[18] = $event => (editarProjeto()))
                        }, "Editar projeto"),
                        _createElementVNode("button", {
                          class: "projects-danger",
                          type: "button",
                          onClick: _cache[19] || (_cache[19] = $event => (excluirProjeto()))
                        }, "Excluir projeto"),
                        _createElementVNode("span", null, _toDisplayString(formatarPeriodo(selecionado.value)), 1 /* TEXT */)
                      ]),
                      _createElementVNode("nav", _hoisted_32, [
                        _createElementVNode("button", {
                          class: _normalizeClass({ selected: abaDetalhe.value === 'geral' }),
                          type: "button",
                          onClick: _cache[20] || (_cache[20] = $event => (abaDetalhe.value = 'geral'))
                        }, "Visão geral", 2 /* CLASS */),
                        _createElementVNode("button", {
                          class: _normalizeClass({ selected: abaDetalhe.value === 'atividades' }),
                          type: "button",
                          onClick: _cache[21] || (_cache[21] = $event => (abaDetalhe.value = 'atividades'))
                        }, "Cronograma & Atividades", 2 /* CLASS */),
                        _createElementVNode("button", {
                          class: _normalizeClass({ selected: abaDetalhe.value === 'participantes' }),
                          type: "button",
                          onClick: _cache[22] || (_cache[22] = $event => (abaDetalhe.value = 'participantes'))
                        }, "Participantes", 2 /* CLASS */)
                      ]),
                      (abaDetalhe.value === 'geral')
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                            _createElementVNode("div", _hoisted_33, [
                              _createElementVNode("section", _hoisted_34, [
                                _cache[52] || (_cache[52] = _createElementVNode("h2", null, "Sobre o projeto", -1 /* CACHED */)),
                                _createElementVNode("p", null, _toDisplayString(selecionado.value.descricao || 'Nenhuma descrição cadastrada.'), 1 /* TEXT */),
                                _cache[53] || (_cache[53] = _createElementVNode("h3", null, "Responsáveis", -1 /* CACHED */)),
                                (selecionado.value.responsaveis?.length)
                                  ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList(selecionado.value.responsaveis, (responsavel) => {
                                      return (_openBlock(), _createElementBlock("p", {
                                        key: responsavel.nome + responsavel.funcao
                                      }, [
                                        _createTextVNode(_toDisplayString(responsavel.nome) + " " + _toDisplayString(responsavel.sobrenome), 1 /* TEXT */),
                                        (responsavel.funcao)
                                          ? (_openBlock(), _createElementBlock("span", _hoisted_35, " · " + _toDisplayString(responsavel.funcao), 1 /* TEXT */))
                                          : _createCommentVNode("v-if", true)
                                      ]))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  : (_openBlock(), _createElementBlock("p", _hoisted_36, "Nenhum responsável vinculado."))
                              ]),
                              _createElementVNode("section", _hoisted_37, [
                                _cache[54] || (_cache[54] = _createElementVNode("h2", null, "Atividades concluídas", -1 /* CACHED */)),
                                _createElementVNode("strong", _hoisted_38, _toDisplayString(selecionado.value.atividadesConcluidas) + " de " + _toDisplayString(selecionado.value.totalAtividades), 1 /* TEXT */),
                                _createVNode(AppProgress, {
                                  valor: progresso.value,
                                  "aria-label": "Atividades conclu?das"
                                }, null, 8 /* PROPS */, ["valor"]),
                                _createElementVNode("small", null, _toDisplayString(progresso.value) + "% das atividades concluídas", 1 /* TEXT */),
                                _createElementVNode("a", {
                                  href: "#atividades",
                                  onClick: _cache[23] || (_cache[23] = _withModifiers($event => (navegar('atividades')), ["prevent"]))
                                }, "Gerenciar cronograma →")
                              ])
                            ]),
                            _createElementVNode("section", _hoisted_39, [
                              _createElementVNode("div", null, [
                                _cache[55] || (_cache[55] = _createElementVNode("h2", null, "Metas e resultados", -1 /* CACHED */)),
                                _createElementVNode("p", null, _toDisplayString(selecionado.value.metas) + " " + _toDisplayString(selecionado.value.metas === 1 ? 'meta cadastrada' : 'metas cadastradas') + " · " + _toDisplayString(selecionado.value.participantesAtivos) + " " + _toDisplayString(selecionado.value.participantesAtivos === 1 ? 'participante ativo' : 'participantes ativos'), 1 /* TEXT */),
                                (selecionado.value.ultimaAtualizacao)
                                  ? (_openBlock(), _createElementBlock("small", _hoisted_40, "Última atualização: " + _toDisplayString(formatarData(selecionado.value.ultimaAtualizacao.dataAtualizacao)) + " · " + _toDisplayString(selecionado.value.ultimaAtualizacao.nomeUsuario), 1 /* TEXT */))
                                  : (_openBlock(), _createElementBlock("small", _hoisted_41, "Nenhuma atualização registrada."))
                              ]),
                              _cache[56] || (_cache[56] = _createElementVNode("span", null, "Dados relacionados ao projeto", -1 /* CACHED */))
                            ])
                          ], 64 /* STABLE_FRAGMENT */))
                        : (abaDetalhe.value === 'atividades')
                          ? (_openBlock(), _createElementBlock("section", _hoisted_42, [
                              _cache[59] || (_cache[59] = _createElementVNode("h2", null, "Cronograma & Atividades", -1 /* CACHED */)),
                              _createVNode(AppTable, { class: "projects-related-scroll" }, {
                                default: _withCtx(() => [
                                  _createElementVNode("table", null, [
                                    _cache[58] || (_cache[58] = _createElementVNode("thead", null, [
                                      _createElementVNode("tr", null, [
                                        _createElementVNode("th", null, "ATIVIDADE"),
                                        _createElementVNode("th", null, "RESPONSÁVEL"),
                                        _createElementVNode("th", null, "FIM PREVISTO"),
                                        _createElementVNode("th", null, "SITUAÇÃO")
                                      ])
                                    ], -1 /* CACHED */)),
                                    _createElementVNode("tbody", null, [
                                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(selecionado.value.atividades, (atividade) => {
                                        return (_openBlock(), _createElementBlock("tr", {
                                          key: atividade.idAtividade
                                        }, [
                                          _createElementVNode("td", null, _toDisplayString(atividade.titulo), 1 /* TEXT */),
                                          _createElementVNode("td", null, _toDisplayString(atividade.nomeResponsavel || 'Não atribuído'), 1 /* TEXT */),
                                          _createElementVNode("td", null, _toDisplayString(formatarData(atividade.dataFimPrevista)), 1 /* TEXT */),
                                          _createElementVNode("td", null, _toDisplayString(rotuloStatusAtividade(atividade.statusAtividade)), 1 /* TEXT */)
                                        ]))
                                      }), 128 /* KEYED_FRAGMENT */)),
                                      (!selecionado.value.atividades?.length)
                                        ? (_openBlock(), _createElementBlock("tr", _hoisted_43, [...(_cache[57] || (_cache[57] = [
                                            _createElementVNode("td", {
                                              colspan: "4",
                                              class: "projects-empty"
                                            }, "Nenhuma atividade vinculada a este projeto.", -1 /* CACHED */)
                                          ]))]))
                                        : _createCommentVNode("v-if", true)
                                    ])
                                  ])
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]))
                          : (_openBlock(), _createElementBlock("section", _hoisted_44, [
                              _cache[62] || (_cache[62] = _createElementVNode("h2", null, "Participantes", -1 /* CACHED */)),
                              _createVNode(AppTable, { class: "projects-related-scroll" }, {
                                default: _withCtx(() => [
                                  _createElementVNode("table", null, [
                                    _cache[61] || (_cache[61] = _createElementVNode("thead", null, [
                                      _createElementVNode("tr", null, [
                                        _createElementVNode("th", null, "PARTICIPANTE"),
                                        _createElementVNode("th", null, "DATA DE INGRESSO"),
                                        _createElementVNode("th", null, "SITUAÇÃO")
                                      ])
                                    ], -1 /* CACHED */)),
                                    _createElementVNode("tbody", null, [
                                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(selecionado.value.participantes, (participante) => {
                                        return (_openBlock(), _createElementBlock("tr", {
                                          key: participante.idParticipacao
                                        }, [
                                          _createElementVNode("td", null, _toDisplayString(participante.nome) + " " + _toDisplayString(participante.sobrenome || ''), 1 /* TEXT */),
                                          _createElementVNode("td", null, _toDisplayString(formatarData(participante.dataIngresso)), 1 /* TEXT */),
                                          _createElementVNode("td", null, _toDisplayString(rotuloStatusParticipacao(participante.statusParticipacao)), 1 /* TEXT */)
                                        ]))
                                      }), 128 /* KEYED_FRAGMENT */)),
                                      (!selecionado.value.participantes?.length)
                                        ? (_openBlock(), _createElementBlock("tr", _hoisted_45, [...(_cache[60] || (_cache[60] = [
                                            _createElementVNode("td", {
                                              colspan: "3",
                                              class: "projects-empty"
                                            }, "Nenhum participante ativo neste projeto.", -1 /* CACHED */)
                                          ]))]))
                                        : _createCommentVNode("v-if", true)
                                    ])
                                  ])
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]))
                    ], 64 /* STABLE_FRAGMENT */))
                  : _createCommentVNode("v-if", true)
            ], 64 /* STABLE_FRAGMENT */))
          : _createCommentVNode("v-if", true),
        _cache[63] || (_cache[63] = _createElementVNode("footer", { class: "projects-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-4c3c2ba5"
export default componente
