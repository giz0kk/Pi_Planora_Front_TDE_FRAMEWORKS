import { unref as _unref, createVNode as _createVNode, withModifiers as _withModifiers, createElementVNode as _createElementVNode, withCtx as _withCtx, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, createElementBlock as _createElementBlock, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass, vModelSelect as _vModelSelect, withDirectives as _withDirectives, vModelText as _vModelText } from "../../vendor/vue.js"

const _hoisted_1 = { class: "codes-shell" }
const _hoisted_2 = { class: "codes-layout" }
const _hoisted_3 = { class: "codes-content app-content" }
const _hoisted_4 = { class: "codes-breadcrumb app-breadcrumb" }
const _hoisted_5 = {
  key: 1,
  class: "codes-success",
  role: "status"
}
const _hoisted_6 = {
  key: 2,
  class: "codes-card codes-generated"
}
const _hoisted_7 = { class: "codes-secret" }
const _hoisted_8 = { class: "codes-card" }
const _hoisted_9 = { class: "codes-table" }
const _hoisted_10 = ["disabled", "onClick"]
const _hoisted_11 = { key: 0 }
const _hoisted_12 = { key: 1 }
const _hoisted_13 = { class: "codes-card" }
const _hoisted_14 = ["value"]
const _hoisted_15 = ["min"]
const _hoisted_16 = { class: "codes-form-actions" }
const _hoisted_17 = ["disabled"]
const _hoisted_18 = {
  key: 0,
  class: "codes-hint"
}
const _hoisted_19 = { class: "codes-card codes-control" }

import AppTable from '../comum/AppTable.vue.js'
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
  __name: 'CodigosAutorizacaoAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const codigos = ref([])
const instituicoes = ref([])
const carregando = ref(true)
const gerando = ref(false)
const revogando = ref('')
const erro = ref('')
const mensagem = ref('')
const codigoGerado = ref('')
const agoraLocal = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)
const formulario = reactive({ idInstituicao: '', dataExpiracao: '', limiteUtilizacoes: 1 })
const ativos = computed(() => codigos.value.filter(item => situacao(item) === 'ativo').length)
const esgotados = computed(() => codigos.value.filter(item => situacao(item) === 'esgotado').length)

function navegar(destino) { emit('navegar', destino) }
function situacao(codigo) {
  if (codigo.statusCodigo === 'ativo' && new Date(codigo.dataExpiracao).getTime() <= Date.now()) return 'expirado'
  return codigo.statusCodigo
}
const rotulos = { ativo: 'Ativo', expirado: 'Expirado', revogado: 'Revogado', esgotado: 'Esgotado' }
function instituicaoDo(codigo) { return instituicoes.value.find(item => String(item.idInstituicao) === String(codigo.idInstituicao)) }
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
    const [listaCodigos, listaInstituicoes] = await Promise.all([listarTudo(api.listarCodigosAutorizacao), listarTudo(api.listarInstituicoes)])
    codigos.value = listaCodigos
    instituicoes.value = listaInstituicoes
    if (!formulario.idInstituicao && instituicoes.value.length) formulario.idInstituicao = String(instituicoes.value[0].idInstituicao)
  } catch (falha) { erro.value = falha.message }
  finally { carregando.value = false }
}
async function gerarCodigo() {
  erro.value = ''
  mensagem.value = ''
  codigoGerado.value = ''
  if (!formulario.idInstituicao || !formulario.dataExpiracao || !formulario.limiteUtilizacoes) {
    erro.value = 'Preencha a instituição, a validade e o limite de utilizações.'
    return
  }
  gerando.value = true
  try {
    const resposta = await api.criarCodigoAutorizacao(formulario.idInstituicao, {
      dataExpiracao: new Date(formulario.dataExpiracao).toISOString(),
      limiteUtilizacoes: Number(formulario.limiteUtilizacoes)
    })
    codigoGerado.value = resposta.codigo
    mensagem.value = 'Código gerado. Copie e compartilhe com a pessoa autorizada; ele não será exibido novamente.'
    formulario.dataExpiracao = ''
    formulario.limiteUtilizacoes = 1
    await carregar()
  } catch (falha) { erro.value = falha.message }
  finally { gerando.value = false }
}
async function copiarCodigo() {
  try {
    await navigator.clipboard.writeText(codigoGerado.value)
    mensagem.value = 'Código copiado para a área de transferência.'
  } catch { erro.value = 'Não foi possível copiar automaticamente. Selecione e copie o código exibido.' }
}
async function revogar(codigo) {
  if (situacao(codigo) !== 'ativo') return
  if (!window.confirm(`Revogar o código #${codigo.idCodigoAutorizacao}? Ele deixará de aceitar novos cadastros.`)) return
  revogando.value = String(codigo.idCodigoAutorizacao)
  erro.value = ''
  mensagem.value = ''
  try {
    await api.revogarCodigoAutorizacao(codigo.idCodigoAutorizacao)
    mensagem.value = `Código #${codigo.idCodigoAutorizacao} revogado.`
    await carregar()
  } catch (falha) { erro.value = falha.message }
  finally { revogando.value = '' }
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
      class: "codes-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "codes-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _createElementVNode("div", _hoisted_4, [
          _createElementVNode("a", {
            href: "#solicitacoes",
            onClick: _cache[0] || (_cache[0] = _withModifiers($event => (navegar('solicitacoes')), ["prevent"]))
          }, "Administração / Solicitações de acesso")
        ]),
        _createVNode(PageHeading, { class: "codes-heading" }, {
          default: _withCtx(() => [
            _cache[5] || (_cache[5] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Códigos de autorização"),
              _createElementVNode("p", null, "Controle a instituição, a validade e o limite de uso dos códigos.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              class: "codes-secondary",
              type: "button",
              onClick: _cache[1] || (_cache[1] = $event => (navegar('solicitacoes')))
            }, "Voltar às solicitações")
          ]),
          _: 1 /* STABLE */
        }),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "codes-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        (mensagem.value)
          ? (_openBlock(), _createElementBlock("p", _hoisted_5, _toDisplayString(mensagem.value), 1 /* TEXT */))
          : _createCommentVNode("v-if", true),
        (codigoGerado.value)
          ? (_openBlock(), _createElementBlock("section", _hoisted_6, [
              _cache[6] || (_cache[6] = _createElementVNode("div", null, [
                _createElementVNode("h2", null, "Código gerado"),
                _createElementVNode("p", null, "Este valor só aparece nesta tela agora. Compartilhe-o com a pessoa autorizada.")
              ], -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_7, [
                _createElementVNode("code", null, _toDisplayString(codigoGerado.value), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  onClick: copiarCodigo
                }, "Copiar código")
              ])
            ]))
          : _createCommentVNode("v-if", true),
        _createElementVNode("section", _hoisted_8, [
          _cache[10] || (_cache[10] = _createElementVNode("h2", null, "Autorizações de cadastro administrativo", -1 /* CACHED */)),
          _cache[11] || (_cache[11] = _createElementVNode("p", { class: "codes-caption" }, "Os códigos originais e seus hashes não aparecem na listagem.", -1 /* CACHED */)),
          _createVNode(AppTable, { class: "codes-table-wrap" }, {
            default: _withCtx(() => [
              _createElementVNode("table", _hoisted_9, [
                _cache[9] || (_cache[9] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "IDENTIFICAÇÃO"),
                    _createElementVNode("th", null, "INSTITUIÇÃO"),
                    _createElementVNode("th", null, "VALIDADE"),
                    _createElementVNode("th", null, "USO / LIMITE"),
                    _createElementVNode("th", null, "SITUAÇÃO / AÇÃO")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(codigos.value, (codigo) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: codigo.idCodigoAutorizacao
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, "Código #" + _toDisplayString(codigo.idCodigoAutorizacao), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(instituicaoDo(codigo)?.sigla || instituicaoDo(codigo)?.nomeInstituicao || `Instituição #${codigo.idInstituicao}`), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(dataHora(codigo.dataExpiracao)), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(codigo.quantidadeUtilizacoes) + " / " + _toDisplayString(codigo.limiteUtilizacoes), 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, {
                          class: _normalizeClass(["codes-status", 'codes-status--' + situacao(codigo)])
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(rotulos[situacao(codigo)]), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["class"]),
                        (situacao(codigo) === 'ativo')
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              class: "codes-link",
                              type: "button",
                              disabled: revogando.value === String(codigo.idCodigoAutorizacao),
                              onClick: $event => (revogar(codigo))
                            }, _toDisplayString(revogando.value === String(codigo.idCodigoAutorizacao) ? 'Revogando…' : 'Revogar'), 9 /* TEXT, PROPS */, _hoisted_10))
                          : _createCommentVNode("v-if", true)
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_11, [...(_cache[7] || (_cache[7] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "codes-empty"
                        }, "Carregando códigos…", -1 /* CACHED */)
                      ]))]))
                    : (!codigos.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_12, [...(_cache[8] || (_cache[8] = [
                          _createElementVNode("td", {
                            colspan: "5",
                            class: "codes-empty"
                          }, "Nenhum código de autorização cadastrado.", -1 /* CACHED */)
                        ]))]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }),
          _cache[12] || (_cache[12] = _createElementVNode("p", { class: "codes-caption" }, "Por segurança, o código completo não fica disponível na listagem.", -1 /* CACHED */))
        ]),
        _createElementVNode("section", _hoisted_13, [
          _cache[18] || (_cache[18] = _createElementVNode("h2", null, "Gerar código de autorização", -1 /* CACHED */)),
          _createElementVNode("form", {
            class: "codes-form",
            onSubmit: _withModifiers(gerarCodigo, ["prevent"])
          }, [
            _createElementVNode("label", null, [
              _cache[14] || (_cache[14] = _createTextVNode("Instituição *", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((formulario.idInstituicao) = $event)),
                required: ""
              }, [
                _cache[13] || (_cache[13] = _createElementVNode("option", {
                  value: "",
                  disabled: ""
                }, "Selecione a instituição", -1 /* CACHED */)),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(instituicoes.value, (item) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: item.idInstituicao,
                    value: String(item.idInstituicao)
                  }, _toDisplayString(item.nomeInstituicao), 9 /* TEXT, PROPS */, _hoisted_14))
                }), 128 /* KEYED_FRAGMENT */))
              ], 512 /* NEED_PATCH */), [
                [_vModelSelect, formulario.idInstituicao]
              ])
            ]),
            _createElementVNode("label", null, [
              _cache[15] || (_cache[15] = _createTextVNode("Data e hora de expiração *", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((formulario.dataExpiracao) = $event)),
                type: "datetime-local",
                min: _unref(agoraLocal),
                required: ""
              }, null, 8 /* PROPS */, _hoisted_15), [
                [_vModelText, formulario.dataExpiracao]
              ])
            ]),
            _createElementVNode("label", null, [
              _cache[16] || (_cache[16] = _createTextVNode("Limite de utilizações *", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((formulario.limiteUtilizacoes) = $event)),
                type: "number",
                min: "1",
                step: "1",
                required: ""
              }, null, 512 /* NEED_PATCH */), [
                [
                  _vModelText,
                  formulario.limiteUtilizacoes,
                  void 0,
                  { number: true }
                ]
              ])
            ]),
            _cache[17] || (_cache[17] = _createElementVNode("p", { class: "codes-hint" }, "A validade deve ser posterior à criação e o limite de uso deve ser maior que zero. O código será mostrado uma única vez após a geração.", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_16, [
              _createElementVNode("button", {
                class: "codes-primary",
                type: "submit",
                disabled: gerando.value || carregando.value || !instituicoes.value.length
              }, _toDisplayString(gerando.value ? 'Gerando…' : 'Gerar código'), 9 /* TEXT, PROPS */, _hoisted_17)
            ])
          ], 32 /* NEED_HYDRATION */),
          (!carregando.value && !instituicoes.value.length)
            ? (_openBlock(), _createElementBlock("p", _hoisted_18, "Cadastre uma instituição antes de gerar códigos."))
            : _createCommentVNode("v-if", true)
        ]),
        _createElementVNode("section", _hoisted_19, [
          _cache[22] || (_cache[22] = _createElementVNode("h2", null, "Controle de utilização", -1 /* CACHED */)),
          _createElementVNode("p", null, [
            _cache[19] || (_cache[19] = _createTextVNode("Ativos e dentro da validade: ", -1 /* CACHED */)),
            _createElementVNode("strong", null, _toDisplayString(ativos.value), 1 /* TEXT */),
            _cache[20] || (_cache[20] = _createTextVNode(" · Esgotados: ", -1 /* CACHED */)),
            _createElementVNode("strong", null, _toDisplayString(esgotados.value), 1 /* TEXT */),
            _cache[21] || (_cache[21] = _createTextVNode(". Códigos revogados e expirados não aceitam novos cadastros.", -1 /* CACHED */))
          ]),
          _cache[23] || (_cache[23] = _createElementVNode("small", null, "A situação é exibida a partir do estado registrado e da data de expiração.", -1 /* CACHED */))
        ]),
        _cache[24] || (_cache[24] = _createElementVNode("footer", { class: "codes-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-0001a940"
export default componente
