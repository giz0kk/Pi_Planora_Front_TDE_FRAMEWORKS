import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, vModelSelect as _vModelSelect, withDirectives as _withDirectives, withModifiers as _withModifiers, createBlock as _createBlock, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass, vModelText as _vModelText } from "../../vendor/vue.js"

const _hoisted_1 = { class: "participants-shell" }
const _hoisted_2 = { class: "participants-layout" }
const _hoisted_3 = { class: "participants-content app-content" }
const _hoisted_4 = { class: "participants-breadcrumb app-breadcrumb" }
const _hoisted_5 = { key: 0 }
const _hoisted_6 = {
  key: 1,
  class: "participants-success",
  role: "status"
}
const _hoisted_7 = { class: "participants-table-card" }
const _hoisted_8 = ["onClick"]
const _hoisted_9 = { key: 1 }
const _hoisted_10 = { class: "participants-actions" }
const _hoisted_11 = ["onClick"]
const _hoisted_12 = ["onClick"]
const _hoisted_13 = { key: 0 }
const _hoisted_14 = { key: 1 }
const _hoisted_15 = ["disabled"]
const _hoisted_16 = ["disabled"]
const _hoisted_17 = {
  class: "participants-links-card participants-links-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "titulo-vinculos-participante"
}
const _hoisted_18 = { id: "titulo-vinculos-participante" }
const _hoisted_19 = { class: "participants-link-list" }
const _hoisted_20 = ["disabled", "onClick"]
const _hoisted_21 = { key: 1 }
const _hoisted_22 = {
  key: 0,
  class: "participants-empty"
}
const _hoisted_23 = { class: "participants-new-link-grid" }
const _hoisted_24 = ["value"]
const _hoisted_25 = ["disabled"]
const _hoisted_26 = {
  class: "participants-form-modal",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "titulo-formulario-participante"
}
const _hoisted_27 = { id: "titulo-formulario-participante" }
const _hoisted_28 = { class: "participants-form-card" }
const _hoisted_29 = ["value"]
const _hoisted_30 = {
  key: 0,
  class: "participants-form-card"
}
const _hoisted_31 = ["value"]
const _hoisted_32 = { key: 0 }
const _hoisted_33 = { class: "participants-form-actions" }
const _hoisted_34 = ["disabled"]

import AppPagination from '../comum/AppPagination.vue.js'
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
  __name: 'ParticipantesAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const participantes = ref([])
const programas = ref([])
const projetos = ref([])
const usuarios = ref([])
const selecionado = ref(null)
const modalVinculosAberto = ref(false)
const pagina = ref(1)
const paginacao = ref({ pagina: 1, limite: 20, total: 0 })
const carregando = ref(true)
const salvando = ref(false)
const erro = ref('')
const sucesso = ref('')
const modo = ref('lista')
const filtro = reactive({ busca: '', statusParticipacao: '' })
const formularioPessoa = reactive({ nome: '', sobrenome: '', email: '', telefone: '', idUsuario: '' })
const formularioVinculo = reactive({ tipoIniciativa: 'projeto', idIniciativa: '', dataIngresso: '', statusParticipacao: 'ativa', dataDesligamento: '' })
const iniciativas = computed(() => formularioVinculo.tipoIniciativa === 'programa' ? programas.value : projetos.value)
const totalPaginas = computed(() => Math.max(1, Math.ceil(paginacao.value.total / paginacao.value.limite)))
const editaPessoa = computed(() => modo.value === 'editar')

function hojeLocal() {
  const data = new Date()
  data.setMinutes(data.getMinutes() - data.getTimezoneOffset())
  return data.toISOString().slice(0, 10)
}
function dataExibicao(valor) {
  if (!valor) return '—'
  const texto = String(valor).slice(0, 10)
  const [ano, mes, dia] = texto.split('-')
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : '—'
}
function nomeCompleto(pessoa) { return [pessoa.nome, pessoa.sobrenome].filter(Boolean).join(' ') }
function rotuloStatus(valor) { return ({ ativa: 'Ativa', suspensa: 'Suspensa', desligada: 'Desligada' })[valor] || valor }
function participacoesVisiveis(pessoa) {
  return (pessoa.participacoes || []).filter((item) => !filtro.statusParticipacao || item.statusParticipacao === filtro.statusParticipacao)
}
function iniciativaPrincipal(pessoa) {
  const vinculos = pessoa.participacoes || []
  const filtrados = filtro.statusParticipacao ? vinculos.filter((item) => item.statusParticipacao === filtro.statusParticipacao) : vinculos
  const ativa = filtrados.find((item) => !item.dataDesligamento)
  return ativa || filtrados[0] || null
}

function sincronizarRota() {
  const partes = window.location.hash.slice(1).split('/')
  if (partes[0] !== 'participantes' || partes.length === 1) {
    modo.value = 'lista'
    return
  }
  if (partes[1] === 'novo') {
    modo.value = 'novo'
    limparFormularios()
    return
  }
  if (partes[2] === 'editar') {
    const pessoa = participantes.value.find((item) => String(item.idParticipante) === partes[1])
    if (pessoa) preencherEdicao(pessoa)
  }
}

async function carregarParticipantes(numeroPagina = pagina.value) {
  carregando.value = true
  erro.value = ''
  try {
    const resposta = await api.listarParticipantes({ pagina: numeroPagina, limite: paginacao.value.limite, busca: filtro.busca.trim(), statusParticipacao: filtro.statusParticipacao })
    participantes.value = resposta.dados
    paginacao.value = resposta.paginacao
    pagina.value = resposta.paginacao.pagina
    if (selecionado.value) selecionado.value = participantes.value.find((item) => item.idParticipante === selecionado.value.idParticipante) || null
  } catch (falha) {
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
}

function pesquisar() { selecionado.value = null; carregarParticipantes(1) }
function limparFormularios() {
  Object.assign(formularioPessoa, { nome: '', sobrenome: '', email: '', telefone: '', idUsuario: '' })
  Object.assign(formularioVinculo, { tipoIniciativa: 'projeto', idIniciativa: '', dataIngresso: hojeLocal(), statusParticipacao: 'ativa', dataDesligamento: '' })
  erro.value = ''
  sucesso.value = ''
}
function abrirCadastro() {
  selecionado.value = null
  limparFormularios()
  modo.value = 'novo'
  emit('navegar', 'participantes/novo')
}
function voltarLista() {
  modo.value = 'lista'
  erro.value = ''
  emit('navegar', 'participantes')
}
function selecionar(pessoa) { selecionado.value = pessoa; sucesso.value = ''; erro.value = '' }
function verVinculos(pessoa) {
  selecionar(pessoa)
  modalVinculosAberto.value = true
}
function preencherEdicao(pessoa) {
  selecionado.value = pessoa
  Object.assign(formularioPessoa, {
    nome: pessoa.nome || '', sobrenome: pessoa.sobrenome || '', email: pessoa.email || '',
    telefone: pessoa.telefone || '', idUsuario: pessoa.idUsuario ? String(pessoa.idUsuario) : ''
  })
  modo.value = 'editar'
  emit('navegar', `participantes/${pessoa.idParticipante}/editar`)
}

async function salvar() {
  erro.value = ''
  sucesso.value = ''
  salvando.value = true
  const pessoa = {
    nome: formularioPessoa.nome.trim(),
    sobrenome: formularioPessoa.sobrenome.trim() || null,
    email: formularioPessoa.email.trim() || null,
    telefone: formularioPessoa.telefone.trim() || null,
    idUsuario: formularioPessoa.idUsuario || null
  }
  try {
    if (editaPessoa.value) {
      await api.atualizarParticipante(selecionado.value.idParticipante, pessoa)
      sucesso.value = 'Dados do participante atualizados.'
      voltarLista()
      await carregarParticipantes(pagina.value)
      return
    }
    const criado = await api.criarParticipante(pessoa)
    const dadosVinculo = {
      idParticipante: criado.idParticipante,
      dataIngresso: formularioVinculo.dataIngresso,
      statusParticipacao: formularioVinculo.statusParticipacao
    }
    dadosVinculo[formularioVinculo.tipoIniciativa === 'programa' ? 'idPrograma' : 'idProjeto'] = formularioVinculo.idIniciativa
    if (formularioVinculo.dataDesligamento && formularioVinculo.statusParticipacao === 'desligada') dadosVinculo.dataDesligamento = formularioVinculo.dataDesligamento
    try {
      await api.criarParticipacao(dadosVinculo)
    } catch (falhaVinculo) {
      erro.value = `Participante cadastrado, mas o vínculo não foi salvo: ${falhaVinculo.message} Você pode registrar o vínculo pela lista.`
      selecionado.value = criado
      modo.value = 'lista'
      emit('navegar', 'participantes')
      await carregarParticipantes(1)
      erro.value = `Participante cadastrado, mas o vínculo não foi salvo: ${falhaVinculo.message} Você pode registrar o vínculo pela lista.`
      return
    }
    sucesso.value = 'Participante e vínculo cadastrados.'
    voltarLista()
    await carregarParticipantes(1)
  } catch (falha) {
    erro.value = falha.message
  } finally {
    salvando.value = false
  }
}

async function registrarVinculo() {
  if (!selecionado.value || !formularioVinculo.idIniciativa) return
  salvando.value = true
  erro.value = ''
  sucesso.value = ''
  const dados = {
    idParticipante: selecionado.value.idParticipante,
    dataIngresso: formularioVinculo.dataIngresso || hojeLocal(),
    statusParticipacao: formularioVinculo.statusParticipacao
  }
  dados[formularioVinculo.tipoIniciativa === 'programa' ? 'idPrograma' : 'idProjeto'] = formularioVinculo.idIniciativa
  if (formularioVinculo.dataDesligamento && formularioVinculo.statusParticipacao === 'desligada') dados.dataDesligamento = formularioVinculo.dataDesligamento
  try {
    await api.criarParticipacao(dados)
    sucesso.value = 'Vínculo registrado.'
    Object.assign(formularioVinculo, { idIniciativa: '', dataIngresso: hojeLocal(), dataDesligamento: '', statusParticipacao: 'ativa' })
    await carregarParticipantes(pagina.value)
  } catch (falha) { erro.value = falha.message }
  finally { salvando.value = false }
}

async function desligarVinculo(vinculo, pessoa = selecionado.value) {
  if (vinculo.dataDesligamento) return
  if (!window.confirm(`Registrar o desligamento de ${nomeCompleto(pessoa)} desta iniciativa?`)) return
  salvando.value = true
  erro.value = ''
  sucesso.value = ''
  try {
    await api.atualizarParticipacao(vinculo.idParticipacao, { dataDesligamento: hojeLocal(), statusParticipacao: 'desligada' })
    sucesso.value = 'Desligamento registrado.'
    await carregarParticipantes(pagina.value)
  } catch (falha) { erro.value = falha.message }
  finally { salvando.value = false }
}

async function sair() {
  try { await auth.logout(); emit('navegar', 'login') }
  catch (falha) { erro.value = falha.message }
}

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) { emit('navegar', 'login'); return }
  window.addEventListener('hashchange', sincronizarRota)
  try {
    const [resUsuarios, resProgramas, resProjetos] = await Promise.all([
      api.listarUsuarios({ pagina: 1, limite: 100 }),
      api.listarProgramas({ pagina: 1, limite: 100 }),
      api.listarProjetos({ pagina: 1, limite: 100 })
    ])
    usuarios.value = resUsuarios.dados
    programas.value = resProgramas.dados
    projetos.value = resProjetos.dados
    await carregarParticipantes(1)
    sincronizarRota()
  } catch (falha) { erro.value = falha.message; carregando.value = false }
})
onUnmounted(() => window.removeEventListener('hashchange', sincronizarRota))

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "participants-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "participants-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _createElementVNode("div", _hoisted_4, [
          _cache[22] || (_cache[22] = _createTextVNode("Administração ", -1 /* CACHED */)),
          _cache[23] || (_cache[23] = _createElementVNode("span", null, "/", -1 /* CACHED */)),
          _cache[24] || (_cache[24] = _createTextVNode(" Participantes", -1 /* CACHED */)),
          (modo.value !== 'lista')
            ? (_openBlock(), _createElementBlock("span", _hoisted_5, " / " + _toDisplayString(modo.value === 'novo' ? 'Cadastrar participante' : 'Editar participante'), 1 /* TEXT */))
            : _createCommentVNode("v-if", true)
        ]),
        _createVNode(PageHeading, { class: "participants-heading" }, {
          default: _withCtx(() => [
            _cache[25] || (_cache[25] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Participantes"),
              _createElementVNode("p", null, "Consulte as pessoas e seus vínculos com as iniciativas.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "participants-primary",
              type: "button",
              onClick: abrirCadastro
            }, "+ Novo participante")
          ]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("form", {
          class: "participants-filters",
          onSubmit: _withModifiers(pesquisar, ["prevent"])
        }, [
          _createElementVNode("label", null, [
            _cache[26] || (_cache[26] = _createTextVNode("Buscar participante", -1 /* CACHED */)),
            _createVNode(SearchInput, {
              modelValue: filtro.busca,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filtro.busca) = $event)),
              type: "search",
              placeholder: "Nome ou e-mail"
            }, null, 8 /* PROPS */, ["modelValue"])
          ]),
          _createElementVNode("label", null, [
            _cache[28] || (_cache[28] = _createTextVNode("Situação do vínculo", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtro.statusParticipacao) = $event)),
              onChange: pesquisar
            }, [...(_cache[27] || (_cache[27] = [
              _createElementVNode("option", { value: "" }, "Todas", -1 /* CACHED */),
              _createElementVNode("option", { value: "ativa" }, "Ativa", -1 /* CACHED */),
              _createElementVNode("option", { value: "suspensa" }, "Suspensa", -1 /* CACHED */),
              _createElementVNode("option", { value: "desligada" }, "Desligada", -1 /* CACHED */)
            ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, filtro.statusParticipacao]
            ])
          ]),
          _cache[29] || (_cache[29] = _createElementVNode("button", {
            class: "participants-filter-button",
            type: "submit"
          }, "Buscar", -1 /* CACHED */))
        ], 32 /* NEED_HYDRATION */),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "participants-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        (sucesso.value)
          ? (_openBlock(), _createElementBlock("p", _hoisted_6, _toDisplayString(sucesso.value), 1 /* TEXT */))
          : _createCommentVNode("v-if", true),
        _createElementVNode("section", _hoisted_7, [
          _createVNode(AppTable, { class: "participants-table-scroll" }, {
            default: _withCtx(() => [
              _createElementVNode("table", null, [
                _cache[32] || (_cache[32] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "PARTICIPANTE"),
                    _createElementVNode("th", null, "INICIATIVA"),
                    _createElementVNode("th", null, "VÍNCULO"),
                    _createElementVNode("th", null, "INGRESSO"),
                    _createElementVNode("th", null, "AÇÕES")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(participantes.value, (pessoa) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: pessoa.idParticipante,
                      class: _normalizeClass({ selected: selecionado.value?.idParticipante === pessoa.idParticipante }),
                      onClick: $event => (selecionar(pessoa))
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(nomeCompleto(pessoa)), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(pessoa.email || 'E-mail não informado'), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(iniciativaPrincipal(pessoa)?.nomeIniciativa || 'Sem vínculo'), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(iniciativaPrincipal(pessoa) ? (iniciativaPrincipal(pessoa).tipoIniciativa === 'programa' ? 'Programa' : 'Projeto') : '—'), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, [
                        (iniciativaPrincipal(pessoa))
                          ? (_openBlock(), _createBlock(StatusChip, {
                              key: 0,
                              class: _normalizeClass(["participants-status", `participants-status--${iniciativaPrincipal(pessoa).statusParticipacao}`])
                            }, {
                              default: _withCtx(() => [
                                _createTextVNode(_toDisplayString(rotuloStatus(iniciativaPrincipal(pessoa).statusParticipacao)), 1 /* TEXT */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["class"]))
                          : (_openBlock(), _createElementBlock("span", _hoisted_9, "—"))
                      ]),
                      _createElementVNode("td", null, _toDisplayString(iniciativaPrincipal(pessoa) ? dataExibicao(iniciativaPrincipal(pessoa).dataIngresso) : '—'), 1 /* TEXT */),
                      _createElementVNode("td", _hoisted_10, [
                        _createElementVNode("button", {
                          type: "button",
                          onClick: _withModifiers($event => (preencherEdicao(pessoa)), ["stop"])
                        }, "Editar", 8 /* PROPS */, _hoisted_11),
                        _createElementVNode("button", {
                          type: "button",
                          onClick: _withModifiers($event => (verVinculos(pessoa)), ["stop"])
                        }, "Ver vínculos", 8 /* PROPS */, _hoisted_12)
                      ])
                    ], 10 /* CLASS, PROPS */, _hoisted_8))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_13, [...(_cache[30] || (_cache[30] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "participants-empty"
                        }, "Carregando participantes…", -1 /* CACHED */)
                      ]))]))
                    : (!participantes.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_14, [...(_cache[31] || (_cache[31] = [
                          _createElementVNode("td", {
                            colspan: "5",
                            class: "participants-empty"
                          }, "Nenhum participante encontrado.", -1 /* CACHED */)
                        ]))]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(AppPagination, {
            tag: "div",
            class: "participants-pagination"
          }, {
            default: _withCtx(() => [
              _createElementVNode("span", null, _toDisplayString(paginacao.value.total) + " participantes", 1 /* TEXT */),
              _createElementVNode("div", null, [
                _createElementVNode("button", {
                  type: "button",
                  disabled: pagina.value <= 1 || carregando.value,
                  onClick: _cache[2] || (_cache[2] = $event => (carregarParticipantes(pagina.value - 1)))
                }, "Anterior", 8 /* PROPS */, _hoisted_15),
                _createElementVNode("span", null, _toDisplayString(pagina.value) + " / " + _toDisplayString(totalPaginas.value), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  disabled: pagina.value >= totalPaginas.value || carregando.value,
                  onClick: _cache[3] || (_cache[3] = $event => (carregarParticipantes(pagina.value + 1)))
                }, "Próxima", 8 /* PROPS */, _hoisted_16)
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        (modalVinculosAberto.value && selecionado.value)
          ? (_openBlock(), _createElementBlock("div", {
              key: 2,
              class: "participants-modal-backdrop",
              onClick: _cache[10] || (_cache[10] = _withModifiers($event => (modalVinculosAberto.value = false), ["self"]))
            }, [
              _createElementVNode("section", _hoisted_17, [
                _createElementVNode("header", null, [
                  _createElementVNode("div", null, [
                    _createElementVNode("h2", _hoisted_18, "Vínculos de " + _toDisplayString(nomeCompleto(selecionado.value)), 1 /* TEXT */),
                    _cache[33] || (_cache[33] = _createElementVNode("p", null, "Uma pessoa pode participar de diferentes iniciativas.", -1 /* CACHED */))
                  ]),
                  _createElementVNode("button", {
                    class: "participants-modal-close",
                    type: "button",
                    "aria-label": "Fechar",
                    onClick: _cache[4] || (_cache[4] = $event => (modalVinculosAberto.value = false))
                  }, "×")
                ]),
                _createElementVNode("div", _hoisted_19, [
                  _cache[34] || (_cache[34] = _createElementVNode("div", { class: "participants-link-row participants-link-row--head" }, [
                    _createElementVNode("span", null, "INICIATIVA"),
                    _createElementVNode("span", null, "INGRESSO"),
                    _createElementVNode("span", null, "SITUAÇÃO")
                  ], -1 /* CACHED */)),
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(participacoesVisiveis(selecionado.value), (vinculo) => {
                    return (_openBlock(), _createElementBlock("div", {
                      key: vinculo.idParticipacao,
                      class: "participants-link-row"
                    }, [
                      _createElementVNode("strong", null, [
                        _createTextVNode(_toDisplayString(vinculo.nomeIniciativa), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(vinculo.tipoIniciativa === 'programa' ? 'Programa' : 'Projeto'), 1 /* TEXT */)
                      ]),
                      _createElementVNode("span", null, _toDisplayString(dataExibicao(vinculo.dataIngresso)), 1 /* TEXT */),
                      _createElementVNode("span", null, _toDisplayString(rotuloStatus(vinculo.statusParticipacao)), 1 /* TEXT */),
                      (!vinculo.dataDesligamento)
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            type: "button",
                            class: "participants-danger-link",
                            disabled: salvando.value,
                            onClick: $event => (desligarVinculo(vinculo))
                          }, "Registrar desligamento", 8 /* PROPS */, _hoisted_20))
                        : (_openBlock(), _createElementBlock("span", _hoisted_21, "Desligado em " + _toDisplayString(dataExibicao(vinculo.dataDesligamento)), 1 /* TEXT */))
                    ]))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (!participacoesVisiveis(selecionado.value).length)
                    ? (_openBlock(), _createElementBlock("p", _hoisted_22, "Nenhum vínculo para este filtro."))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("form", {
                  class: "participants-new-link",
                  onSubmit: _withModifiers(registrarVinculo, ["prevent"])
                }, [
                  _cache[42] || (_cache[42] = _createElementVNode("h3", null, "Novo vínculo", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_23, [
                    _createElementVNode("label", null, [
                      _cache[36] || (_cache[36] = _createTextVNode("Tipo de iniciativa *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((formularioVinculo.tipoIniciativa) = $event)),
                        onChange: _cache[6] || (_cache[6] = $event => (formularioVinculo.idIniciativa = ''))
                      }, [...(_cache[35] || (_cache[35] = [
                        _createElementVNode("option", { value: "projeto" }, "Projeto", -1 /* CACHED */),
                        _createElementVNode("option", { value: "programa" }, "Programa", -1 /* CACHED */)
                      ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                        [_vModelSelect, formularioVinculo.tipoIniciativa]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[38] || (_cache[38] = _createTextVNode("Iniciativa *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((formularioVinculo.idIniciativa) = $event)),
                        required: ""
                      }, [
                        _cache[37] || (_cache[37] = _createElementVNode("option", { value: "" }, "Selecione uma iniciativa", -1 /* CACHED */)),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(iniciativas.value, (item) => {
                          return (_openBlock(), _createElementBlock("option", {
                            key: item.idProjeto || item.idPrograma,
                            value: String(item.idProjeto || item.idPrograma)
                          }, _toDisplayString(item.nomeProjeto || item.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_24))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formularioVinculo.idIniciativa]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[39] || (_cache[39] = _createTextVNode("Data de ingresso *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formularioVinculo.dataIngresso) = $event)),
                        type: "date",
                        required: ""
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formularioVinculo.dataIngresso]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[41] || (_cache[41] = _createTextVNode("Situação *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((formularioVinculo.statusParticipacao) = $event))
                      }, [...(_cache[40] || (_cache[40] = [
                        _createElementVNode("option", { value: "ativa" }, "Ativa", -1 /* CACHED */),
                        _createElementVNode("option", { value: "suspensa" }, "Suspensa", -1 /* CACHED */)
                      ]))], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formularioVinculo.statusParticipacao]
                      ])
                    ])
                  ]),
                  _createElementVNode("button", {
                    class: "participants-primary",
                    type: "submit",
                    disabled: salvando.value
                  }, _toDisplayString(salvando.value ? 'Salvando…' : 'Registrar vínculo'), 9 /* TEXT, PROPS */, _hoisted_25)
                ], 32 /* NEED_HYDRATION */)
              ])
            ]))
          : _createCommentVNode("v-if", true),
        (modo.value !== 'lista')
          ? (_openBlock(), _createElementBlock("div", {
              key: 3,
              class: "participants-modal-backdrop",
              onClick: _withModifiers(voltarLista, ["self"])
            }, [
              _createElementVNode("section", _hoisted_26, [
                _createVNode(PageHeading, { class: "participants-heading" }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", null, [
                      _createElementVNode("h1", _hoisted_27, _toDisplayString(editaPessoa.value ? 'Editar participante' : 'Cadastrar participante'), 1 /* TEXT */),
                      _createElementVNode("p", null, _toDisplayString(editaPessoa.value ? 'Atualize os dados da pessoa participante.' : 'Cadastre uma pessoa e registre sua participação.'), 1 /* TEXT */)
                    ]),
                    _createElementVNode("button", {
                      class: "participants-modal-close",
                      type: "button",
                      "aria-label": "Fechar",
                      onClick: voltarLista
                    }, "×")
                  ]),
                  _: 1 /* STABLE */
                }),
                (erro.value)
                  ? (_openBlock(), _createBlock(FeedbackState, {
                      key: 0,
                      tag: "p",
                      tipo: "erro",
                      class: "participants-error"
                    }, {
                      default: _withCtx(() => [
                        _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("form", {
                  class: "participants-form-layout",
                  onSubmit: _withModifiers(salvar, ["prevent"])
                }, [
                  _createElementVNode("section", _hoisted_28, [
                    _cache[49] || (_cache[49] = _createElementVNode("h2", null, "Dados do participante", -1 /* CACHED */)),
                    _cache[50] || (_cache[50] = _createElementVNode("p", { class: "participants-hint" }, "Somente o nome é obrigatório no cadastro.", -1 /* CACHED */)),
                    _createElementVNode("label", null, [
                      _cache[43] || (_cache[43] = _createTextVNode("Nome *", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((formularioPessoa.nome) = $event)),
                        required: "",
                        maxlength: "200"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formularioPessoa.nome]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[44] || (_cache[44] = _createTextVNode("Sobrenome", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formularioPessoa.sobrenome) = $event)),
                        maxlength: "200"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formularioPessoa.sobrenome]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[45] || (_cache[45] = _createTextVNode("E-mail", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((formularioPessoa.email) = $event)),
                        type: "email",
                        maxlength: "320"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formularioPessoa.email]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[46] || (_cache[46] = _createTextVNode("Telefone", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formularioPessoa.telefone) = $event)),
                        type: "tel",
                        maxlength: "40"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelText, formularioPessoa.telefone]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _cache[48] || (_cache[48] = _createTextVNode("Usuário associado (opcional)", -1 /* CACHED */)),
                      _withDirectives(_createElementVNode("select", {
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((formularioPessoa.idUsuario) = $event))
                      }, [
                        _cache[47] || (_cache[47] = _createElementVNode("option", { value: "" }, "Não vincular a uma conta", -1 /* CACHED */)),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuarios.value, (usuario) => {
                          return (_openBlock(), _createElementBlock("option", {
                            key: usuario.idUsuario,
                            value: String(usuario.idUsuario)
                          }, _toDisplayString(usuario.nome) + " " + _toDisplayString(usuario.sobrenome) + " — " + _toDisplayString(usuario.email), 9 /* TEXT, PROPS */, _hoisted_29))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 512 /* NEED_PATCH */), [
                        [_vModelSelect, formularioPessoa.idUsuario]
                      ])
                    ]),
                    _cache[51] || (_cache[51] = _createElementVNode("p", { class: "participants-hint" }, "A associação é opcional; cada conta pode identificar apenas um participante.", -1 /* CACHED */))
                  ]),
                  (!editaPessoa.value)
                    ? (_openBlock(), _createElementBlock("section", _hoisted_30, [
                        _cache[60] || (_cache[60] = _createElementVNode("h2", null, "Registrar participação", -1 /* CACHED */)),
                        _createElementVNode("label", null, [
                          _cache[53] || (_cache[53] = _createTextVNode("Tipo de iniciativa *", -1 /* CACHED */)),
                          _withDirectives(_createElementVNode("select", {
                            "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((formularioVinculo.tipoIniciativa) = $event)),
                            onChange: _cache[17] || (_cache[17] = $event => (formularioVinculo.idIniciativa = ''))
                          }, [...(_cache[52] || (_cache[52] = [
                            _createElementVNode("option", { value: "projeto" }, "Projeto", -1 /* CACHED */),
                            _createElementVNode("option", { value: "programa" }, "Programa", -1 /* CACHED */)
                          ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
                            [_vModelSelect, formularioVinculo.tipoIniciativa]
                          ])
                        ]),
                        _createElementVNode("label", null, [
                          _cache[55] || (_cache[55] = _createTextVNode("Iniciativa *", -1 /* CACHED */)),
                          _withDirectives(_createElementVNode("select", {
                            "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((formularioVinculo.idIniciativa) = $event)),
                            required: ""
                          }, [
                            _cache[54] || (_cache[54] = _createElementVNode("option", { value: "" }, "Selecione uma iniciativa", -1 /* CACHED */)),
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(iniciativas.value, (item) => {
                              return (_openBlock(), _createElementBlock("option", {
                                key: item.idProjeto || item.idPrograma,
                                value: String(item.idProjeto || item.idPrograma)
                              }, _toDisplayString(item.nomeProjeto || item.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_31))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 512 /* NEED_PATCH */), [
                            [_vModelSelect, formularioVinculo.idIniciativa]
                          ])
                        ]),
                        _createElementVNode("label", null, [
                          _cache[56] || (_cache[56] = _createTextVNode("Data de ingresso *", -1 /* CACHED */)),
                          _withDirectives(_createElementVNode("input", {
                            "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((formularioVinculo.dataIngresso) = $event)),
                            type: "date",
                            required: ""
                          }, null, 512 /* NEED_PATCH */), [
                            [_vModelText, formularioVinculo.dataIngresso]
                          ])
                        ]),
                        _createElementVNode("label", null, [
                          _cache[58] || (_cache[58] = _createTextVNode("Situação do vínculo *", -1 /* CACHED */)),
                          _withDirectives(_createElementVNode("select", {
                            "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((formularioVinculo.statusParticipacao) = $event))
                          }, [...(_cache[57] || (_cache[57] = [
                            _createElementVNode("option", { value: "ativa" }, "Ativa", -1 /* CACHED */),
                            _createElementVNode("option", { value: "suspensa" }, "Suspensa", -1 /* CACHED */),
                            _createElementVNode("option", { value: "desligada" }, "Desligada", -1 /* CACHED */)
                          ]))], 512 /* NEED_PATCH */), [
                            [_vModelSelect, formularioVinculo.statusParticipacao]
                          ])
                        ]),
                        (formularioVinculo.statusParticipacao === 'desligada')
                          ? (_openBlock(), _createElementBlock("label", _hoisted_32, [
                              _cache[59] || (_cache[59] = _createTextVNode("Data de desligamento *", -1 /* CACHED */)),
                              _withDirectives(_createElementVNode("input", {
                                "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((formularioVinculo.dataDesligamento) = $event)),
                                type: "date",
                                required: ""
                              }, null, 512 /* NEED_PATCH */), [
                                [_vModelText, formularioVinculo.dataDesligamento]
                              ])
                            ]))
                          : _createCommentVNode("v-if", true),
                        _cache[61] || (_cache[61] = _createElementVNode("p", { class: "participants-hint" }, "Um participante pode ter vínculos diferentes. Não é permitido duplicar um vínculo sem data de desligamento.", -1 /* CACHED */))
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("div", _hoisted_33, [
                    _createElementVNode("button", {
                      class: "participants-secondary",
                      type: "button",
                      onClick: voltarLista
                    }, "Cancelar"),
                    _createElementVNode("button", {
                      class: "participants-primary",
                      type: "submit",
                      disabled: salvando.value
                    }, _toDisplayString(salvando.value ? 'Salvando…' : editaPessoa.value ? 'Salvar alterações' : 'Salvar participante e vínculo'), 9 /* TEXT, PROPS */, _hoisted_34)
                  ])
                ], 32 /* NEED_HYDRATION */)
              ])
            ]))
          : _createCommentVNode("v-if", true),
        _cache[62] || (_cache[62] = _createElementVNode("footer", { class: "participants-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-fd30ec92"
export default componente
