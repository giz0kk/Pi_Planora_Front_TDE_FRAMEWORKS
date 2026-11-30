import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, vModelSelect as _vModelSelect, withDirectives as _withDirectives, withModifiers as _withModifiers, toDisplayString as _toDisplayString, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, createElementBlock as _createElementBlock, renderList as _renderList, Fragment as _Fragment, vModelText as _vModelText } from "../../vendor/vue.js"

const _hoisted_1 = { class: "responsibles-shell" }
const _hoisted_2 = { class: "responsibles-layout" }
const _hoisted_3 = { class: "responsibles-content app-content" }
const _hoisted_4 = {
  key: 1,
  class: "responsibles-success",
  role: "status"
}
const _hoisted_5 = { class: "responsibles-table-card" }
const _hoisted_6 = ["onClick"]
const _hoisted_7 = {
  key: 1,
  class: "responsibles-ended"
}
const _hoisted_8 = { key: 0 }
const _hoisted_9 = { key: 1 }
const _hoisted_10 = ["disabled"]
const _hoisted_11 = ["disabled"]
const _hoisted_12 = {
  class: "responsibles-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "responsibles-modal-title"
}
const _hoisted_13 = { class: "responsibles-modal-heading" }
const _hoisted_14 = { class: "responsibles-form-grid" }
const _hoisted_15 = ["value"]
const _hoisted_16 = { class: "responsibles-form-grid responsibles-form-grid--initiative" }
const _hoisted_17 = { value: "" }
const _hoisted_18 = ["value"]
const _hoisted_19 = { class: "responsibles-form-footer" }
const _hoisted_20 = ["disabled"]

import AppPagination from '../comum/AppPagination.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import { computed, onMounted, reactive, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'
import SearchInput from '../comum/SearchInput.vue.js'


const componente = {
  __name: 'ResponsaveisAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const responsaveis = ref([])
const usuarios = ref([])
const programas = ref([])
const projetos = ref([])
const pagina = ref(1)
const paginacao = ref({ pagina: 1, limite: 20, total: 0 })
const carregando = ref(true)
const salvando = ref(false)
const erro = ref('')
const sucesso = ref('')
const modalAssociacaoAberto = ref(false)
const filtros = reactive({ busca: '', tipoIniciativa: '', statusVinculo: 'em_exercicio' })
const formulario = reactive({
  idUsuario: '', tipoIniciativa: 'projeto', idIniciativa: '', funcao: '', dataAtribuicao: ''
})

const iniciativas = computed(() => formulario.tipoIniciativa === 'programa' ? programas.value : projetos.value)
const totalPaginas = computed(() => Math.max(1, Math.ceil(paginacao.value.total / paginacao.value.limite)))

function rotuloTipo(tipo) { return tipo === 'programa' ? 'Programa' : 'Projeto' }
function rotuloStatus(dataEncerramento) { return dataEncerramento ? 'Encerrado' : 'Em exercício' }
function formatarData(valor) {
  if (!valor) return '—'
  const data = new Date(valor)
  return Number.isNaN(data.getTime()) ? '—' : data.toLocaleDateString('pt-BR')
}

async function carregarResponsaveis(numeroPagina = pagina.value) {
  carregando.value = true
  erro.value = ''
  try {
    const resposta = await api.listarResponsaveis({
      pagina: numeroPagina,
      limite: paginacao.value.limite,
      tipoIniciativa: filtros.tipoIniciativa,
      statusVinculo: filtros.statusVinculo,
      busca: filtros.busca.trim()
    })
    responsaveis.value = resposta.dados
    paginacao.value = resposta.paginacao
    pagina.value = resposta.paginacao.pagina
  } catch (falha) {
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
}

function pesquisar() { carregarResponsaveis(1) }

function limparFormulario() {
  Object.assign(formulario, {
    idUsuario: '', tipoIniciativa: 'projeto', idIniciativa: '', funcao: '', dataAtribuicao: ''
  })
}

function abrirAssociacao() {
  erro.value = ''
  sucesso.value = ''
  limparFormulario()
  modalAssociacaoAberto.value = true
}

async function associarResponsavel() {
  erro.value = ''
  sucesso.value = ''
  if (!formulario.idUsuario || !formulario.idIniciativa) {
    erro.value = 'Selecione o usuário e a iniciativa para associar.'
    return
  }
  salvando.value = true
  const dados = {
    idUsuario: formulario.idUsuario,
    funcao: formulario.funcao.trim() || null
  }
  dados[formulario.tipoIniciativa === 'programa' ? 'idPrograma' : 'idProjeto'] = formulario.idIniciativa
  if (formulario.dataAtribuicao) dados.dataAtribuicao = formulario.dataAtribuicao
  try {
    await api.criarResponsavel(dados)
    sucesso.value = 'Responsável associado à iniciativa.'
    modalAssociacaoAberto.value = false
    limparFormulario()
    await carregarResponsaveis(1)
  } catch (falha) {
    erro.value = falha.message
  } finally {
    salvando.value = false
  }
}

async function encerrarVinculo(responsavel) {
  if (responsavel.dataEncerramento) return
  if (!window.confirm(`Encerrar o vínculo de ${responsavel.nomeUsuario} com ${responsavel.nomeIniciativa}?`)) return
  erro.value = ''
  sucesso.value = ''
  try {
    await api.atualizarResponsavel(responsavel.idResponsabilidade, {
      dataEncerramento: new Date().toISOString()
    })
    sucesso.value = 'Vínculo encerrado.'
    await carregarResponsaveis(pagina.value)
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
    const [respostaUsuarios, respostaProgramas, respostaProjetos] = await Promise.all([
      api.listarUsuarios({ pagina: 1, limite: 100, statusConta: 'ativa' }),
      api.listarProgramas({ pagina: 1, limite: 100 }),
      api.listarProjetos({ pagina: 1, limite: 100 })
    ])
    usuarios.value = respostaUsuarios.dados
    programas.value = respostaProgramas.dados
    projetos.value = respostaProjetos.dados
    await carregarResponsaveis(1)
  } catch (falha) {
    erro.value = falha.message
    carregando.value = false
  }
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "responsibles-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "responsibles-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[32] || (_cache[32] = _createElementVNode("div", { class: "responsibles-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Responsáveis")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "responsibles-heading" }, {
          default: _withCtx(() => [
            _cache[13] || (_cache[13] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Responsáveis"),
              _createElementVNode("p", null, "Associe usuários a um programa ou a um projeto.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "responsibles-primary",
              type: "button",
              onClick: abrirAssociacao
            }, "Associar responsável")
          ]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("form", {
          class: "responsibles-filters",
          onSubmit: _withModifiers(pesquisar, ["prevent"])
        }, [
          _createElementVNode("label", null, [
            _cache[14] || (_cache[14] = _createTextVNode("Buscar responsável", -1 /* CACHED */)),
            _createVNode(SearchInput, {
              modelValue: filtros.busca,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filtros.busca) = $event)),
              type: "search",
              placeholder: "Nome do usuário"
            }, null, 8 /* PROPS */, ["modelValue"])
          ]),
          _createElementVNode("label", null, [
            _cache[16] || (_cache[16] = _createTextVNode("Tipo de iniciativa", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtros.tipoIniciativa) = $event)),
              onChange: pesquisar
            }, [...(_cache[15] || (_cache[15] = [
              _createElementVNode("option", { value: "" }, "Todos os tipos", -1 /* CACHED */),
              _createElementVNode("option", { value: "programa" }, "Programa", -1 /* CACHED */),
              _createElementVNode("option", { value: "projeto" }, "Projeto", -1 /* CACHED */)
            ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, filtros.tipoIniciativa]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[18] || (_cache[18] = _createTextVNode("Vínculo", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filtros.statusVinculo) = $event)),
              onChange: pesquisar
            }, [...(_cache[17] || (_cache[17] = [
              _createElementVNode("option", { value: "em_exercicio" }, "Em exercício", -1 /* CACHED */),
              _createElementVNode("option", { value: "" }, "Todos os vínculos", -1 /* CACHED */),
              _createElementVNode("option", { value: "encerrado" }, "Encerrado", -1 /* CACHED */)
            ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, filtros.statusVinculo]
            ])
          ])
        ], 32 /* NEED_HYDRATION */),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "responsibles-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        (sucesso.value)
          ? (_openBlock(), _createElementBlock("p", _hoisted_4, _toDisplayString(sucesso.value), 1 /* TEXT */))
          : _createCommentVNode("v-if", true),
        _createElementVNode("section", _hoisted_5, [
          _createVNode(AppTable, { class: "responsibles-table-scroll" }, {
            default: _withCtx(() => [
              _createElementVNode("table", null, [
                _cache[21] || (_cache[21] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "USUÁRIO"),
                    _createElementVNode("th", null, "INICIATIVA"),
                    _createElementVNode("th", null, "FUNÇÃO"),
                    _createElementVNode("th", null, "VÍNCULO"),
                    _createElementVNode("th", null, "ATRIBUIÇÃO"),
                    _createElementVNode("th", null, "AÇÃO")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(responsaveis.value, (item) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: item.idResponsabilidade
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(item.nomeUsuario), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(item.emailUsuario), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(item.nomeIniciativa), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(rotuloTipo(item.tipoIniciativa)), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(item.funcao || '—'), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(rotuloStatus(item.dataEncerramento)), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(formatarData(item.dataAtribuicao)), 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        (!item.dataEncerramento)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              class: "responsibles-row-action",
                              type: "button",
                              onClick: $event => (encerrarVinculo(item))
                            }, "Encerrar vínculo", 8 /* PROPS */, _hoisted_6))
                          : (_openBlock(), _createElementBlock("span", _hoisted_7, "Encerrado em " + _toDisplayString(formatarData(item.dataEncerramento)), 1 /* TEXT */))
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_8, [...(_cache[19] || (_cache[19] = [
                        _createElementVNode("td", {
                          colspan: "6",
                          class: "responsibles-empty"
                        }, "Carregando responsáveis…", -1 /* CACHED */)
                      ]))]))
                    : (!responsaveis.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_9, [...(_cache[20] || (_cache[20] = [
                          _createElementVNode("td", {
                            colspan: "6",
                            class: "responsibles-empty"
                          }, "Nenhum vínculo encontrado para os filtros selecionados.", -1 /* CACHED */)
                        ]))]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(AppPagination, {
            tag: "div",
            class: "responsibles-table-footer"
          }, {
            default: _withCtx(() => [
              _createElementVNode("span", null, _toDisplayString(paginacao.value.total ? `Exibindo ${(pagina.value - 1) * paginacao.value.limite + 1}–${Math.min(pagina.value * paginacao.value.limite, paginacao.value.total)} de ${paginacao.value.total} vínculos` : 'Nenhum vínculo cadastrado'), 1 /* TEXT */),
              _createElementVNode("div", null, [
                _createElementVNode("button", {
                  type: "button",
                  disabled: pagina.value <= 1 || carregando.value,
                  onClick: _cache[3] || (_cache[3] = $event => (carregarResponsaveis(pagina.value - 1)))
                }, "Anterior", 8 /* PROPS */, _hoisted_10),
                _createElementVNode("span", null, _toDisplayString(pagina.value) + " / " + _toDisplayString(totalPaginas.value), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  disabled: pagina.value >= totalPaginas.value || carregando.value,
                  onClick: _cache[4] || (_cache[4] = $event => (carregarResponsaveis(pagina.value + 1)))
                }, "Próxima", 8 /* PROPS */, _hoisted_11)
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        (modalAssociacaoAberto.value)
          ? (_openBlock(), _createElementBlock("div", {
              key: 2,
              class: "responsibles-modal-backdrop",
              onClick: _cache[12] || (_cache[12] = _withModifiers($event => {modalAssociacaoAberto.value = false; erro.value = ''}, ["self"]))
            }, [
              _createElementVNode("section", _hoisted_12, [
                _createElementVNode("header", _hoisted_13, [
                  _cache[22] || (_cache[22] = _createElementVNode("div", null, [
                    _createElementVNode("h2", { id: "responsibles-modal-title" }, "Associar responsável"),
                    _createElementVNode("p", null, "Escolha o usuário e a iniciativa para criar o vínculo.")
                  ], -1 /* CACHED */)),
                  _createElementVNode("button", {
                    class: "responsibles-modal-close",
                    type: "button",
                    "aria-label": "Fechar",
                    onClick: _cache[5] || (_cache[5] = $event => {modalAssociacaoAberto.value = false; erro.value = ''})
                  }, "×")
                ]),
                (erro.value)
                  ? (_openBlock(), _createBlock(FeedbackState, {
                      key: 0,
                      tag: "p",
                      tipo: "erro",
                      class: "responsibles-error"
                    }, {
                      default: _withCtx(() => [
                        _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("form", {
                  class: "responsibles-form",
                  onSubmit: _withModifiers(associarResponsavel, ["prevent"])
                }, [
                  _createElementVNode("div", _hoisted_14, [
                    _createElementVNode("label", null, [
                      _cache[24] || (_cache[24] = _createTextVNode("Usuário *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((formulario.idUsuario) = $event)),
                        required: ""
                      }, [
                        _cache[23] || (_cache[23] = _createElementVNode("option", { value: "" }, "Selecione um usuário cadastrado", -1 /* CACHED */)),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuarios.value, (usuario) => {
                          return (_openBlock(), _createElementBlock("option", {
                            key: usuario.idUsuario,
                            value: String(usuario.idUsuario)
                          }, _toDisplayString(usuario.nome) + " " + _toDisplayString(usuario.sobrenome), 9 /* TEXT, PROPS */, _hoisted_15))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formulario.idUsuario]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[25] || (_cache[25] = _createTextVNode("Função", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((formulario.funcao) = $event)),
                        placeholder: "Ex.: Coordenação"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.funcao]
                      ])
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_16, [
                    _createElementVNode("label", null, [
                      _cache[27] || (_cache[27] = _createTextVNode("Tipo de iniciativa *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formulario.tipoIniciativa) = $event)),
                        onChange: _cache[9] || (_cache[9] = $event => (formulario.idIniciativa = '')),
                        required: ""
                      }, [...(_cache[26] || (_cache[26] = [
                        _createElementVNode("option", { value: "programa" }, "Programa", -1 /* CACHED */),
                        _createElementVNode("option", { value: "projeto" }, "Projeto", -1 /* CACHED */)
                      ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                        [_vModelSelect, formulario.tipoIniciativa]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[28] || (_cache[28] = _createTextVNode("Iniciativa *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formulario.idIniciativa) = $event)),
                        required: ""
                      }, [
                        _createElementVNode("option", _hoisted_17, "Selecione " + _toDisplayString(formulario.tipoIniciativa === 'programa' ? 'um programa' : 'um projeto'), 1 /* TEXT */),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(iniciativas.value, (iniciativa) => {
                          return (_openBlock(), _createElementBlock("option", {
                            key: iniciativa.idPrograma || iniciativa.idProjeto,
                            value: String(iniciativa.idPrograma || iniciativa.idProjeto)
                          }, _toDisplayString(iniciativa.nomePrograma || iniciativa.nomeProjeto), 9 /* TEXT, PROPS */, _hoisted_18))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formulario.idIniciativa]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[29] || (_cache[29] = _createTextVNode("Data de atribuição", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((formulario.dataAtribuicao) = $event)),
                        type: "date"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formulario.dataAtribuicao]
                      ])
                    ])
                  ]),
                  _cache[31] || (_cache[31] = _createElementVNode("p", { class: "responsibles-hint" }, "Cada responsabilidade se refere a um programa OU a um projeto, nunca aos dois.", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_19, [
                    _cache[30] || (_cache[30] = _createElementVNode("p", null, "Para encerrar, use a ação do vínculo na tabela acima.", -1 /* CACHED */)),
                    _createElementVNode("button", {
                      class: "responsibles-primary",
                      type: "submit",
                      disabled: salvando.value
                    }, _toDisplayString(salvando.value ? 'Associando…' : 'Associar responsável'), 9 /* TEXT, PROPS */, _hoisted_20)
                  ])
                ], 32 /* NEED_HYDRATION */)
              ])
            ]))
          : _createCommentVNode("v-if", true),
        _cache[33] || (_cache[33] = _createElementVNode("footer", { class: "responsibles-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-8457e2ac"
export default componente
