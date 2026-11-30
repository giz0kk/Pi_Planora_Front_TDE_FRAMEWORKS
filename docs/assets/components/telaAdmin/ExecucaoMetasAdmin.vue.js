import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, toDisplayString as _toDisplayString, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, createElementBlock as _createElementBlock, vModelSelect as _vModelSelect, withDirectives as _withDirectives, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass, vModelText as _vModelText, withModifiers as _withModifiers, createStaticVNode as _createStaticVNode } from "../../vendor/vue.js"

const _hoisted_1 = { class: "execution-shell" }
const _hoisted_2 = { class: "execution-layout" }
const _hoisted_3 = { class: "execution-content app-content" }
const _hoisted_4 = {
  key: 1,
  class: "execution-message execution-success",
  role: "status"
}
const _hoisted_5 = { class: "execution-filters" }
const _hoisted_6 = ["value"]
const _hoisted_7 = { class: "execution-table-card" }
const _hoisted_8 = { key: 0 }
const _hoisted_9 = { key: 0 }
const _hoisted_10 = { key: 1 }
const _hoisted_11 = { key: 0 }
const _hoisted_12 = { key: 0 }
const _hoisted_13 = ["onClick"]
const _hoisted_14 = { key: 0 }
const _hoisted_15 = { key: 1 }
const _hoisted_16 = { class: "execution-forms-grid" }
const _hoisted_17 = { class: "execution-form-row" }
const _hoisted_18 = { class: "execution-form-row" }
const _hoisted_19 = { class: "execution-form-row" }
const _hoisted_20 = { class: "execution-form-actions" }
const _hoisted_21 = ["disabled"]
const _hoisted_22 = ["disabled"]
const _hoisted_23 = { class: "execution-right-column" }
const _hoisted_24 = { class: "execution-hint" }
const _hoisted_25 = ["disabled"]
const _hoisted_26 = { class: "execution-updates-card" }
const _hoisted_27 = { key: 0 }
const _hoisted_28 = {
  key: 1,
  class: "execution-update-status"
}
const _hoisted_29 = {
  key: 0,
  class: "execution-hint"
}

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
  __name: 'ExecucaoMetasAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const programas = ref([])
const projetos = ref([])
const metas = ref([])
const atualizacoes = ref([])
const carregando = ref(false)
const salvandoMeta = ref(false)
const salvandoAtualizacao = ref(false)
const erro = ref('')
const sucesso = ref('')
const tipo = ref('projeto')
const idIniciativa = ref('')
const metaEditando = ref(null)
const formularioMeta = reactive({ descricao: '', indicador: '', unidadeMedida: '', valorPrevisto: '', valorAlcancado: '', prazo: '', statusMeta: 'pendente' })
const formularioAtualizacao = reactive({ descricao: '', resultado: '', statusRegistrado: '' })
const iniciativas = computed(() => tipo.value === 'programa' ? programas.value : projetos.value)
const ids = computed(() => tipo.value === 'programa' ? { idPrograma: idIniciativa.value } : { idProjeto: idIniciativa.value })
const statusMeta = { pendente: 'Pendente', em_andamento: 'Em andamento', atingida: 'Atingida', nao_atingida: 'Não atingida', cancelada: 'Cancelada' }
const statusAtualizacao = { planejado: 'Planejado', em_andamento: 'Em andamento', concluido: 'Concluído', suspenso: 'Suspenso', cancelado: 'Cancelado' }

function formatarData(valor) {
  if (!valor) return '—'
  const [ano, mes, dia] = String(valor).slice(0, 10).split('-')
  return ano && mes && dia ? dia + '/' + mes + '/' + ano : '—'
}
function limparMeta() {
  metaEditando.value = null
  Object.assign(formularioMeta, { descricao: '', indicador: '', unidadeMedida: '', valorPrevisto: '', valorAlcancado: '', prazo: '', statusMeta: 'pendente' })
}
function editarMeta(meta) {
  metaEditando.value = meta.idMeta
  Object.assign(formularioMeta, {
    descricao: meta.descricao || '', indicador: meta.indicador || '', unidadeMedida: meta.unidadeMedida || '',
    valorPrevisto: meta.valorPrevisto ?? '', valorAlcancado: meta.valorAlcancado ?? '', prazo: meta.prazo || '', statusMeta: meta.statusMeta
  })
  document.querySelector('.execution-meta-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
async function carregarDados() {
  if (!idIniciativa.value) { metas.value = []; atualizacoes.value = []; return }
  carregando.value = true
  erro.value = ''
  try {
    const [resMetas, resAtualizacoes] = await Promise.all([
      api.listarMetas({ pagina: 1, limite: 100, ...ids.value }),
      api.listarAtualizacoes({ pagina: 1, limite: 100, ...ids.value })
    ])
    metas.value = resMetas.dados
    atualizacoes.value = resAtualizacoes.dados
  } catch (falha) { erro.value = falha.message }
  finally { carregando.value = false }
}
function trocarIniciativa() { limparMeta(); carregarDados() }

async function salvarMeta() {
  if (!idIniciativa.value) { erro.value = 'Selecione uma iniciativa.'; return }
  salvandoMeta.value = true
  erro.value = ''
  sucesso.value = ''
  const campos = {
    descricao: formularioMeta.descricao.trim(),
    indicador: formularioMeta.indicador.trim() || null,
    unidadeMedida: formularioMeta.unidadeMedida.trim() || null,
    valorPrevisto: formularioMeta.valorPrevisto === '' ? null : formularioMeta.valorPrevisto,
    valorAlcancado: formularioMeta.valorAlcancado === '' ? null : formularioMeta.valorAlcancado,
    prazo: formularioMeta.prazo || null, statusMeta: formularioMeta.statusMeta
  }
  try {
    if (metaEditando.value) {
      await api.atualizarMeta(metaEditando.value, campos)
      sucesso.value = 'Meta atualizada.'
    } else {
      await api.criarMeta({ ...ids.value, ...campos })
      sucesso.value = 'Meta cadastrada.'
    }
    limparMeta()
    await carregarDados()
  } catch (falha) { erro.value = falha.message }
  finally { salvandoMeta.value = false }
}
async function excluirMeta() {
  if (!metaEditando.value || !window.confirm('Excluir esta meta?')) return
  salvandoMeta.value = true
  erro.value = ''
  try {
    await api.excluirMeta(metaEditando.value)
    limparMeta()
    sucesso.value = 'Meta excluída.'
    await carregarDados()
  } catch (falha) { erro.value = falha.message }
  finally { salvandoMeta.value = false }
}
async function publicarAtualizacao() {
  if (!idIniciativa.value) { erro.value = 'Selecione uma iniciativa.'; return }
  salvandoAtualizacao.value = true
  erro.value = ''
  sucesso.value = ''
  try {
    await api.criarAtualizacao({
      ...ids.value, descricao: formularioAtualizacao.descricao.trim(),
      resultado: formularioAtualizacao.resultado.trim() || null,
      statusRegistrado: formularioAtualizacao.statusRegistrado || null
    })
    Object.assign(formularioAtualizacao, { descricao: '', resultado: '', statusRegistrado: '' })
    sucesso.value = 'Atualização publicada.'
    await carregarDados()
  } catch (falha) { erro.value = falha.message }
  finally { salvandoAtualizacao.value = false }
}
async function sair() {
  try { await auth.logout(); emit('navegar', 'login') }
  catch (falha) { erro.value = falha.message }
}
onMounted(async () => {
  const usuario = await auth.verificarSessao()
  if (!usuario || !usuario.perfis?.includes('administrador')) { emit('navegar', 'login'); return }
  try {
    const [resProgramas, resProjetos] = await Promise.all([
      api.listarProgramas({ pagina: 1, limite: 100 }),
      api.listarProjetos({ pagina: 1, limite: 100 })
    ])
    programas.value = resProgramas.dados
    projetos.value = resProjetos.dados
    if (projetos.value.length) idIniciativa.value = String(projetos.value[0].idProjeto)
    else if (programas.value.length) { tipo.value = 'programa'; idIniciativa.value = String(programas.value[0].idPrograma) }
    await carregarDados()
  } catch (falha) { erro.value = falha.message }
})

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "execution-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "execution-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[37] || (_cache[37] = _createElementVNode("div", { class: "execution-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Execução e metas")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, { class: "execution-heading" }, {
          default: _withCtx(() => [...(_cache[13] || (_cache[13] = [
            _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Execução e resultados"),
              _createElementVNode("p", null, "Acompanhe metas e registre o andamento das iniciativas.")
            ], -1 /* CACHED */)
          ]))]),
          _: 1 /* STABLE */
        }),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "execution-message execution-error"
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
        _createElementVNode("div", _hoisted_5, [
          _createElementVNode("label", null, [
            _cache[15] || (_cache[15] = _createTextVNode("Tipo de iniciativa *", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((tipo).value = $event)),
              onChange: _cache[1] || (_cache[1] = $event => {idIniciativa.value = ''; trocarIniciativa()})
            }, [...(_cache[14] || (_cache[14] = [
              _createElementVNode("option", { value: "projeto" }, "Projeto", -1 /* CACHED */),
              _createElementVNode("option", { value: "programa" }, "Programa", -1 /* CACHED */)
            ]))], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, tipo.value]
            ])
          ]),
          _createElementVNode("label", null, [
            _cache[17] || (_cache[17] = _createTextVNode("Iniciativa *", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((idIniciativa).value = $event)),
              onChange: trocarIniciativa
            }, [
              _cache[16] || (_cache[16] = _createElementVNode("option", { value: "" }, "Selecione uma iniciativa", -1 /* CACHED */)),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(iniciativas.value, (item) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: item.idProjeto || item.idPrograma,
                  value: String(item.idProjeto || item.idPrograma)
                }, _toDisplayString(item.nomeProjeto || item.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_6))
              }), 128 /* KEYED_FRAGMENT */))
            ], 544 /* NEED_HYDRATION, NEED_PATCH */), [
              [_vModelSelect, idIniciativa.value]
            ])
          ])
        ]),
        _createElementVNode("section", _hoisted_7, [
          _createVNode(AppTable, { class: "execution-table-scroll" }, {
            default: _withCtx(() => [
              _createElementVNode("table", null, [
                _cache[21] || (_cache[21] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "META / INDICADOR"),
                    _createElementVNode("th", null, "PREVISTO"),
                    _createElementVNode("th", null, "ALCANÇADO"),
                    _createElementVNode("th", null, "SITUAÇÃO"),
                    _createElementVNode("th", null, "AÇÃO")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(metas.value, (meta) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: meta.idMeta
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(meta.descricao), 1 /* TEXT */),
                        (meta.indicador)
                          ? (_openBlock(), _createElementBlock("small", _hoisted_8, [
                              _createTextVNode("Indicador: " + _toDisplayString(meta.indicador), 1 /* TEXT */),
                              (meta.unidadeMedida)
                                ? (_openBlock(), _createElementBlock("span", _hoisted_9, " · " + _toDisplayString(meta.unidadeMedida), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (meta.prazo)
                          ? (_openBlock(), _createElementBlock("small", _hoisted_10, "Prazo: " + _toDisplayString(formatarData(meta.prazo)), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ]),
                      _createElementVNode("td", null, [
                        _createTextVNode(_toDisplayString(meta.valorPrevisto ?? '—'), 1 /* TEXT */),
                        (meta.unidadeMedida)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_11, _toDisplayString(meta.unidadeMedida), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ]),
                      _createElementVNode("td", null, [
                        _createTextVNode(_toDisplayString(meta.valorAlcancado ?? '—'), 1 /* TEXT */),
                        (meta.unidadeMedida)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_12, _toDisplayString(meta.unidadeMedida), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ]),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, {
                          class: _normalizeClass(["execution-status", 'execution-status--' + meta.statusMeta])
                        }, {
                          default: _withCtx(() => [
                            _cache[18] || (_cache[18] = _createElementVNode("span", {
                              class: "execution-status-dot",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(statusMeta[meta.statusMeta] || meta.statusMeta), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["class"])
                      ]),
                      _createElementVNode("td", null, [
                        _createElementVNode("button", {
                          class: "execution-row-action",
                          type: "button",
                          onClick: $event => (editarMeta(meta))
                        }, "Editar meta", 8 /* PROPS */, _hoisted_13)
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_14, [...(_cache[19] || (_cache[19] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "execution-empty"
                        }, "Carregando metas…", -1 /* CACHED */)
                      ]))]))
                    : (!metas.value.length)
                      ? (_openBlock(), _createElementBlock("tr", _hoisted_15, [...(_cache[20] || (_cache[20] = [
                          _createElementVNode("td", {
                            colspan: "5",
                            class: "execution-empty"
                          }, "Nenhuma meta cadastrada para esta iniciativa.", -1 /* CACHED */)
                        ]))]))
                      : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _createElementVNode("div", _hoisted_16, [
          _createElementVNode("form", {
            class: "execution-form-card execution-meta-form",
            onSubmit: _withModifiers(salvarMeta, ["prevent"])
          }, [
            _createElementVNode("h2", null, _toDisplayString(metaEditando.value ? 'Editar meta' : 'Nova meta'), 1 /* TEXT */),
            _createElementVNode("label", null, [
              _cache[22] || (_cache[22] = _createTextVNode("Descrição *", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("textarea", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((formularioMeta.descricao) = $event)),
                required: "",
                rows: "2",
                placeholder: "Descreva o objetivo a alcançar."
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, formularioMeta.descricao]
              ])
            ]),
            _createElementVNode("div", _hoisted_17, [
              _createElementVNode("label", null, [
                _cache[23] || (_cache[23] = _createTextVNode("Indicador", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((formularioMeta.indicador) = $event)),
                  placeholder: "Ex.: escolas atendidas"
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioMeta.indicador]
                ])
              ]),
              _createElementVNode("label", null, [
                _cache[24] || (_cache[24] = _createTextVNode("Unidade de medida", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((formularioMeta.unidadeMedida) = $event)),
                  placeholder: "Ex.: escolas"
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioMeta.unidadeMedida]
                ])
              ])
            ]),
            _createElementVNode("div", _hoisted_18, [
              _createElementVNode("label", null, [
                _cache[25] || (_cache[25] = _createTextVNode("Valor previsto", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((formularioMeta.valorPrevisto) = $event)),
                  type: "number",
                  step: "any"
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioMeta.valorPrevisto]
                ])
              ]),
              _createElementVNode("label", null, [
                _cache[26] || (_cache[26] = _createTextVNode("Valor alcançado", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((formularioMeta.valorAlcancado) = $event)),
                  type: "number",
                  step: "any"
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioMeta.valorAlcancado]
                ])
              ])
            ]),
            _createElementVNode("div", _hoisted_19, [
              _createElementVNode("label", null, [
                _cache[27] || (_cache[27] = _createTextVNode("Prazo", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formularioMeta.prazo) = $event)),
                  type: "date"
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioMeta.prazo]
                ])
              ]),
              _createElementVNode("label", null, [
                _cache[29] || (_cache[29] = _createTextVNode("Situação *", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("select", {
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((formularioMeta.statusMeta) = $event))
                }, [...(_cache[28] || (_cache[28] = [
                  _createStaticVNode("<option value=\"pendente\" data-v-57c48d7c>Pendente</option><option value=\"em_andamento\" data-v-57c48d7c>Em andamento</option><option value=\"atingida\" data-v-57c48d7c>Atingida</option><option value=\"nao_atingida\" data-v-57c48d7c>Não atingida</option><option value=\"cancelada\" data-v-57c48d7c>Cancelada</option>", 5)
                ]))], 512 /* NEED_PATCH */), [
                  [_vModelSelect, formularioMeta.statusMeta]
                ])
              ])
            ]),
            _cache[30] || (_cache[30] = _createElementVNode("small", { class: "execution-hint" }, "Valores numéricos são opcionais para metas descritivas.", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_20, [
              (metaEditando.value)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    class: "execution-danger",
                    type: "button",
                    disabled: salvandoMeta.value,
                    onClick: excluirMeta
                  }, "Excluir meta", 8 /* PROPS */, _hoisted_21))
                : _createCommentVNode("v-if", true),
              (metaEditando.value)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 1,
                    class: "execution-secondary",
                    type: "button",
                    onClick: limparMeta
                  }, "Cancelar edição"))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                class: "execution-primary",
                type: "submit",
                disabled: salvandoMeta.value || !idIniciativa.value
              }, _toDisplayString(salvandoMeta.value ? 'Salvando…' : metaEditando.value ? 'Salvar alterações' : 'Salvar meta'), 9 /* TEXT, PROPS */, _hoisted_22)
            ])
          ], 32 /* NEED_HYDRATION */),
          _createElementVNode("div", _hoisted_23, [
            _createElementVNode("form", {
              class: "execution-form-card",
              onSubmit: _withModifiers(publicarAtualizacao, ["prevent"])
            }, [
              _cache[35] || (_cache[35] = _createElementVNode("h2", null, "Registrar atualização", -1 /* CACHED */)),
              _createElementVNode("label", null, [
                _cache[31] || (_cache[31] = _createTextVNode("Descrição *", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("textarea", {
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formularioAtualizacao.descricao) = $event)),
                  required: "",
                  rows: "3",
                  placeholder: "Relate uma nova etapa da iniciativa."
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioAtualizacao.descricao]
                ])
              ]),
              _createElementVNode("label", null, [
                _cache[32] || (_cache[32] = _createTextVNode("Resultado", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("textarea", {
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((formularioAtualizacao.resultado) = $event)),
                  rows: "3",
                  placeholder: "Descreva os resultados alcançados."
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, formularioAtualizacao.resultado]
                ])
              ]),
              _createElementVNode("label", null, [
                _cache[34] || (_cache[34] = _createTextVNode("Situação registrada (opcional)", -1 /* CACHED */)),
                _withDirectives(_createElementVNode("select", {
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formularioAtualizacao.statusRegistrado) = $event))
                }, [...(_cache[33] || (_cache[33] = [
                  _createStaticVNode("<option value=\"\" data-v-57c48d7c>Não informar</option><option value=\"planejado\" data-v-57c48d7c>Planejado</option><option value=\"em_andamento\" data-v-57c48d7c>Em andamento</option><option value=\"concluido\" data-v-57c48d7c>Concluído</option><option value=\"suspenso\" data-v-57c48d7c>Suspenso</option><option value=\"cancelado\" data-v-57c48d7c>Cancelado</option>", 6)
                ]))], 512 /* NEED_PATCH */), [
                  [_vModelSelect, formularioAtualizacao.statusRegistrado]
                ])
              ]),
              _createElementVNode("small", _hoisted_24, "Autor: " + _toDisplayString(_unref(auth).usuario?.nome || 'Usuário atual') + " · Data e hora registradas automaticamente.", 1 /* TEXT */),
              _createElementVNode("button", {
                class: "execution-primary",
                type: "submit",
                disabled: salvandoAtualizacao.value || !idIniciativa.value
              }, _toDisplayString(salvandoAtualizacao.value ? 'Publicando…' : 'Publicar atualização'), 9 /* TEXT, PROPS */, _hoisted_25)
            ], 32 /* NEED_HYDRATION */),
            _createElementVNode("section", _hoisted_26, [
              _cache[36] || (_cache[36] = _createElementVNode("h2", null, "Atualizações recentes", -1 /* CACHED */)),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(atualizacoes.value.slice(0, 5), (atualizacao) => {
                return (_openBlock(), _createElementBlock("article", {
                  key: atualizacao.idAtualizacao
                }, [
                  _createElementVNode("header", null, [
                    _createElementVNode("strong", null, _toDisplayString(atualizacao.nomeUsuario || 'Administrador'), 1 /* TEXT */),
                    _createElementVNode("time", null, _toDisplayString(new Date(atualizacao.dataAtualizacao).toLocaleString('pt-BR')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("p", null, _toDisplayString(atualizacao.descricao), 1 /* TEXT */),
                  (atualizacao.resultado)
                    ? (_openBlock(), _createElementBlock("small", _hoisted_27, _toDisplayString(atualizacao.resultado), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  (atualizacao.statusRegistrado)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_28, _toDisplayString(statusAtualizacao[atualizacao.statusRegistrado] || atualizacao.statusRegistrado), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]))
              }), 128 /* KEYED_FRAGMENT */)),
              (!atualizacoes.value.length)
                ? (_openBlock(), _createElementBlock("p", _hoisted_29, "Nenhuma atualização registrada."))
                : _createCommentVNode("v-if", true)
            ])
          ])
        ]),
        _cache[38] || (_cache[38] = _createElementVNode("footer", { class: "execution-footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-57c48d7c"
export default componente
