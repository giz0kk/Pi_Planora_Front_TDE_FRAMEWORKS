import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, vModelSelect as _vModelSelect, withDirectives as _withDirectives, withModifiers as _withModifiers, createBlock as _createBlock, createCommentVNode as _createCommentVNode, normalizeClass as _normalizeClass, vModelText as _vModelText } from "../../vendor/vue.js"

const _hoisted_1 = { class: "programs-shell" }
const _hoisted_2 = { class: "programs-layout" }
const _hoisted_3 = { class: "programs-content app-content" }
const _hoisted_4 = { class: "programs-search" }
const _hoisted_5 = { class: "programs-status-filter" }
const _hoisted_6 = ["value"]
const _hoisted_7 = { class: "programs-table-card app-card" }
const _hoisted_8 = ["onClick"]
const _hoisted_9 = { class: "programs-count" }
const _hoisted_10 = { class: "programs-count" }
const _hoisted_11 = { class: "program-actions" }
const _hoisted_12 = ["onClick"]
const _hoisted_13 = ["onClick"]
const _hoisted_14 = ["onClick"]
const _hoisted_15 = { key: 0 }
const _hoisted_16 = { key: 1 }
const _hoisted_17 = ["disabled"]
const _hoisted_18 = ["disabled"]
const _hoisted_19 = {
  class: "program-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": 'titulo-modal-programa'
}
const _hoisted_20 = { id: "titulo-modal-programa" }
const _hoisted_21 = { class: "program-details" }
const _hoisted_22 = { class: "program-details__wide" }
const _hoisted_23 = { class: "program-modal-actions" }
const _hoisted_24 = { id: "titulo-modal-programa" }
const _hoisted_25 = ["value"]
const _hoisted_26 = { class: "program-form-grid program-form-grid--three" }
const _hoisted_27 = { class: "program-form-grid" }
const _hoisted_28 = ["value"]
const _hoisted_29 = { class: "program-modal-actions" }
const _hoisted_30 = ["disabled"]

import AppPagination from '../comum/AppPagination.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { onMounted, onUnmounted, reactive, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'


const componente = {
  __name: 'ProgramasAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const programas = ref([])
const usuarios = ref([])
const responsaveisEdicao = ref([])
let resumoAtividadesPromise = null
const paginacao = ref({ pagina: 1, limite: 10, total: 0 })
const pagina = ref(1)
const carregando = ref(true)
const salvando = ref(false)
const erro = ref('')
const modal = ref('')
const selecionado = ref(null)
const filtro = reactive({ busca: '', statusPrograma: '' })
let temporizadorBusca = null
const formulario = reactive({
  nomePrograma: '',
  descricao: '',
  dataInicio: '',
  dataFimPrevista: '',
  dataConclusao: '',
  statusPrograma: 'planejado',
  idResponsavel: ''
})

const status = [
  { valor: 'planejado', rotulo: 'Planejado' },
  { valor: 'em_andamento', rotulo: 'Em andamento' },
  { valor: 'concluido', rotulo: 'Concluído' },
  { valor: 'suspenso', rotulo: 'Suspenso' },
  { valor: 'cancelado', rotulo: 'Cancelado' }
]

async function listarTudo(listar, filtros = {}) {
  const dados = []
  let numeroPagina = 1
  let total = Infinity
  while (dados.length < total) {
    const resposta = await listar({ ...filtros, pagina: numeroPagina, limite: 100 })
    dados.push(...resposta.dados)
    total = resposta.paginacao.total
    if (!resposta.dados.length) break
    numeroPagina += 1
  }
  return dados
}

function carregarResumoAtividades() {
  if (!resumoAtividadesPromise) {
    resumoAtividadesPromise = Promise.all([
      listarTudo(api.listarProjetos),
      listarTudo(api.listarAtividades)
    ]).then(([todosProjetos, todasAtividades]) => {
      const projetoPorId = new Map(todosProjetos.map((projeto) => [String(projeto.idProjeto), String(projeto.idPrograma || '')]))
      const atividadesPorPrograma = {}
      for (const atividade of todasAtividades) {
        const idPrograma = projetoPorId.get(String(atividade.idProjeto))
        if (idPrograma) atividadesPorPrograma[idPrograma] = (atividadesPorPrograma[idPrograma] || 0) + 1
      }
      return atividadesPorPrograma
    }).catch((falha) => {
      resumoAtividadesPromise = null
      throw falha
    })
  }
  return resumoAtividadesPromise
}

async function carregarProgramas(numeroPagina = pagina.value) {
  carregando.value = true
  erro.value = ''
  try {
    const resultado = await api.listarProgramas({
      pagina: numeroPagina,
      limite: paginacao.value.limite,
      busca: filtro.busca.trim(),
      statusPrograma: filtro.statusPrograma
    })
    const [atividadesPorPrograma, respostasResponsaveis] = await Promise.all([
      carregarResumoAtividades(),
      Promise.all(resultado.dados.map((programa) => listarTudo(api.listarResponsaveis, {
        idPrograma: String(programa.idPrograma), statusVinculo: 'em_exercicio'
      })))
    ])
    programas.value = resultado.dados.map((programa, indice) => ({
      ...programa,
      totalAtividades: atividadesPorPrograma[String(programa.idPrograma)] || 0,
      nomesResponsaveis: respostasResponsaveis[indice].map((item) => item.nomeUsuario)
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
  carregarProgramas(1)
}

function buscarAoDigitar() {
  clearTimeout(temporizadorBusca)
  temporizadorBusca = setTimeout(() => carregarProgramas(1), 300)
}

function rotuloStatus(valor) {
  return status.find((item) => item.valor === valor)?.rotulo || valor
}

function formatarData(valor) {
  if (!valor) return '—'
  const data = new Date(`${valor}T00:00:00`)
  return Number.isNaN(data.getTime()) ? '—' : data.toLocaleDateString('pt-BR')
}

function formatarPeriodo(programa) {
  if (!programa.dataInicio && !programa.dataFimPrevista) return 'Não definido'
  return `${formatarData(programa.dataInicio)} — ${formatarData(programa.dataFimPrevista)}`
}

function limparFormulario() {
  Object.assign(formulario, {
    nomePrograma: '',
    descricao: '',
    dataInicio: '',
    dataFimPrevista: '',
    dataConclusao: '',
    statusPrograma: 'planejado',
    idResponsavel: ''
  })
}

function novoPrograma() {
  erro.value = ''
  selecionado.value = null
  responsaveisEdicao.value = []
  limparFormulario()
  modal.value = 'novo'
}

async function editarPrograma(programa) {
  erro.value = ''
  selecionado.value = programa
  try {
    const resposta = await api.listarResponsaveis({ idPrograma: String(programa.idPrograma), statusVinculo: 'em_exercicio', limite: 100 })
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
  Object.assign(formulario, {
    nomePrograma: programa.nomePrograma,
    descricao: programa.descricao || '',
    dataInicio: programa.dataInicio || '',
    dataFimPrevista: programa.dataFimPrevista || '',
    dataConclusao: programa.dataConclusao || '',
    statusPrograma: programa.statusPrograma,
    idResponsavel: responsaveisEdicao.value[0] ? String(responsaveisEdicao.value[0].idUsuario) : ''
  })
  modal.value = 'editar'
}

async function salvarResponsavelPrograma(idPrograma) {
  const responsaveisAtuais = responsaveisEdicao.value
  const idEscolhido = String(formulario.idResponsavel || '')
  if (String(responsaveisAtuais[0]?.idUsuario || '') === idEscolhido) return
  let novoVinculo = null
  const vinculosEncerrados = []
  try {
    if (idEscolhido) novoVinculo = await api.criarResponsavel({ idUsuario: idEscolhido, idPrograma })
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

function abrirPrograma(programa) {
  selecionado.value = programa
  modal.value = 'detalhe'
}

async function salvarPrograma() {
  salvando.value = true
  erro.value = ''
  const criando = modal.value === 'novo'
  const dados = {
    nomePrograma: formulario.nomePrograma.trim(),
    descricao: formulario.descricao.trim() || null,
    dataInicio: formulario.dataInicio || null,
    dataFimPrevista: formulario.dataFimPrevista || null,
    dataConclusao: formulario.dataConclusao || null,
    statusPrograma: formulario.statusPrograma
  }
  try {
    let avisoVinculo = ''
    if (criando) {
      const criado = await api.criarPrograma(dados)
      if (formulario.idResponsavel) {
        try {
          await api.criarResponsavel({ idUsuario: formulario.idResponsavel, idPrograma: criado.idPrograma })
        } catch (falhaVinculo) {
          avisoVinculo = `Programa criado, mas não foi possível vincular o responsável: ${falhaVinculo.message}`
        }
      }
    } else {
      await api.atualizarPrograma(selecionado.value.idPrograma, dados)
      await salvarResponsavelPrograma(selecionado.value.idPrograma)
    }
    modal.value = ''
    await carregarProgramas(criando ? 1 : pagina.value)
    if (avisoVinculo) erro.value = avisoVinculo
  } catch (falha) {
    erro.value = falha.message
  } finally {
    salvando.value = false
  }
}

async function excluirPrograma(programa) {
  const confirmar = window.confirm(`Excluir o programa “${programa.nomePrograma}”? Ele será removido das listagens, mas os dados relacionados serão preservados.`)
  if (!confirmar) return
  erro.value = ''
  try {
    await api.excluirPrograma(programa.idPrograma)
    if (programas.value.length === 1 && pagina.value > 1) await carregarProgramas(pagina.value - 1)
    else await carregarProgramas(pagina.value)
  } catch (falha) {
    erro.value = falha.message
  }
}

async function sair() {
  try {
    await auth.logout()
    emit('navegar', 'login')
  } catch (falha) {
    erro.value = falha.message
  }
}

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) {
    emit('navegar', 'login')
    return
  }
  if (window.location.hash === '#programas/novo') novoPrograma()
  try {
    const [, respostaUsuarios] = await Promise.all([
      carregarProgramas(1),
      api.listarUsuarios({ pagina: 1, limite: 100, statusConta: 'ativa' })
    ])
    usuarios.value = respostaUsuarios.dados
  } catch (falha) {
    erro.value = falha.message
  }
})
onUnmounted(() => clearTimeout(temporizadorBusca))

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "programs-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "programs-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[25] || (_cache[25] = _createElementVNode("div", { class: "programs-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Programas")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "programs-heading" }, {
          default: _withCtx(() => [
            _cache[17] || (_cache[17] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Programas"),
              _createElementVNode("p", null, "Organize os programas e acompanhe seus projetos.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "programs-create",
              type: "button",
              onClick: novoPrograma
            }, [...(_cache[16] || (_cache[16] = [
              _createElementVNode("span", null, "+", -1 /* CACHED */),
              _createTextVNode(" Novo programa", -1 /* CACHED */)
            ]))])
          ]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("form", {
          class: "programs-filters",
          onSubmit: _withModifiers(pesquisar, ["prevent"])
        }, [
          _createElementVNode("label", _hoisted_4, [
            _cache[18] || (_cache[18] = _createElementVNode("span", null, "Buscar programa", -1 /* CACHED */)),
            _createVNode(SearchInput, {
              modelValue: filtro.busca,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filtro.busca) = $event)),
              type: "search",
              placeholder: "Nome do programa",
              onInput: buscarAoDigitar
            }, null, 8 /* PROPS */, ["modelValue"])
          ]),
          _createElementVNode("label", _hoisted_5, [
            _cache[20] || (_cache[20] = _createElementVNode("span", null, "Situação", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtro.statusPrograma) = $event)),
              onChange: pesquisar
            }, [
              _cache[19] || (_cache[19] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(status, (item) => {
                return _createElementVNode("option", {
                  key: item.valor,
                  value: item.valor
                }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_6)
              }), 64 /* STABLE_FRAGMENT */))
            ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, filtro.statusPrograma]
            ])
          ])
        ], 32 /* NEED_HYDRATION */),
        (erro.value && !modal.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "programs-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        _createElementVNode("div", _hoisted_7, [
          _createVNode(AppTable, { class: "programs-table-scroll" }, {
            default: _withCtx(() => [
              _createElementVNode("table", null, [
                _cache[24] || (_cache[24] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "PROGRAMA"),
                    _createElementVNode("th", null, "RESPONSÁVEL"),
                    _createElementVNode("th", { class: "programs-count" }, "PROJETOS"),
                    _createElementVNode("th", { class: "programs-count" }, "ATIVIDADES"),
                    _createElementVNode("th", null, "SITUAÇÃO"),
                    _createElementVNode("th", null, "PERÍODO"),
                    _createElementVNode("th", null, "AÇÕES")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(programas.value, (programa) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: programa.idPrograma
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("button", {
                          class: "program-name",
                          type: "button",
                          onClick: $event => (abrirPrograma(programa))
                        }, _toDisplayString(programa.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_8),
                        _createElementVNode("small", null, _toDisplayString(programa.descricao || 'Sem descrição'), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(programa.nomesResponsaveis?.length ? programa.nomesResponsaveis.join(', ') : 'Não atribuído'), 1 /* TEXT */),
                      _createElementVNode("td", _hoisted_9, _toDisplayString(programa.quantidadeProjetos), 1 /* TEXT */),
                      _createElementVNode("td", _hoisted_10, _toDisplayString(programa.totalAtividades), 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, {
                          situacao: programa.statusPrograma,
                          class: _normalizeClass(["program-status", `program-status--${programa.statusPrograma}`])
                        }, {
                          default: _withCtx(() => [
                            _cache[21] || (_cache[21] = _createElementVNode("i", null, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(rotuloStatus(programa.statusPrograma)), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao", "class"])
                      ]),
                      _createElementVNode("td", null, _toDisplayString(formatarPeriodo(programa)), 1 /* TEXT */),
                      _createElementVNode("td", _hoisted_11, [
                        _createElementVNode("button", {
                          type: "button",
                          onClick: $event => (abrirPrograma(programa))
                        }, "Abrir", 8 /* PROPS */, _hoisted_12),
                        _createElementVNode("button", {
                          type: "button",
                          onClick: $event => (editarPrograma(programa))
                        }, "Editar", 8 /* PROPS */, _hoisted_13),
                        _createElementVNode("button", {
                          type: "button",
                          onClick: $event => (excluirPrograma(programa))
                        }, "Excluir", 8 /* PROPS */, _hoisted_14)
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_15, [...(_cache[22] || (_cache[22] = [
                        _createElementVNode("td", {
                          colspan: "7",
                          class: "programs-empty"
                        }, "Carregando programas…", -1 /* CACHED */)
                      ]))]))
                    : (!programas.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_16, [...(_cache[23] || (_cache[23] = [
                          _createElementVNode("td", {
                            colspan: "7",
                            class: "programs-empty"
                          }, "Nenhum programa encontrado para os filtros selecionados.", -1 /* CACHED */)
                        ]))]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(AppPagination, {
            tag: "div",
            class: "programs-table-footer"
          }, {
            default: _withCtx(() => [
              _createElementVNode("span", null, _toDisplayString(paginacao.value.total ? `Exibindo ${(pagina.value - 1) * paginacao.value.limite + 1}–${Math.min(pagina.value * paginacao.value.limite, paginacao.value.total)} de ${paginacao.value.total} programas` : 'Nenhum programa cadastrado'), 1 /* TEXT */),
              _createElementVNode("div", null, [
                _createElementVNode("button", {
                  type: "button",
                  disabled: pagina.value <= 1 || carregando.value,
                  onClick: _cache[2] || (_cache[2] = $event => (carregarProgramas(pagina.value - 1)))
                }, "Anterior", 8 /* PROPS */, _hoisted_17),
                _createElementVNode("span", null, _toDisplayString(pagina.value) + " / " + _toDisplayString(Math.max(1, Math.ceil(paginacao.value.total / paginacao.value.limite))), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  disabled: pagina.value >= Math.ceil(paginacao.value.total / paginacao.value.limite) || carregando.value,
                  onClick: _cache[3] || (_cache[3] = $event => (carregarProgramas(pagina.value + 1)))
                }, "Próxima", 8 /* PROPS */, _hoisted_18)
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _cache[26] || (_cache[26] = _createElementVNode("aside", { class: "programs-note" }, [
          _createElementVNode("h2", null, "Uma iniciativa, vários caminhos de transformação"),
          _createElementVNode("p", null, "Cada programa reúne seus próprios projetos. Abra um programa para consultar os dados cadastrados. Os registros excluídos deixam de aparecer nas listagens.")
        ], -1 /* CACHED */)),
        _cache[27] || (_cache[27] = _createElementVNode("footer", { class: "programs-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ]),
    (modal.value)
      ? (_openBlock(), _createElementBlock("div", {
          key: 0,
          class: "program-modal-backdrop",
          onClick: _cache[15] || (_cache[15] = _withModifiers($event => (modal.value = ''), ["self"]))
        }, [
          _createElementVNode("section", _hoisted_19, [
            _createElementVNode("button", {
              class: "program-modal-close",
              type: "button",
              "aria-label": "Fechar",
              onClick: _cache[4] || (_cache[4] = $event => (modal.value = ''))
            }, "×"),
            (modal.value === 'detalhe' && selecionado.value)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _createElementVNode("h2", _hoisted_20, _toDisplayString(selecionado.value.nomePrograma), 1 /* TEXT */),
                  _cache[33] || (_cache[33] = _createElementVNode("p", { class: "program-modal-intro" }, "Detalhes do programa", -1 /* CACHED */)),
                  _createElementVNode("dl", _hoisted_21, [
                    _createElementVNode("div", null, [
                      _cache[28] || (_cache[28] = _createElementVNode("dt", null, "Situação", -1 /* CACHED */)),
                      _createElementVNode("dd", null, _toDisplayString(rotuloStatus(selecionado.value.statusPrograma)), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[29] || (_cache[29] = _createElementVNode("dt", null, "Período", -1 /* CACHED */)),
                      _createElementVNode("dd", null, _toDisplayString(formatarPeriodo(selecionado.value)), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[30] || (_cache[30] = _createElementVNode("dt", null, "Data de conclusão", -1 /* CACHED */)),
                      _createElementVNode("dd", null, _toDisplayString(formatarData(selecionado.value.dataConclusao)), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[31] || (_cache[31] = _createElementVNode("dt", null, "Projetos vinculados", -1 /* CACHED */)),
                      _createElementVNode("dd", null, _toDisplayString(selecionado.value.quantidadeProjetos), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_22, [
                      _cache[32] || (_cache[32] = _createElementVNode("dt", null, "Descrição", -1 /* CACHED */)),
                      _createElementVNode("dd", null, _toDisplayString(selecionado.value.descricao || 'Sem descrição cadastrada.'), 1 /* TEXT */)
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_23, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "program-secondary",
                      onClick: _cache[5] || (_cache[5] = $event => (modal.value = ''))
                    }, "Fechar"),
                    _createElementVNode("button", {
                      type: "button",
                      class: "program-primary",
                      onClick: _cache[6] || (_cache[6] = $event => (editarPrograma(selecionado.value)))
                    }, "Editar programa")
                  ])
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                  _createElementVNode("h2", _hoisted_24, _toDisplayString(modal.value === 'novo' ? 'Novo programa' : 'Editar programa'), 1 /* TEXT */),
                  _cache[44] || (_cache[44] = _createElementVNode("p", { class: "program-modal-intro" }, "Preencha os dados do programa.", -1 /* CACHED */)),
                  _createElementVNode("form", {
                    class: "program-form",
                    onSubmit: _withModifiers(salvarPrograma, ["prevent"])
                  }, [
                    _createElementVNode("label", null, [
                      _cache[34] || (_cache[34] = _createTextVNode("Nome do programa ", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((formulario.nomePrograma) = $event)),
                        required: "",
                        maxlength: "300"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          formulario.nomePrograma,
                          void 0,
                          { trim: true }
                        ]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[35] || (_cache[35] = _createTextVNode("Descrição ", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("textarea", {
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formulario.descricao) = $event)),
                        rows: "3"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.descricao]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[37] || (_cache[37] = _createTextVNode("Responsável", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((formulario.idResponsavel) = $event))
                      }, [
                        _cache[36] || (_cache[36] = _createElementVNode("option", { value: "" }, "Sem responsável", -1 /* CACHED */)),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuarios.value, (usuario) => {
                          return (_openBlock(), _createElementBlock("option", {
                            key: usuario.idUsuario,
                            value: String(usuario.idUsuario)
                          }, _toDisplayString(usuario.nome) + " " + _toDisplayString(usuario.sobrenome || ''), 9 /* TEXT, PROPS */, _hoisted_25))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formulario.idResponsavel]
                      ])
                    ]),
                    _createElementVNode("div", _hoisted_26, [
                      _createElementVNode("label", null, [
                        _cache[38] || (_cache[38] = _createTextVNode("Data de início ", -1 /* CACHED */)),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formulario.dataInicio) = $event)),
                          type: "date"
                        }, null, 512 /* NEED_PATCH */), [
                          [_vModelText, formulario.dataInicio]
                        ])
                      ]),
                      _createElementVNode("label", null, [
                        _cache[39] || (_cache[39] = _createTextVNode("Fim previsto ", -1 /* CACHED */)),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((formulario.dataFimPrevista) = $event)),
                          type: "date"
                        }, null, 512 /* NEED_PATCH */), [
                          [_vModelText, formulario.dataFimPrevista]
                        ])
                      ]),
                      _createElementVNode("label", null, [
                        _cache[40] || (_cache[40] = _createTextVNode("Data de conclusão ", -1 /* CACHED */)),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formulario.dataConclusao) = $event)),
                          type: "date"
                        }, null, 512 /* NEED_PATCH */), [
                          [_vModelText, formulario.dataConclusao]
                        ])
                      ])
                    ]),
                    _createElementVNode("div", _hoisted_27, [
                      _createElementVNode("label", null, [
                        _cache[41] || (_cache[41] = _createTextVNode("Situação ", -1 /* CACHED */)),
                        _withDirectives(_createElementVNode("select", {
                          "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((formulario.statusPrograma) = $event))
                        }, [
                          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(status, (item) => {
                            return _createElementVNode("option", {
                              key: item.valor,
                              value: item.valor
                            }, _toDisplayString(item.rotulo), 9 /* TEXT, PROPS */, _hoisted_28)
                          }), 64 /* STABLE_FRAGMENT */))
                        ], 512 /* NEED_PATCH */), [
                          [_vModelSelect, formulario.statusPrograma]
                        ])
                      ]),
                      _cache[42] || (_cache[42] = _createElementVNode("p", { class: "program-form-hint" }, [
                        _createTextVNode("Planejado · Em andamento · Concluído"),
                        _createElementVNode("br"),
                        _createTextVNode("Suspenso · Cancelado")
                      ], -1 /* CACHED */))
                    ]),
                    _cache[43] || (_cache[43] = _createElementVNode("p", { class: "program-form-hint" }, "A previsão e a conclusão não podem ser anteriores à data de início.", -1 /* CACHED */)),
                    (erro.value && modal.value)
                      ? (_openBlock(), _createBlock(FeedbackState, {
                          key: 0,
                          tag: "p",
                          tipo: "erro",
                          class: "programs-error"
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                          ]),
                          _: 1 /* STABLE */
                        }))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("div", _hoisted_29, [
                      _createElementVNode("button", {
                        class: "program-secondary",
                        type: "button",
                        onClick: _cache[14] || (_cache[14] = $event => (modal.value = ''))
                      }, "Cancelar"),
                      _createElementVNode("button", {
                        class: "program-primary",
                        type: "submit",
                        disabled: salvando.value
                      }, _toDisplayString(salvando.value ? 'Salvando…' : 'Salvar programa'), 9 /* TEXT, PROPS */, _hoisted_30)
                    ])
                  ], 32 /* NEED_HYDRATION */)
                ], 64 /* STABLE_FRAGMENT */))
          ])
        ]))
      : _createCommentVNode("v-if", true)
  ]))
}
}

}
componente.__scopeId="data-v-7de56a98"
export default componente
