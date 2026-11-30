import { createElementVNode as _createElementVNode, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, createVNode as _createVNode, createTextVNode as _createTextVNode, unref as _unref, createCommentVNode as _createCommentVNode, normalizeClass as _normalizeClass, withModifiers as _withModifiers, withCtx as _withCtx, createBlock as _createBlock } from "../../vendor/vue.js"

const _hoisted_1 = { class: "linha-filtros" }
const _hoisted_2 = { class: "campo" }
const _hoisted_3 = { class: "selecao" }
const _hoisted_4 = ["value"]
const _hoisted_5 = ["value"]
const _hoisted_6 = { class: "campo" }
const _hoisted_7 = { class: "selecao" }
const _hoisted_8 = ["value", "disabled"]
const _hoisted_9 = ["value"]
const _hoisted_10 = { class: "campo" }
const _hoisted_11 = { class: "selecao" }
const _hoisted_12 = ["value", "disabled"]
const _hoisted_13 = ["value"]
const _hoisted_14 = ["value"]
const _hoisted_15 = { class: "campo" }
const _hoisted_16 = { class: "selecao" }
const _hoisted_17 = ["value", "disabled"]
const _hoisted_18 = ["value"]
const _hoisted_19 = { class: "linha-filtros periodo" }
const _hoisted_20 = ["for"]
const _hoisted_21 = ["id", "value", "aria-invalid", "aria-describedby", "onChange"]
const _hoisted_22 = {
  key: 0,
  class: "texto-data-vazia",
  "aria-hidden": "true"
}
const _hoisted_23 = {
  key: 0,
  id: "erro-periodo-relatorio",
  role: "alert"
}
const _hoisted_24 = { class: "campo formato" }
const _hoisted_25 = ["value", "checked", "onChange"]
const _hoisted_26 = ["disabled"]
const _hoisted_27 = {
  class: "painel historico app-card",
  "aria-labelledby": "titulo-historico-relatorio"
}
const _hoisted_28 = {
  key: 1,
  class: "mensagem app-feedback app-feedback--erro"
}
const _hoisted_29 = { role: "alert" }
const _hoisted_30 = {
  key: 4,
  class: "linha-do-tempo"
}
const _hoisted_31 = ["datetime"]
const _hoisted_32 = { key: 0 }
const _hoisted_33 = { role: "status" }
const _hoisted_34 = { "aria-live": "polite" }
const _hoisted_35 = { key: 0 }
const _hoisted_36 = { role: "alert" }
const _hoisted_37 = {
  key: 0,
  class: "painel resumo app-card",
  "aria-labelledby": "titulo-resumo-relatorio"
}
const _hoisted_38 = { key: 0 }
const _hoisted_39 = {
  class: "total",
  role: "status"
}
const _hoisted_40 = { class: "indicador-total" }

import FeedbackState from '../comum/FeedbackState.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import IconeConsulta from '../comum/IconeConsulta.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import { useRolagemConsulta } from './useRolagemConsulta.js'
import { formatarData } from '../../utils/formatarData.js'
import { dataValida, idValido } from '../../utils/validarFiltros.js'
import {
  criarCsvRelatorio, dataNaoSelecionada, filtroIniciativa, listarHistoricoRelatorio, listarOpcoesRelatorio,
  listarResponsaveisRelatorio
} from '../../services/relatorios.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#relatorios-user'
const semTipo = 'Selecione um tipo para ver o histórico e exportar o relatório.'

const componente = {
  __name: 'UserRelatorios',
  setup(__props) {

const tipos = {
  programa: { id: 'idPrograma', nome: 'nomePrograma', status: 'statusPrograma', rotulo: 'Programa', plural: 'Programas' },
  projeto: { id: 'idProjeto', nome: 'nomeProjeto', status: 'statusProjeto', rotulo: 'Projeto', plural: 'Projetos' }
}
const titulosConsolidados = { programa: 'Todos os programas', projeto: 'Todos os projetos' }
const camposDatas = ['dataInicial', 'dataFinal']
const listaVazia = { dados: [], paginacao: { total: 0 } }
const situacoes = {
  planejado: 'Planejamento',
  em_andamento: 'Em andamento',
  concluido: 'Concluído',
  suspenso: 'Suspenso',
  cancelado: 'Cancelado'
}
const formatoDiaLocal = new Intl.DateTimeFormat('sv-SE', {
  year: 'numeric', month: '2-digit', day: '2-digit'
})

function lerConsulta() {
  const query = new URLSearchParams(window.location.hash.split('?')[1])
  const tipoDaSelecao = query.has('idPrograma') ? 'programa' : query.has('idProjeto') ? 'projeto' : ''
  const tipoNaUrl = query.get('tipoIniciativa')
  const tipo = tipoNaUrl === 'todos'
    ? tipoDaSelecao : tipoNaUrl ?? (tipoDaSelecao || (query.has('statusProjeto') ? 'projeto' : ''))
  const tipoIniciativa = Object.hasOwn(tipos, tipo) ? tipo : ''
  const idIniciativa = query.get(tipos[tipoDaSelecao]?.id) || ''
  const iniciativa = tipoIniciativa === tipoDaSelecao && idValido(idIniciativa)
    ? tipoDaSelecao + ':' + idIniciativa : ''
  const idUsuario = query.get('idUsuario') || ''
  const status = query.get('statusIniciativa') ?? query.get(tipos[tipoIniciativa]?.status)
  const automaticas = (query.get('datasAutomaticas') || '').split(',')
  const datasManuais = Object.fromEntries(camposDatas
    .filter(campo => query.has(campo) && !automaticas.includes(campo))
    .map(campo => [campo, dataValida(query.get(campo))]))
  return {
    tipoIniciativa,
    iniciativa,
    idUsuario: idValido(idUsuario) ? idUsuario : '',
    status: Object.hasOwn(situacoes, status) ? status : '',
    datasManuais,
    formato: query.get('formato') === 'csv' ? 'csv' : 'pdf'
  }
}

const auth = useAuth()
const usuario = ref(null)
const consulta = ref(lerConsulta())
const opcoes = ref({})
const responsaveis = ref([])
let escopoResponsaveis
const saindo = ref(false)
const exportando = ref(false)

function buscarIniciativa(selecao) {
  const [tipo, id] = selecao.split(':')
  return opcoes.value[tipo]?.find(item => String(item[tipos[tipo].id]) === id)
}

function datasDaConsulta({ iniciativa, datasManuais }) {
  const item = buscarIniciativa(iniciativa)
  return {
    dataInicial: datasManuais.dataInicial ?? dataValida(item?.dataInicio || ''),
    dataFinal: datasManuais.dataFinal ?? dataValida(item?.dataConclusao || item?.dataFimPrevista || '')
  }
}

const tipoAtual = computed(() => tipos[consulta.value.tipoIniciativa])
const iniciativas = computed(() => opcoes.value[consulta.value.tipoIniciativa])
const iniciativa = computed(() => buscarIniciativa(consulta.value.iniciativa))
const statusIniciativa = computed(() => iniciativa.value?.[tipoAtual.value.status])
const situacoesDisponiveis = computed(() => {
  const presentes = iniciativa.value ? [statusIniciativa.value] : (iniciativas.value || []).map(item =>
    item[tipoAtual.value.status]
  )
  return Object.entries(situacoes).filter(([valor]) => presentes.includes(valor) || consulta.value.status === valor)
})
const datas = computed(() => datasDaConsulta(consulta.value))
const intervaloInvalido = computed(() => {
  const { dataInicial, dataFinal } = datas.value
  return Boolean(dataInicial && dataFinal && dataInicial > dataFinal)
})
const temFiltros = computed(() => {
  const { iniciativa, status, idUsuario } = consulta.value
  return Boolean(iniciativa || status || idUsuario || datas.value.dataInicial || datas.value.dataFinal)
})
const podeExportar = computed(() => Boolean(consulta.value.tipoIniciativa) && !intervaloInvalido.value)
const mostrarResumo = computed(() => !consulta.value.tipoIniciativa ||
  (!carregando.value && !erro.value && !intervaloInvalido.value))

function diaLocal(timestamp) {
  return formatoDiaLocal.format(new Date(timestamp))
}

function registrarConsulta({ tipoIniciativa, iniciativa, status, idUsuario, datasManuais, formato }, substituir = false) {
  const query = new URLSearchParams({ tipoIniciativa, ...filtroIniciativa(iniciativa), formato })
  if (status) query.set('statusIniciativa', status)
  if (idUsuario) query.set('idUsuario', idUsuario)
  const datas = datasDaConsulta({ iniciativa, datasManuais })
  const automaticas = []
  for (const campo of camposDatas) {
    if (Object.hasOwn(datasManuais, campo)) query.set(campo, datas[campo])
    else if (datas[campo]) {
      query.set(campo, datas[campo])
      automaticas.push(campo)
    }
  }
  if (automaticas.length) query.set('datasAutomaticas', automaticas.join(','))
  const hash = `${rota}?${query}`
  if (hash === window.location.hash) return
  if (substituir) window.history.replaceState(null, '', hash)
  else window.history.pushState(null, '', hash)
}

function atualizarConsulta(alteracoes) {
  consulta.value = { ...consulta.value, ...alteracoes }
  registrarConsulta(consulta.value)
}

function trocarTipo(tipoIniciativa) {
  atualizarConsulta({ tipoIniciativa, iniciativa: '', idUsuario: '' })
}

function trocarIniciativa(iniciativa) {
  const [tipo] = iniciativa.split(':')
  const item = buscarIniciativa(iniciativa)
  const status = !item || item[tipos[tipo].status] === consulta.value.status ? consulta.value.status : ''
  atualizarConsulta({ iniciativa, idUsuario: '', status, datasManuais: iniciativa ? {} : consulta.value.datasManuais })
}

function editarData(campo, valor) {
  atualizarConsulta({ datasManuais: { ...consulta.value.datasManuais, [campo]: dataValida(valor) } })
}

function limparFiltros() {
  atualizarConsulta({ iniciativa: '', idUsuario: '', status: '', datasManuais: {} })
}

function sincronizarHash() {
  if (window.location.hash.split('?')[0] === rota) consulta.value = lerConsulta()
}

function lidarComErro(falha, tentar) {
  if (falha.status === 401) {
    window.location.replace('#login-user')
    return
  }
  const mensagem = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
  erro.value = { mensagem, tentar }
}

const {
  dados: atualizacoes, total, carregando, carregandoMais, erroInicial: erro, erroMais,
  fimDaLista, recarregar, completar
} = useRolagemConsulta(async ({ pagina, limite, signal }) => {
  const filtros = consulta.value
  if (!usuario.value) {
    const sessao = await auth.verificarSessaoUsuario({ signal })
    signal.throwIfAborted()
    usuario.value = sessao.usuario
  }

  if (!filtros.tipoIniciativa) {
    registrarConsulta(filtros, true)
    return listaVazia
  }
  if (pagina === 1) {
    const { tipoIniciativa } = filtros
    if (!Object.hasOwn(opcoes.value, tipoIniciativa)) {
      const itens = await listarOpcoesRelatorio({ tipoIniciativa, signal })
      signal.throwIfAborted()
      opcoes.value[tipoIniciativa] = itens
    }
    registrarConsulta(filtros, true)
  }
  const parametros = { ...filtros, ...datasDaConsulta(filtros), pagina, limite, signal }
  if (pagina > 1) return listarHistoricoRelatorio(parametros)

  const escopo = filtros.iniciativa || filtros.tipoIniciativa
  const [lista, vinculos] = await Promise.all([
    intervaloInvalido.value ? listaVazia : listarHistoricoRelatorio(parametros),
    escopo === escopoResponsaveis ? null : listarResponsaveisRelatorio(parametros)
  ])
  signal.throwIfAborted()
  if (vinculos) {
    escopoResponsaveis = escopo
    responsaveis.value = [...new Map(
      vinculos.map(item => [String(item.idUsuario), item])
    ).values()]
  }
  return lista
}, 'idAtualizacao')

async function sair() {
  if (saindo.value) return
  saindo.value = true
  try {
    await auth.logout()
    window.location.replace('#login-user')
  } catch (falha) {
    lidarComErro(falha, sair)
  } finally {
    saindo.value = false
  }
}

async function exportar() {
  if (!podeExportar.value || exportando.value) return
  const filtros = consulta.value
  const { formato, tipoIniciativa, iniciativa } = filtros
  exportando.value = true
  try {
    if (erro.value && !await erro.value.tentar()) return
    if (!await completar() || filtros !== consulta.value || !podeExportar.value) return
    if (formato === 'pdf') {
      await nextTick()
      window.print()
      return
    }
    const arquivo = new Blob([criarCsvRelatorio(atualizacoes.value, datas.value)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(arquivo)
    const link = document.createElement('a')
    link.href = url
    link.download = `relatorio-${iniciativa.replace(':', '-') || tipoIniciativa}.csv`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } finally {
    exportando.value = false
  }
}

watch(consulta, recarregar)
onMounted(() => {
  window.addEventListener('hashchange', sincronizarHash)
  recarregar()
})
onUnmounted(() => {
  window.removeEventListener('hashchange', sincronizarHash)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(PortalConsulta, {
    class: "tela-relatorios",
    titulo: "Relatórios",
    descricao: "Consulte resultados e o histórico de atualizações das iniciativas.",
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    onSair: sair
  }, {
    default: _withCtx(() => [
      _createElementVNode("form", {
        class: "painel filtros app-card",
        "aria-label": "Filtros do relatório",
        onSubmit: _withModifiers(exportar, ["prevent"])
      }, [
        _createElementVNode("div", _hoisted_1, [
          _createElementVNode("label", _hoisted_2, [
            _cache[7] || (_cache[7] = _createTextVNode("Tipo ", -1 /* CACHED */)),
            _createElementVNode("span", _hoisted_3, [
              _createElementVNode("select", {
                value: consulta.value.tipoIniciativa,
                onChange: _cache[0] || (_cache[0] = $event => (trocarTipo($event.target.value)))
              }, [
                _cache[6] || (_cache[6] = _createElementVNode("option", { value: "" }, "Nenhum selecionado", -1 /* CACHED */)),
                (_openBlock(), _createElementBlock(_Fragment, null, _renderList(tipos, (tipo, valor) => {
                  return _createElementVNode("option", {
                    key: valor,
                    value: valor
                  }, _toDisplayString(tipo.plural), 9 /* TEXT, PROPS */, _hoisted_5)
                }), 64 /* STABLE_FRAGMENT */))
              ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_4),
              _createVNode(IconeConsulta, { nome: "chevron" })
            ])
          ]),
          _createElementVNode("label", _hoisted_6, [
            _cache[9] || (_cache[9] = _createTextVNode("Iniciativa ", -1 /* CACHED */)),
            _createElementVNode("span", _hoisted_7, [
              _createElementVNode("select", {
                value: consulta.value.iniciativa,
                disabled: !iniciativas.value,
                onChange: _cache[1] || (_cache[1] = $event => (trocarIniciativa($event.target.value)))
              }, [
                _cache[8] || (_cache[8] = _createElementVNode("option", { value: "" }, "Nenhuma selecionada", -1 /* CACHED */)),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(iniciativas.value, (item) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: item[tipoAtual.value.id],
                    value: consulta.value.tipoIniciativa + ':' + item[tipoAtual.value.id]
                  }, _toDisplayString(item[tipoAtual.value.nome]), 9 /* TEXT, PROPS */, _hoisted_9))
                }), 128 /* KEYED_FRAGMENT */))
              ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_8),
              _createVNode(IconeConsulta, { nome: "chevron" })
            ])
          ]),
          _createElementVNode("label", _hoisted_10, [
            _cache[11] || (_cache[11] = _createTextVNode("Responsável ", -1 /* CACHED */)),
            _createElementVNode("span", _hoisted_11, [
              _createElementVNode("select", {
                value: consulta.value.idUsuario,
                disabled: _unref(carregando) || !consulta.value.tipoIniciativa,
                onChange: _cache[2] || (_cache[2] = $event => (atualizarConsulta({ idUsuario: $event.target.value })))
              }, [
                _cache[10] || (_cache[10] = _createElementVNode("option", { value: "" }, "Todos os responsáveis", -1 /* CACHED */)),
                (consulta.value.idUsuario && !responsaveis.value.some(item => String(item.idUsuario) === consulta.value.idUsuario))
                  ? (_openBlock(), _createElementBlock("option", {
                      key: 0,
                      value: consulta.value.idUsuario
                    }, "Responsável " + _toDisplayString(consulta.value.idUsuario), 9 /* TEXT, PROPS */, _hoisted_13))
                  : _createCommentVNode("v-if", true),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(responsaveis.value, (item) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: item.idUsuario,
                    value: String(item.idUsuario)
                  }, _toDisplayString(item.nomeUsuario), 9 /* TEXT, PROPS */, _hoisted_14))
                }), 128 /* KEYED_FRAGMENT */))
              ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_12),
              _createVNode(IconeConsulta, { nome: "chevron" })
            ])
          ]),
          _createElementVNode("label", _hoisted_15, [
            _cache[13] || (_cache[13] = _createTextVNode("Situação ", -1 /* CACHED */)),
            _createElementVNode("span", _hoisted_16, [
              _createElementVNode("select", {
                value: consulta.value.status,
                disabled: !iniciativas.value,
                onChange: _cache[3] || (_cache[3] = $event => (atualizarConsulta({ status: $event.target.value })))
              }, [
                _cache[12] || (_cache[12] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(situacoesDisponiveis.value, ([valor, rotulo]) => {
                  return (_openBlock(), _createElementBlock("option", {
                    key: valor,
                    value: valor
                  }, _toDisplayString(rotulo), 9 /* TEXT, PROPS */, _hoisted_18))
                }), 128 /* KEYED_FRAGMENT */))
              ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_17),
              _createVNode(IconeConsulta, { nome: "chevron" })
            ])
          ])
        ]),
        _createElementVNode("div", _hoisted_19, [
          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(camposDatas, (campo) => {
            return _createElementVNode("div", {
              key: campo,
              class: "campo"
            }, [
              _createElementVNode("label", {
                for: campo + '-relatorio'
              }, _toDisplayString(campo === 'dataInicial' ? 'Data inicial' : 'Data final'), 9 /* TEXT, PROPS */, _hoisted_20),
              _createElementVNode("div", {
                class: _normalizeClass(["entrada-data", { 'sem-data': !datas.value[campo] }])
              }, [
                _createElementVNode("input", {
                  id: campo + '-relatorio',
                  type: "date",
                  lang: "pt-BR",
                  value: datas.value[campo],
                  min: "0001-01-01",
                  max: "9999-12-31",
                  "aria-invalid": intervaloInvalido.value,
                  "aria-describedby": intervaloInvalido.value ? 'erro-periodo-relatorio' : undefined,
                  onChange: $event => (editarData(campo, $event.target.value))
                }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_21),
                (!datas.value[campo])
                  ? (_openBlock(), _createElementBlock("span", _hoisted_22, _toDisplayString(_unref(dataNaoSelecionada)), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ], 2 /* CLASS */),
              (campo === 'dataFinal' && intervaloInvalido.value)
                ? (_openBlock(), _createElementBlock("small", _hoisted_23, " Data final anterior à inicial. "))
                : _createCommentVNode("v-if", true)
            ])
          }), 64 /* STABLE_FRAGMENT */)),
          _createElementVNode("fieldset", _hoisted_24, [
            _cache[14] || (_cache[14] = _createElementVNode("legend", null, "Formato", -1 /* CACHED */)),
            _createElementVNode("div", null, [
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(['pdf', 'csv'], (opcao) => {
                return _createElementVNode("label", { key: opcao }, [
                  _createElementVNode("input", {
                    type: "radio",
                    name: "formato-relatorio",
                    value: opcao,
                    checked: consulta.value.formato === opcao,
                    onChange: $event => (atualizarConsulta({ formato: opcao }))
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_25),
                  _createElementVNode("span", null, _toDisplayString(opcao.toUpperCase()), 1 /* TEXT */)
                ])
              }), 64 /* STABLE_FRAGMENT */))
            ])
          ]),
          _createElementVNode("button", {
            class: "botao primario app-button app-button--primario",
            type: "submit",
            disabled: !podeExportar.value || exportando.value
          }, " Visualizar/Exportar Relatório ", 8 /* PROPS */, _hoisted_26)
        ])
      ], 32 /* NEED_HYDRATION */),
      _createElementVNode("div", {
        class: _normalizeClass(["resultados", { 'com-resumo': mostrarResumo.value }])
      }, [
        _createElementVNode("section", _hoisted_27, [
          _cache[16] || (_cache[16] = _createElementVNode("h2", { id: "titulo-historico-relatorio" }, "Histórico de atualizações", -1 /* CACHED */)),
          (_unref(carregando))
            ? (_openBlock(), _createBlock(FeedbackState, {
                key: 0,
                tag: "p",
                tipo: "carregando",
                class: "mensagem"
              }, {
                default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                  _createTextVNode("Carregando relatório…", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }))
            : (_unref(erro))
              ? (_openBlock(), _createElementBlock("div", _hoisted_28, [
                  _createElementVNode("p", _hoisted_29, _toDisplayString(_unref(erro).mensagem), 1 /* TEXT */),
                  _createElementVNode("button", {
                    class: "acao app-button app-button--texto",
                    type: "button",
                    onClick: _cache[4] || (_cache[4] = $event => (_unref(erro).tentar()))
                  }, "Tentar de novo")
                ]))
              : (!consulta.value.tipoIniciativa)
                ? (_openBlock(), _createBlock(EmptyState, {
                    key: 2,
                    mensagem: semTipo
                  }))
                : (!intervaloInvalido.value && !_unref(atualizacoes).length)
                  ? (_openBlock(), _createBlock(EmptyState, {
                      key: 3,
                      mensagem: "Nenhuma atualização encontrada."
                    }, {
                      default: _withCtx(() => [
                        (temFiltros.value)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              class: "acao app-button app-button--texto",
                              type: "button",
                              onClick: limparFiltros
                            }, "Limpar filtros"))
                          : _createCommentVNode("v-if", true)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : (!intervaloInvalido.value)
                    ? (_openBlock(), _createElementBlock("ol", _hoisted_30, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_unref(atualizacoes), (item) => {
                          return (_openBlock(), _createElementBlock("li", {
                            key: item.idAtualizacao
                          }, [
                            _createElementVNode("small", null, [
                              _createElementVNode("time", {
                                datetime: item.dataAtualizacao
                              }, _toDisplayString(_unref(formatarData)(diaLocal(item.dataAtualizacao))), 9 /* TEXT, PROPS */, _hoisted_31),
                              (item.nomeUsuario)
                                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                    _createTextVNode(" · " + _toDisplayString(item.nomeUsuario), 1 /* TEXT */)
                                  ], 64 /* STABLE_FRAGMENT */))
                                : _createCommentVNode("v-if", true)
                            ]),
                            _createElementVNode("h3", null, _toDisplayString(item.descricao), 1 /* TEXT */),
                            (item.resultado)
                              ? (_openBlock(), _createElementBlock("p", _hoisted_32, _toDisplayString(item.resultado), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]))
                        }), 128 /* KEYED_FRAGMENT */))
                      ]))
                    : _createCommentVNode("v-if", true),
          (consulta.value.tipoIniciativa && !_unref(carregando) && !_unref(erro) && !intervaloInvalido.value)
            ? (_openBlock(), _createElementBlock("div", {
                key: 5,
                ref_key: "fimDaLista",
                ref: fimDaLista,
                class: "resultados-rodape"
              }, [
                _createElementVNode("p", _hoisted_33, "Mostrando " + _toDisplayString(_unref(atualizacoes).length) + " de " + _toDisplayString(_unref(total)) + " " + _toDisplayString(_unref(total) === 1 ? 'registro' : 'registros'), 1 /* TEXT */),
                _createElementVNode("span", _hoisted_34, _toDisplayString(_unref(carregandoMais) ? 'Carregando mais…' : ''), 1 /* TEXT */),
                (_unref(erroMais))
                  ? (_openBlock(), _createElementBlock("div", _hoisted_35, [
                      _createElementVNode("p", _hoisted_36, _toDisplayString(_unref(erroMais).mensagem), 1 /* TEXT */),
                      _createElementVNode("button", {
                        class: "acao app-button app-button--texto",
                        type: "button",
                        onClick: _cache[5] || (_cache[5] = $event => (_unref(erroMais).tentar()))
                      }, "Tentar de novo")
                    ]))
                  : _createCommentVNode("v-if", true)
              ], 512 /* NEED_PATCH */))
            : _createCommentVNode("v-if", true)
        ]),
        (mostrarResumo.value)
          ? (_openBlock(), _createElementBlock("aside", _hoisted_37, [
              _cache[17] || (_cache[17] = _createElementVNode("h2", { id: "titulo-resumo-relatorio" }, "Resumo do período", -1 /* CACHED */)),
              (!consulta.value.tipoIniciativa)
                ? (_openBlock(), _createBlock(EmptyState, {
                    key: 0,
                    mensagem: semTipo
                  }))
                : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                    _createElementVNode("h3", null, _toDisplayString(iniciativa.value ? iniciativa.value[tipoAtual.value.nome] : titulosConsolidados[consulta.value.tipoIniciativa]), 1 /* TEXT */),
                    (iniciativa.value)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_38, _toDisplayString(tipoAtual.value.rotulo), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    (statusIniciativa.value)
                      ? (_openBlock(), _createBlock(StatusChip, {
                          key: 1,
                          indicador: "",
                          class: "situacao",
                          situacao: statusIniciativa.value
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(situacoes[statusIniciativa.value]), 1 /* TEXT */)
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["situacao"]))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("p", _hoisted_39, [
                      _createElementVNode("strong", _hoisted_40, _toDisplayString(_unref(total)), 1 /* TEXT */),
                      _createTextVNode(" " + _toDisplayString(_unref(total) === 1 ? 'registro no período' : 'registros no período'), 1 /* TEXT */)
                    ]),
                    _createElementVNode("p", null, "Data inicial · " + _toDisplayString(datas.value.dataInicial ? _unref(formatarData)(datas.value.dataInicial) : _unref(dataNaoSelecionada)), 1 /* TEXT */),
                    _createElementVNode("p", null, "Data final · " + _toDisplayString(datas.value.dataFinal ? _unref(formatarData)(datas.value.dataFinal) : _unref(dataNaoSelecionada)), 1 /* TEXT */)
                  ], 64 /* STABLE_FRAGMENT */))
            ]))
          : _createCommentVNode("v-if", true)
      ], 2 /* CLASS */),
      _cache[18] || (_cache[18] = _createElementVNode("footer", null, "Perfil de consulta · Histórico integrado ao relatório", -1 /* CACHED */))
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["usuario", "sair-desabilitado"]))
}
}

}
componente.__scopeId="data-v-46b68ee7"
export default componente
