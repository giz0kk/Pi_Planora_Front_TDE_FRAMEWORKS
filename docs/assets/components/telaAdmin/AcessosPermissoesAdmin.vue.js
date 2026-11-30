import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, toDisplayString as _toDisplayString, withCtx as _withCtx, createBlock as _createBlock, renderList as _renderList, Fragment as _Fragment, vModelSelect as _vModelSelect, withDirectives as _withDirectives, normalizeClass as _normalizeClass, withModifiers as _withModifiers, vModelText as _vModelText, vModelCheckbox as _vModelCheckbox, createStaticVNode as _createStaticVNode } from "../../vendor/vue.js"

const _hoisted_1 = { class: "access-shell" }
const _hoisted_2 = { class: "access-layout" }
const _hoisted_3 = { class: "access-content app-content" }
const _hoisted_4 = ["disabled"]
const _hoisted_5 = {
  key: 0,
  class: "access-spinner",
  "aria-hidden": "true"
}
const _hoisted_6 = {
  key: 1,
  class: "access-success",
  role: "status"
}
const _hoisted_7 = { class: "access-card" }
const _hoisted_8 = { class: "access-filters" }
const _hoisted_9 = ["value"]
const _hoisted_10 = {
  class: "access-list-meta",
  "aria-live": "polite"
}
const _hoisted_11 = { class: "access-table" }
const _hoisted_12 = ["onClick"]
const _hoisted_13 = ["onClick"]
const _hoisted_14 = { key: 0 }
const _hoisted_15 = {
  key: 2,
  class: "access-card"
}
const _hoisted_16 = { class: "access-edit-grid" }
const _hoisted_17 = ["value"]
const _hoisted_18 = ["value"]
const _hoisted_19 = { class: "access-profiles" }
const _hoisted_20 = ["value"]
const _hoisted_21 = { class: "access-actions" }
const _hoisted_22 = ["disabled"]
const _hoisted_23 = {
  key: 3,
  class: "access-card access-no-selection"
}
const _hoisted_24 = { class: "access-card" }
const _hoisted_25 = { class: "access-permissions-heading" }
const _hoisted_26 = { key: 0 }
const _hoisted_27 = { class: "access-table access-permissions" }
const _hoisted_28 = ["aria-label", "checked", "disabled", "onChange"]
const _hoisted_29 = {
  key: 1,
  class: "access-empty-note"
}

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
  __name: 'AcessosPermissoesAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const usuarios = ref([])
const instituicoes = ref([])
const tiposVinculo = ref([])
const perfis = ref([])
const permissoes = ref([])
const selecionado = ref(null)
const carregando = ref(true)
const salvando = ref(false)
const salvandoPermissoes = ref(false)
const erro = ref('')
const sucesso = ref('')
let temporizadorBusca
const filtros = reactive({ busca: '', perfil: '', status: '' })
const formulario = reactive({ nome: '', sobrenome: '', email: '', telefone: '', idInstituicao: '', idTipoVinculo: '', statusConta: 'pendente', perfis: [] })

const perfisFiltrados = computed(() => filtros.perfil ? usuarios.value.filter(usuario => usuario.perfis.some(perfil => String(perfil.idPerfil) === String(filtros.perfil))) : usuarios.value)
const usuariosFiltrados = computed(() => filtros.status ? perfisFiltrados.value.filter(usuario => usuario.statusConta === filtros.status) : perfisFiltrados.value)
const nomeCompleto = usuario => [usuario?.nome, usuario?.sobrenome].filter(Boolean).join(' ')
const nomePerfil = perfil => ({ usuario: 'Usuário comum', administrador: 'Administrador' }[perfil.nomePerfil] || perfil.nomePerfil)
const nomePermissao = permissao => ({ consultar: 'Consultar', cadastrar: 'Cadastrar', editar: 'Editar', excluir: 'Excluir' }[permissao.nomePermissao] || permissao.nomePermissao)
function navegar(destino) { emit('navegar', destino) }
function definirSelecionado(usuario, limparSucesso = true) {
  selecionado.value = usuario
  Object.assign(formulario, {
    nome: usuario.nome || '', sobrenome: usuario.sobrenome || '', email: usuario.email || '', telefone: usuario.telefone || '',
    idInstituicao: usuario.idInstituicao == null ? '' : String(usuario.idInstituicao),
    idTipoVinculo: usuario.idTipoVinculo == null ? '' : String(usuario.idTipoVinculo),
    statusConta: usuario.statusConta,
    perfis: usuario.perfis.map(perfil => String(perfil.idPerfil))
  })
  if (limparSucesso) sucesso.value = ''
}
async function listarTudo(funcao) {
  let pagina = 1
  let total = 0
  const dados = []
  do {
    const resposta = await funcao({ pagina, limite: 100 })
    dados.push(...resposta.dados)
    total = resposta.paginacao.total
    pagina += 1
  } while (dados.length < total)
  return dados
}
function buscarComAtraso() {
  clearTimeout(temporizadorBusca)
  temporizadorBusca = setTimeout(() => carregar(), 250)
}
async function carregar() {
  carregando.value = true
  erro.value = ''
  try {
    const [listaUsuarios, listaInstituicoes, listaTipos, listaPerfis, listaPermissoes] = await Promise.all([
      carregarTodosUsuarios(),
      listarTudo(api.listarInstituicoes), listarTudo(api.listarTiposVinculo), listarTudo(api.listarPerfis), listarTudo(api.listarPermissoes)
    ])
    usuarios.value = listaUsuarios
    instituicoes.value = listaInstituicoes
    tiposVinculo.value = listaTipos
    perfis.value = listaPerfis
    permissoes.value = listaPermissoes
    if (selecionado.value) {
      const atualizado = usuarios.value.find(item => String(item.idUsuario) === String(selecionado.value.idUsuario))
      if (atualizado) definirSelecionado(atualizado, false)
      else { selecionado.value = null }
    }
    if (!selecionado.value && usuarios.value.length) definirSelecionado(usuarios.value[0])
  } catch (falha) { erro.value = falha.message }
  finally { carregando.value = false }
}
async function carregarTodosUsuarios() {
  let pagina = 1
  let total = 0
  const dados = []
  do {
    const resposta = await api.listarUsuarios({ pagina, limite: 100, busca: filtros.busca.trim() })
    dados.push(...resposta.dados)
    total = resposta.paginacao.total
    pagina += 1
  } while (dados.length < total)
  return dados
}
async function salvarAcesso() {
  if (!selecionado.value) return
  if (!formulario.perfis.length) { erro.value = 'Selecione ao menos um perfil para o usuário.'; return }
  salvando.value = true
  erro.value = ''
  sucesso.value = ''
  try {
    const idUsuario = selecionado.value.idUsuario
    await api.atualizarUsuario(idUsuario, {
      nome: formulario.nome, sobrenome: formulario.sobrenome, email: formulario.email, telefone: formulario.telefone || null,
      idInstituicao: formulario.idInstituicao || null, idTipoVinculo: formulario.idTipoVinculo || null, statusConta: formulario.statusConta
    })
    const existentes = selecionado.value.perfis.map(perfil => String(perfil.idPerfil))
    for (const idPerfil of formulario.perfis.filter(id => !existentes.includes(id))) await api.atribuirPerfilUsuario(idUsuario, idPerfil)
    for (const idPerfil of existentes.filter(id => !formulario.perfis.includes(id))) await api.removerPerfilUsuario(idUsuario, idPerfil)
    sucesso.value = 'Acesso atualizado.'
    await carregar()
  } catch (falha) {
    await carregar()
    erro.value = falha.message
  }
  finally { salvando.value = false }
}
function possuiPermissao(perfil, permissao) { return perfil.permissoes.some(item => String(item.idPermissao) === String(permissao.idPermissao)) }
async function alterarPermissao(perfil, permissao, evento) {
  const incluir = evento.target.checked
  salvandoPermissoes.value = true
  erro.value = ''
  try {
    if (incluir) await api.atribuirPermissaoPerfil(perfil.idPerfil, permissao.idPermissao)
    else await api.removerPermissaoPerfil(perfil.idPerfil, permissao.idPermissao)
    const item = perfis.value.find(atual => String(atual.idPerfil) === String(perfil.idPerfil))
    if (incluir) item.permissoes.push(permissao)
    else item.permissoes = item.permissoes.filter(atual => String(atual.idPermissao) !== String(permissao.idPermissao))
  } catch (falha) { evento.target.checked = !incluir; erro.value = falha.message }
  finally { salvandoPermissoes.value = false }
}
async function sair() { try { await auth.logout(); navegar('login') } catch (falha) { erro.value = falha.message } }

onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) { navegar('login'); return }
  await carregar()
})
onUnmounted(() => clearTimeout(temporizadorBusca))

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "access-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "access-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[36] || (_cache[36] = _createElementVNode("div", { class: "access-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Acessos e permissões")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "access-heading" }, {
          default: _withCtx(() => [
            _cache[11] || (_cache[11] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Usuários e permissões"),
              _createElementVNode("p", null, "Gerencie contas, perfis e permissões de acesso.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "access-refresh",
              type: "button",
              disabled: carregando.value,
              onClick: carregar
            }, [
              (carregando.value)
                ? (_openBlock(), _createElementBlock("span", _hoisted_5))
                : _createCommentVNode("v-if", true),
              _createTextVNode(_toDisplayString(carregando.value ? 'Atualizando…' : 'Atualizar'), 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_4)
          ]),
          _: 1 /* STABLE */
        }),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "access-error"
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
          _createElementVNode("div", _hoisted_8, [
            _createElementVNode("label", null, [
              _cache[12] || (_cache[12] = _createTextVNode("Buscar usuário", -1 /* CACHED */)),
              _createVNode(SearchInput, {
                type: "text",
                modelValue: filtros.busca,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filtros.busca) = $event)),
                placeholder: "Nome ou e-mail",
                onInput: buscarComAtraso
              }, null, 8 /* PROPS */, ["modelValue"])
            ]),
            _createElementVNode("label", null, [
              _cache[14] || (_cache[14] = _createTextVNode("Perfil", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filtros.perfil) = $event))
              }, [
                _cache[13] || (_cache[13] = _createElementVNode("option", { value: "" }, "Todos os perfis", -1 /* CACHED */)),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(perfis.value, (perfil) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: perfil.idPerfil,
                    value: String(perfil.idPerfil)
                  }, _toDisplayString(nomePerfil(perfil)), 9 /* TEXT, PROPS */, _hoisted_9))
                }), 128 /* KEYED_FRAGMENT */))
              ], 512 /* NEED_PATCH */), [
                [_vModelSelect, filtros.perfil]
              ])
            ]),
            _createElementVNode("label", null, [
              _cache[16] || (_cache[16] = _createTextVNode("Situação da conta", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filtros.status) = $event))
              }, [...(_cache[15] || (_cache[15] = [
                _createStaticVNode("<option value=\"\" data-v-957855e7>Todas</option><option value=\"ativa\" data-v-957855e7>Ativa</option><option value=\"pendente\" data-v-957855e7>Pendente</option><option value=\"bloqueada\" data-v-957855e7>Bloqueada</option><option value=\"inativa\" data-v-957855e7>Inativa</option>", 5)
              ]))], 512 /* NEED_PATCH */), [
                [_vModelSelect, filtros.status]
              ])
            ])
          ]),
          _createElementVNode("p", _hoisted_10, _toDisplayString(carregando.value ? 'Carregando usuários e permissões…' : `${usuariosFiltrados.value.length} usuário(s) encontrado(s)`), 1 /* TEXT */),
          _createVNode(AppTable, { class: "access-table-wrap" }, {
            default: _withCtx(() => [
              _createElementVNode("table", _hoisted_11, [
                _cache[19] || (_cache[19] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "USUÁRIO"),
                    _createElementVNode("th", null, "INSTITUIÇÃO"),
                    _createElementVNode("th", null, "PERFIL"),
                    _createElementVNode("th", null, "CONTA"),
                    _createElementVNode("th", null, "AÇÃO")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(usuariosFiltrados.value, (usuario) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: usuario.idUsuario,
                      class: _normalizeClass({ 'is-selected': selecionado.value?.idUsuario === usuario.idUsuario }),
                      onClick: $event => (definirSelecionado(usuario))
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(nomeCompleto(usuario)), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(usuario.email), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(usuario.siglaInstituicao || usuario.nomeInstituicao || '—'), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(usuario.perfis.map(nomePerfil).join(', ') || 'Sem perfil'), 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, {
                          class: _normalizeClass(["access-badge", 'access-badge--' + usuario.statusConta])
                        }, {
                          default: _withCtx(() => [
                            _cache[17] || (_cache[17] = _createElementVNode("i", null, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString({ ativa: 'Ativa', pendente: 'Pendente', bloqueada: 'Bloqueada', inativa: 'Inativa' }[usuario.statusConta]), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["class"])
                      ]),
                      _createElementVNode("td", null, [
                        _createElementVNode("button", {
                          class: "access-link",
                          type: "button",
                          onClick: _withModifiers($event => (definirSelecionado(usuario)), ["stop"])
                        }, "Editar acesso", 8 /* PROPS */, _hoisted_13)
                      ])
                    ], 10 /* CLASS, PROPS */, _hoisted_12))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (!carregando.value && !usuariosFiltrados.value.length)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_14, [...(_cache[18] || (_cache[18] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "access-empty"
                        }, "Nenhum usuário encontrado.", -1 /* CACHED */)
                      ]))]))
                    : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        (selecionado.value)
          ? (_openBlock(), _createElementBlock("section", _hoisted_15, [
              _createElementVNode("h2", null, "Editar acesso · " + _toDisplayString(nomeCompleto(selecionado.value)), 1 /* TEXT */),
              _createElementVNode("form", {
                class: "access-edit-form",
                onSubmit: _withModifiers(salvarAcesso, ["prevent"])
              }, [
                _createElementVNode("div", _hoisted_16, [
                  _createElementVNode("label", null, [
                    _cache[20] || (_cache[20] = _createTextVNode("Nome", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((formulario.nome) = $event)),
                      required: ""
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelText, formulario.nome]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[21] || (_cache[21] = _createTextVNode("Sobrenome", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((formulario.sobrenome) = $event)),
                      required: ""
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelText, formulario.sobrenome]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[22] || (_cache[22] = _createTextVNode("E-mail", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((formulario.email) = $event)),
                      type: "email",
                      required: ""
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelText, formulario.email]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[23] || (_cache[23] = _createTextVNode("Telefone", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((formulario.telefone) = $event))
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelText, formulario.telefone]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[25] || (_cache[25] = _createTextVNode("Instituição", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((formulario.idInstituicao) = $event))
                    }, [
                      _cache[24] || (_cache[24] = _createElementVNode("option", { value: "" }, "Sem instituição", -1 /* CACHED */)),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(instituicoes.value, (item) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: item.idInstituicao,
                          value: String(item.idInstituicao)
                        }, _toDisplayString(item.nomeInstituicao), 9 /* TEXT, PROPS */, _hoisted_17))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.idInstituicao]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[27] || (_cache[27] = _createTextVNode("Tipo de vínculo", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formulario.idTipoVinculo) = $event))
                    }, [
                      _cache[26] || (_cache[26] = _createElementVNode("option", { value: "" }, "Não informado", -1 /* CACHED */)),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(tiposVinculo.value, (item) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: item.idTipoVinculo,
                          value: String(item.idTipoVinculo)
                        }, _toDisplayString(item.descricao || item.nomeVinculo), 9 /* TEXT, PROPS */, _hoisted_18))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.idTipoVinculo]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _cache[29] || (_cache[29] = _createTextVNode("Situação da conta", -1 /* CACHED */)),
                    _withDirectives(_createElementVNode("select", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((formulario.statusConta) = $event))
                    }, [...(_cache[28] || (_cache[28] = [
                      _createElementVNode("option", { value: "ativa" }, "Ativa", -1 /* CACHED */),
                      _createElementVNode("option", { value: "pendente" }, "Pendente", -1 /* CACHED */),
                      _createElementVNode("option", { value: "bloqueada" }, "Bloqueada", -1 /* CACHED */),
                      _createElementVNode("option", { value: "inativa" }, "Inativa", -1 /* CACHED */)
                    ]))], 512 /* NEED_PATCH */), [
                      [_vModelSelect, formulario.statusConta]
                    ])
                  ])
                ]),
                _createElementVNode("fieldset", _hoisted_19, [
                  _cache[30] || (_cache[30] = _createElementVNode("legend", null, "Perfis de acesso", -1 /* CACHED */)),
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(perfis.value, (perfil) => {
                    return (_openBlock(), _createElementBlock("label", {
                      key: perfil.idPerfil
                    }, [
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formulario.perfis) = $event)),
                        type: "checkbox",
                        value: String(perfil.idPerfil)
                      }, null, 8 /* PROPS */, _hoisted_20), [
                        [_vModelCheckbox, formulario.perfis]
                      ]),
                      _createTextVNode(_toDisplayString(nomePerfil(perfil)), 1 /* TEXT */)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]),
                _cache[31] || (_cache[31] = _createElementVNode("p", { class: "access-hint" }, "O usuário precisa manter ao menos um perfil.", -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_21, [
                  _createElementVNode("button", {
                    class: "access-primary",
                    type: "submit",
                    disabled: salvando.value
                  }, _toDisplayString(salvando.value ? 'Salvando…' : 'Salvar acesso'), 9 /* TEXT, PROPS */, _hoisted_22)
                ])
              ], 32 /* NEED_HYDRATION */)
            ]))
          : (!carregando.value)
            ? (_openBlock(), _createElementBlock("section", _hoisted_23, [...(_cache[32] || (_cache[32] = [
                _createElementVNode("h2", null, "Nenhum usuário selecionado", -1 /* CACHED */),
                _createElementVNode("p", null, "Use a busca ou os filtros acima para localizar uma conta e editar seu acesso.", -1 /* CACHED */)
              ]))]))
            : _createCommentVNode("v-if", true),
        _createElementVNode("section", _hoisted_24, [
          _createElementVNode("div", _hoisted_25, [
            _cache[33] || (_cache[33] = _createElementVNode("div", null, [
              _createElementVNode("h2", null, "Permissões por perfil"),
              _createElementVNode("p", null, "As alterações são aplicadas imediatamente.")
            ], -1 /* CACHED */)),
            (salvandoPermissoes.value)
              ? (_openBlock(), _createElementBlock("small", _hoisted_26, "Salvando…"))
              : _createCommentVNode("v-if", true)
          ]),
          (perfis.value.length && permissoes.value.length)
            ? (_openBlock(), _createBlock(AppTable, {
                key: 0,
                class: "access-table-wrap"
              }, {
                default: _withCtx(() => [
                  _createElementVNode("table", _hoisted_27, [
                    _createElementVNode("thead", null, [
                      _createElementVNode("tr", null, [
                        _cache[34] || (_cache[34] = _createElementVNode("th", null, "PERFIL", -1 /* CACHED */)),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(permissoes.value, (permissao) => {
                          return (_openBlock(), _createElementBlock("th", {
                            key: permissao.idPermissao
                          }, _toDisplayString(nomePermissao(permissao)), 1 /* TEXT */))
                        }), 128 /* KEYED_FRAGMENT */))
                      ])
                    ]),
                    _createElementVNode("tbody", null, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(perfis.value, (perfil) => {
                        return (_openBlock(), _createElementBlock("tr", {
                          key: perfil.idPerfil
                        }, [
                          _createElementVNode("td", null, [
                            _createElementVNode("strong", null, _toDisplayString(nomePerfil(perfil)), 1 /* TEXT */),
                            _createElementVNode("small", null, _toDisplayString(perfil.descricao), 1 /* TEXT */)
                          ]),
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(permissoes.value, (permissao) => {
                            return (_openBlock(), _createElementBlock("td", {
                              key: permissao.idPermissao
                            }, [
                              _createElementVNode("input", {
                                type: "checkbox",
                                "aria-label": `${nomePermissao(permissao)}: ${nomePerfil(perfil)}`,
                                checked: possuiPermissao(perfil, permissao),
                                disabled: salvandoPermissoes.value,
                                onChange: $event => (alterarPermissao(perfil, permissao, $event))
                              }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_28)
                            ]))
                          }), 128 /* KEYED_FRAGMENT */))
                        ]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ])
                  ])
                ]),
                _: 1 /* STABLE */
              }))
            : (_openBlock(), _createElementBlock("p", _hoisted_29, "Nenhum perfil ou permissão cadastrado.")),
          _cache[35] || (_cache[35] = _createElementVNode("p", { class: "access-hint" }, "A configuração inicial vem dos perfis cadastrados no banco.", -1 /* CACHED */))
        ]),
        _cache[37] || (_cache[37] = _createElementVNode("footer", { class: "access-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-957855e7"
export default componente
