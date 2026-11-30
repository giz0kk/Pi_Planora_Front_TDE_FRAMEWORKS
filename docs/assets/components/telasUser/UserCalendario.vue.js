import { createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, renderList as _renderList, Fragment as _Fragment, createVNode as _createVNode, createTextVNode as _createTextVNode, withCtx as _withCtx, createBlock as _createBlock, normalizeClass as _normalizeClass, unref as _unref } from "../../vendor/vue.js"

const _hoisted_1 = {
  class: "painel filtros app-card",
  role: "group",
  "aria-label": "Filtros do calendário"
}
const _hoisted_2 = { class: "campo" }
const _hoisted_3 = { class: "selecao" }
const _hoisted_4 = ["value", "disabled"]
const _hoisted_5 = ["value"]
const _hoisted_6 = ["value"]
const _hoisted_7 = { class: "campo" }
const _hoisted_8 = { class: "selecao" }
const _hoisted_9 = ["value", "disabled"]
const _hoisted_10 = ["value"]
const _hoisted_11 = ["value"]
const _hoisted_12 = { class: "campo" }
const _hoisted_13 = { class: "selecao" }
const _hoisted_14 = ["value"]
const _hoisted_15 = ["value"]
const _hoisted_16 = { class: "campo" }
const _hoisted_17 = ["value"]
const _hoisted_18 = {
  class: "tipos",
  role: "group",
  "aria-label": "Tipos de evento"
}
const _hoisted_19 = ["aria-pressed", "onClick"]
const _hoisted_20 = { class: "visao-calendario" }
const _hoisted_21 = {
  class: "painel calendario app-card",
  "aria-labelledby": "mes-calendario"
}
const _hoisted_22 = { class: "secao" }
const _hoisted_23 = {
  id: "mes-calendario",
  "aria-live": "polite"
}
const _hoisted_24 = { "aria-label": "Navegação entre meses" }
const _hoisted_25 = ["disabled"]
const _hoisted_26 = ["disabled"]
const _hoisted_27 = {
  key: 1,
  class: "mensagem app-feedback app-feedback--erro"
}
const _hoisted_28 = { role: "alert" }
const _hoisted_29 = {
  class: "grade-calendario",
  "aria-labelledby": "mes-calendario"
}
const _hoisted_30 = ["title"]
const _hoisted_31 = ["data-eventos", "aria-label", "aria-pressed", "disabled", "onClick"]
const _hoisted_32 = ["datetime"]
const _hoisted_33 = ["aria-label", "title", "onClick"]
const _hoisted_34 = { class: "titulo-etiqueta" }
const _hoisted_35 = ["aria-label", "onClick"]
const _hoisted_36 = {
  key: 0,
  class: "painel painel-prazos app-card",
  "aria-labelledby": "prazos-calendario"
}
const _hoisted_37 = {
  key: 1,
  class: "prazos"
}
const _hoisted_38 = ["href"]
const _hoisted_39 = { class: "evento-detalhes" }
const _hoisted_40 = ["datetime"]
const _hoisted_41 = {
  class: "legenda",
  "aria-label": "Legenda do calendário"
}
const _hoisted_42 = { "aria-label": "Ícones de tipo" }
const _hoisted_43 = { "aria-label": "Cores de situação" }

import FeedbackState from '../comum/FeedbackState.vue.js'
import AppTable from '../comum/AppTable.vue.js'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from '../../vendor/vue.js'
import EmptyState from '../comum/EmptyState.vue.js'
import IconeConsulta from '../comum/IconeConsulta.vue.js'
import PortalConsulta from '../comum/PortalConsulta.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { formatarData } from '../../utils/formatarData.js'
import { dataValida, idValido } from '../../utils/validarFiltros.js'
import { listarProjetosParaFiltro } from '../../services/atividades.js'
import { listarEventosCalendario } from '../../services/calendario.js'
import { useAuth } from '../../stores/auth.js'

const rota = '#calendario-user'

const componente = {
  __name: 'UserCalendario',
  setup(__props) {

const tipos = {
  programa: { nome: 'Programa', plural: 'Programas', icone: 'programas-camadas' },
  projeto: { nome: 'Projeto', plural: 'Projetos', icone: 'projetos-pasta' },
  atividade: { nome: 'Atividade', plural: 'Atividades', icone: 'atividades' }
}
const tiposDisponiveis = Object.keys(tipos)
const todosOsTipos = tiposDisponiveis.join(',')
const situacoes = {
  planejado: 'Planejado', a_fazer: 'A fazer', em_andamento: 'Em andamento',
  concluido: 'Concluído', concluida: 'Concluída', suspenso: 'Suspenso',
  bloqueada: 'Bloqueada', cancelado: 'Cancelado', cancelada: 'Cancelada'
}
const coresSituacao = [
  ['planejado', 'Planejado / A fazer'], ['em_andamento', 'Em andamento'],
  ['concluido', 'Concluído / Concluída'], ['suspenso', 'Suspenso / Bloqueada'],
  ['cancelado', 'Cancelado / Cancelada']
]
const diasDaSemana = [
  ['Dom', 'Domingo'],
  ['Seg', 'Segunda-feira'], ['Ter', 'Terça-feira'], ['Qua', 'Quarta-feira'],
  ['Qui', 'Quinta-feira'], ['Sex', 'Sexta-feira'], ['Sáb', 'Sábado']
]
const formatoMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const formatoDia = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full', timeZone: 'UTC' })

function hoje() {
  const agora = new Date()
  return [agora.getFullYear(), agora.getMonth() + 1, agora.getDate()]
    .map((valor, indice) => String(valor).padStart(indice === 0 ? 4 : 2, '0'))
    .join('-')
}

function dataUtc(data) {
  return new Date(data + 'T00:00:00Z')
}

function dataIso(data) {
  return data.toISOString().split('T')[0]
}

function lerId(valor) {
  return idValido(valor) ? valor : ''
}

function lerConsulta() {
  const query = new URLSearchParams(window.location.hash.split('?')[1])
  const dataReferencia = dataValida(query.get('dataReferencia') || '')
  const mes = query.get('mes')
  const status = query.get('situacao') ?? query.get('statusAtividade')
  const tiposNaUrl = (query.get('tipos') ?? todosOsTipos).split(',')
  return {
    mes: mes && dataValida(mes + '-01') ? mes : (dataReferencia || hoje()).slice(0, 7),
    tipos: tiposDisponiveis.filter(tipo => tiposNaUrl.includes(tipo)).join(','),
    situacao: Object.hasOwn(situacoes, status) ? status : '',
    programa: lerId(query.get('programa') ?? query.get('idPrograma')),
    projeto: lerId(query.get('projeto') ?? query.get('idProjeto')),
    dataReferencia
  }
}

const auth = useAuth()
const usuario = ref(null)
const consulta = ref(lerConsulta())
const programas = ref(null)
const projetos = ref(null)
const eventos = ref([])
const carregando = ref(true)
const erro = ref(null)
const saindo = ref(false)
const tituloPrazos = ref(null)
let requisicaoAtual = 0
let requisicaoPendente

const projetosDoFiltro = computed(() => (projetos.value || []).filter(projeto =>
  !consulta.value.programa || String(projeto.idPrograma) === consulta.value.programa
))
const tiposSelecionados = computed(() => consulta.value.tipos.split(','))
const temFiltros = computed(() =>
  Boolean(consulta.value.programa || consulta.value.projeto || consulta.value.situacao ||
    consulta.value.tipos !== todosOsTipos)
)
const inicioMes = computed(() => dataUtc(consulta.value.mes + '-01'))
const tituloMes = computed(() => formatoMes.format(inicioMes.value))
const eventosPorDia = computed(() => {
  const dias = new Map()
  for (const evento of eventos.value) {
    if (!dias.has(evento.data)) dias.set(evento.data, [])
    dias.get(evento.data).push(evento)
  }
  return dias
})
const semanas = computed(() => {
  const inicio = inicioMes.value
  const deslocamento = inicio.getUTCDay()
  return Array.from({ length: 6 }, (_, semana) => Array.from({ length: 7 }, (_, coluna) => {
    const data = new Date(inicio)
    data.setUTCDate(1 - deslocamento + semana * 7 + coluna)
    const iso = dataIso(data)
    const foraDoMes = data.getUTCMonth() !== inicio.getUTCMonth()
    return {
      iso, numero: data.getUTCDate(), foraDoMes,
      dentroDoLimite: data.getUTCFullYear() >= 1 && data.getUTCFullYear() <= 9999,
      descricao: formatoDia.format(data),
      eventos: eventosPorDia.value.get(iso) || []
    }
  }))
})
const diaSelecionado = computed(() => semanas.value.flat().find(dia => dia.iso === consulta.value.dataReferencia))
const eventosDoPainel = computed(() => {
  if (diaSelecionado.value) return diaSelecionado.value.eventos
  const dataAtual = hoje()
  return eventos.value.filter(evento =>
    evento.evento === 'prazo' && evento.data.startsWith(consulta.value.mes) && evento.data >= dataAtual
  )
})

function registrarConsulta(alteracoes, substituir = false) {
  const proxima = { ...consulta.value, ...alteracoes }
  const query = new URLSearchParams({ mes: proxima.mes })
  if (proxima.tipos !== todosOsTipos) query.set('tipos', proxima.tipos)
  for (const campo of ['programa', 'projeto', 'situacao', 'dataReferencia']) {
    if (proxima[campo]) query.set(campo, proxima[campo])
  }
  const hash = `${rota}?${query}`
  if (hash === window.location.hash) return

  if (substituir) window.history.replaceState(null, '', hash)
  else window.history.pushState(null, '', hash)
  consulta.value = proxima
}

function sincronizarHash() {
  if (window.location.hash.split('?')[0] !== rota) return
  consulta.value = lerConsulta()
}

function selecionarPrograma(programa) {
  const projetoAtual = projetos.value?.find(projeto => String(projeto.idProjeto) === consulta.value.projeto)
  const projeto = !programa || String(projetoAtual?.idPrograma) === programa ? consulta.value.projeto : ''
  registrarConsulta({ programa, projeto })
}

function alternarTipo(tipo) {
  const selecionados = new Set(tiposSelecionados.value)
  if (selecionados.has(tipo)) selecionados.delete(tipo)
  else selecionados.add(tipo)
  registrarConsulta({ tipos: tiposDisponiveis.filter(item => selecionados.has(item)).join(',') })
}

function limparFiltros() {
  registrarConsulta({ programa: '', projeto: '', situacao: '', tipos: todosOsTipos })
}

function selecionarDia(dataReferencia) {
  registrarConsulta({ dataReferencia })
  nextTick(() => tituloPrazos.value?.focus())
}

function escolherData(valor) {
  const dataReferencia = dataValida(valor)
  registrarConsulta({ dataReferencia, mes: dataReferencia ? dataReferencia.slice(0, 7) : consulta.value.mes })
}

function mudarMes(deslocamento) {
  const data = new Date(inicioMes.value)
  data.setUTCMonth(data.getUTCMonth() + deslocamento)
  registrarConsulta({ mes: dataIso(data).slice(0, 7), dataReferencia: '' })
}

function irParaHoje() {
  const dataReferencia = hoje()
  const mesmoMes = dataReferencia.startsWith(consulta.value.mes)
  escolherData(dataReferencia)
  if (mesmoMes) carregar()
}

function tituloEvento(evento) {
  return evento.evento === 'inicio' ? 'Início: ' + evento.titulo : evento.titulo
}

function rotuloEvento(evento) {
  return [tipos[evento.tipo].nome, tituloEvento(evento), formatarData(evento.data), situacoes[evento.situacao]].join(' · ')
}

function linkEvento(evento) {
  if (evento.tipo === 'programa') return `/programas/${evento.idItem}#programa-user/${evento.idItem}`
  const idProjeto = evento.projeto.id
  return `/projetos/${idProjeto}#projeto-user/${idProjeto}`
}

function lidarComErro(falha, tentar) {
  if (falha.status === 401) {
    window.location.replace('#login-user')
    return
  }
  const mensagem = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
  erro.value = { mensagem, tentar }
}

async function carregar() {
  const requisicao = ++requisicaoAtual
  requisicaoPendente?.abort()
  requisicaoPendente = new AbortController()
  const { signal } = requisicaoPendente
  const filtros = consulta.value
  carregando.value = true
  erro.value = null
  try {
    if (!usuario.value) {
      const sessao = await auth.verificarSessaoUsuario({ signal })
      if (requisicao !== requisicaoAtual) return
      usuario.value = sessao.usuario
      programas.value = sessao.programas
    }

    const [lista, opcoesProjeto] = await Promise.all([
      listarEventosCalendario({ ...filtros, signal }),
      projetos.value ?? listarProjetosParaFiltro({ signal })
    ])
    if (requisicao !== requisicaoAtual) return
    projetos.value = opcoesProjeto
    eventos.value = lista
  } catch (falha) {
    if (requisicao === requisicaoAtual) lidarComErro(falha, carregar)
  } finally {
    if (requisicao === requisicaoAtual) carregando.value = false
  }
}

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

watch([
  () => consulta.value.mes, () => consulta.value.tipos, () => consulta.value.situacao,
  () => consulta.value.programa, () => consulta.value.projeto
], carregar)
onMounted(() => {
  registrarConsulta({}, true)
  window.addEventListener('hashchange', sincronizarHash)
  carregar()
})
onUnmounted(() => {
  requisicaoAtual++
  requisicaoPendente?.abort()
  window.removeEventListener('hashchange', sincronizarHash)
})

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(PortalConsulta, {
    titulo: "Calendário",
    descricao: "Consulte as atividades e os prazos das iniciativas.",
    usuario: usuario.value,
    "sair-desabilitado": !usuario.value || saindo.value,
    onSair: sair
  }, {
    default: _withCtx(() => [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("div", _hoisted_2, [
          _cache[8] || (_cache[8] = _createElementVNode("label", { for: "programa-calendario" }, "Programa", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_3, [
            _createElementVNode("select", {
              id: "programa-calendario",
              value: consulta.value.programa,
              disabled: !programas.value,
              onChange: _cache[0] || (_cache[0] = $event => (selecionarPrograma($event.target.value)))
            }, [
              _cache[7] || (_cache[7] = _createElementVNode("option", { value: "" }, "Todos os programas", -1 /* CACHED */)),
              (consulta.value.programa && !programas.value?.some(programa => String(programa.idPrograma) === consulta.value.programa))
                ? (_openBlock(), _createElementBlock("option", {
                    key: 0,
                    value: consulta.value.programa
                  }, "Programa " + _toDisplayString(consulta.value.programa), 9 /* TEXT, PROPS */, _hoisted_5))
                : _createCommentVNode("v-if", true),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(programas.value, (programa) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: programa.idPrograma,
                  value: String(programa.idPrograma)
                }, _toDisplayString(programa.nomePrograma), 9 /* TEXT, PROPS */, _hoisted_6))
              }), 128 /* KEYED_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_4),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ]),
        _createElementVNode("div", _hoisted_7, [
          _cache[10] || (_cache[10] = _createElementVNode("label", { for: "projeto-calendario" }, "Projeto", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_8, [
            _createElementVNode("select", {
              id: "projeto-calendario",
              value: consulta.value.projeto,
              disabled: !projetos.value,
              onChange: _cache[1] || (_cache[1] = $event => (registrarConsulta({ projeto: $event.target.value })))
            }, [
              _cache[9] || (_cache[9] = _createElementVNode("option", { value: "" }, "Todos os projetos", -1 /* CACHED */)),
              (consulta.value.projeto && !projetosDoFiltro.value.some(projeto => String(projeto.idProjeto) === consulta.value.projeto))
                ? (_openBlock(), _createElementBlock("option", {
                    key: 0,
                    value: consulta.value.projeto
                  }, "Projeto " + _toDisplayString(consulta.value.projeto), 9 /* TEXT, PROPS */, _hoisted_10))
                : _createCommentVNode("v-if", true),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(projetosDoFiltro.value, (projeto) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: projeto.idProjeto,
                  value: String(projeto.idProjeto)
                }, _toDisplayString(projeto.nomeProjeto), 9 /* TEXT, PROPS */, _hoisted_11))
              }), 128 /* KEYED_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_9),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ]),
        _createElementVNode("div", _hoisted_12, [
          _cache[12] || (_cache[12] = _createElementVNode("label", { for: "situacao-calendario" }, "Situação", -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_13, [
            _createElementVNode("select", {
              id: "situacao-calendario",
              value: consulta.value.situacao,
              onChange: _cache[2] || (_cache[2] = $event => (registrarConsulta({ situacao: $event.target.value })))
            }, [
              _cache[11] || (_cache[11] = _createElementVNode("option", { value: "" }, "Todas as situações", -1 /* CACHED */)),
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(situacoes, (rotulo, status) => {
                return _createElementVNode("option", {
                  key: status,
                  value: status
                }, _toDisplayString(rotulo), 9 /* TEXT, PROPS */, _hoisted_15)
              }), 64 /* STABLE_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_14),
            _createVNode(IconeConsulta, { nome: "chevron" })
          ])
        ]),
        _createElementVNode("div", _hoisted_16, [
          _cache[13] || (_cache[13] = _createElementVNode("label", { for: "data-calendario" }, "Data de referência", -1 /* CACHED */)),
          _createElementVNode("input", {
            id: "data-calendario",
            value: diaSelecionado.value?.iso || '',
            type: "date",
            lang: "pt-BR",
            min: "0001-01-01",
            max: "9999-12-31",
            onChange: _cache[3] || (_cache[3] = $event => (escolherData($event.target.value)))
          }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_17)
        ]),
        _createElementVNode("div", _hoisted_18, [
          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(tipos, (item, tipo) => {
            return _createElementVNode("button", {
              key: tipo,
              class: "app-button chip-tipo",
              type: "button",
              "aria-pressed": tiposSelecionados.value.includes(tipo),
              onClick: $event => (alternarTipo(tipo))
            }, [
              _createVNode(IconeConsulta, {
                nome: item.icone
              }, null, 8 /* PROPS */, ["nome"]),
              _createTextVNode(" " + _toDisplayString(item.plural), 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_19)
          }), 64 /* STABLE_FRAGMENT */))
        ])
      ]),
      _createElementVNode("div", _hoisted_20, [
        _createElementVNode("section", _hoisted_21, [
          _createElementVNode("header", _hoisted_22, [
            _createElementVNode("h2", _hoisted_23, _toDisplayString(tituloMes.value), 1 /* TEXT */),
            _createElementVNode("nav", _hoisted_24, [
              _createElementVNode("button", {
                class: "botao primario app-button app-button--primario",
                type: "button",
                disabled: consulta.value.mes === '0001-01',
                onClick: _cache[4] || (_cache[4] = $event => (mudarMes(-1)))
              }, "Mês anterior", 8 /* PROPS */, _hoisted_25),
              _createElementVNode("button", {
                class: "botao primario app-button app-button--primario",
                type: "button",
                onClick: irParaHoje
              }, "Hoje"),
              _createElementVNode("button", {
                class: "botao primario app-button app-button--primario",
                type: "button",
                disabled: consulta.value.mes === '9999-12',
                onClick: _cache[5] || (_cache[5] = $event => (mudarMes(1)))
              }, "Próximo mês", 8 /* PROPS */, _hoisted_26)
            ])
          ]),
          (carregando.value)
            ? (_openBlock(), _createBlock(FeedbackState, {
                key: 0,
                tag: "p",
                tipo: "carregando",
                class: "mensagem"
              }, {
                default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                  _createTextVNode("Carregando calendário…", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }))
            : (erro.value)
              ? (_openBlock(), _createElementBlock("div", _hoisted_27, [
                  _createElementVNode("p", _hoisted_28, _toDisplayString(erro.value.mensagem), 1 /* TEXT */),
                  _createElementVNode("button", {
                    class: "acao app-button app-button--texto",
                    type: "button",
                    onClick: _cache[6] || (_cache[6] = $event => (erro.value.tentar()))
                  }, "Tentar de novo")
                ]))
              : (_openBlock(), _createBlock(AppTable, {
                  key: 2,
                  class: "rolagem",
                  role: "region",
                  "aria-label": "Grade mensal do calendário",
                  tabindex: "0"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("table", _hoisted_29, [
                      _createElementVNode("thead", null, [
                        _createElementVNode("tr", null, [
                          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(diasDaSemana, ([curto, completo]) => {
                            return _createElementVNode("th", {
                              key: curto,
                              scope: "col"
                            }, [
                              _createElementVNode("abbr", { title: completo }, _toDisplayString(curto), 9 /* TEXT, PROPS */, _hoisted_30)
                            ])
                          }), 64 /* STABLE_FRAGMENT */))
                        ])
                      ]),
                      _createElementVNode("tbody", null, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(semanas.value, (semana) => {
                          return (_openBlock(), _createElementBlock("tr", {
                            key: semana[0].iso
                          }, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(semana, (dia) => {
                              return (_openBlock(), _createElementBlock("td", {
                                key: dia.iso,
                                class: _normalizeClass({ 'dia-selecionado': dia.iso === diaSelecionado.value?.iso })
                              }, [
                                _createElementVNode("button", {
                                  class: _normalizeClass(["dia", { 'outro-mes': dia.foraDoMes }]),
                                  type: "button",
                                  "data-eventos": dia.eventos.length || undefined,
                                  "aria-label": dia.eventos.length ? 'Ver todos os ' + dia.eventos.length + ' eventos de ' + dia.descricao : dia.descricao,
                                  "aria-pressed": dia.iso === diaSelecionado.value?.iso,
                                  disabled: !dia.dentroDoLimite,
                                  onClick: $event => (selecionarDia(dia.iso))
                                }, [
                                  _createElementVNode("time", {
                                    datetime: dia.dentroDoLimite ? dia.iso : undefined
                                  }, _toDisplayString(dia.numero), 9 /* TEXT, PROPS */, _hoisted_32)
                                ], 10 /* CLASS, PROPS */, _hoisted_31),
                                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(dia.eventos.slice(0, 3), (evento) => {
                                  return (_openBlock(), _createElementBlock("button", {
                                    key: evento.id,
                                    class: "etiqueta",
                                    type: "button",
                                    "aria-label": rotuloEvento(evento),
                                    title: rotuloEvento(evento),
                                    onClick: $event => (selecionarDia(dia.iso))
                                  }, [
                                    _createVNode(StatusChip, {
                                      situacao: evento.situacao
                                    }, {
                                      default: _withCtx(() => [
                                        _createVNode(IconeConsulta, {
                                          nome: tipos[evento.tipo].icone
                                        }, null, 8 /* PROPS */, ["nome"]),
                                        _createElementVNode("span", _hoisted_34, _toDisplayString(tituloEvento(evento)), 1 /* TEXT */)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
                                  ], 8 /* PROPS */, _hoisted_33))
                                }), 128 /* KEYED_FRAGMENT */)),
                                (dia.eventos.length > 3)
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 0,
                                      class: "mais-eventos app-button app-button--texto",
                                      type: "button",
                                      "aria-label": 'Ver todos os ' + dia.eventos.length + ' eventos de ' + dia.descricao,
                                      onClick: $event => (selecionarDia(dia.iso))
                                    }, "+" + _toDisplayString(dia.eventos.length - 3), 9 /* TEXT, PROPS */, _hoisted_35))
                                  : _createCommentVNode("v-if", true)
                              ], 2 /* CLASS */))
                            }), 128 /* KEYED_FRAGMENT */))
                          ]))
                        }), 128 /* KEYED_FRAGMENT */))
                      ])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }))
        ]),
        (!carregando.value && !erro.value)
          ? (_openBlock(), _createElementBlock("aside", _hoisted_36, [
              _createElementVNode("h2", {
                id: "prazos-calendario",
                ref_key: "tituloPrazos",
                ref: tituloPrazos,
                tabindex: "-1"
              }, _toDisplayString(diaSelecionado.value ? _unref(formatarData)(diaSelecionado.value.iso) : 'Próximos prazos do mês'), 513 /* TEXT, NEED_PATCH */),
              (!eventosDoPainel.value.length)
                ? (_openBlock(), _createBlock(EmptyState, {
                    key: 0,
                    mensagem: "Nenhum prazo neste período."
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
                : (_openBlock(), _createElementBlock("ul", _hoisted_37, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(eventosDoPainel.value, (evento) => {
                      return (_openBlock(), _createElementBlock("li", {
                        key: evento.id
                      }, [
                        _createElementVNode("a", {
                          href: linkEvento(evento),
                          class: "evento-painel"
                        }, [
                          _createVNode(IconeConsulta, {
                            nome: tipos[evento.tipo].icone
                          }, null, 8 /* PROPS */, ["nome"]),
                          _createElementVNode("span", _hoisted_39, [
                            _createElementVNode("strong", null, _toDisplayString(tituloEvento(evento)), 1 /* TEXT */),
                            _createElementVNode("small", null, [
                              _createTextVNode(_toDisplayString(tipos[evento.tipo].nome) + " · ", 1 /* TEXT */),
                              _createElementVNode("time", {
                                datetime: evento.data
                              }, _toDisplayString(_unref(formatarData)(evento.data)), 9 /* TEXT, PROPS */, _hoisted_40)
                            ]),
                            _createVNode(StatusChip, {
                              situacao: evento.situacao,
                              indicador: ""
                            }, {
                              default: _withCtx(() => [
                                _createTextVNode(_toDisplayString(situacoes[evento.situacao]), 1 /* TEXT */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
                          ])
                        ], 8 /* PROPS */, _hoisted_38)
                      ]))
                    }), 128 /* KEYED_FRAGMENT */))
                  ]))
            ]))
          : _createCommentVNode("v-if", true)
      ]),
      _createElementVNode("footer", _hoisted_41, [
        _createElementVNode("ul", _hoisted_42, [
          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(tipos, (item, tipo) => {
            return _createElementVNode("li", { key: tipo }, [
              _createVNode(IconeConsulta, {
                nome: item.icone
              }, null, 8 /* PROPS */, ["nome"]),
              _createTextVNode(" " + _toDisplayString(item.nome), 1 /* TEXT */)
            ])
          }), 64 /* STABLE_FRAGMENT */))
        ]),
        _createElementVNode("ul", _hoisted_43, [
          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(coresSituacao, ([situacao, rotulo]) => {
            return _createElementVNode("li", { key: situacao }, [
              _createVNode(StatusChip, {
                situacao: situacao,
                indicador: ""
              }, {
                default: _withCtx(() => [
                  _createTextVNode(_toDisplayString(rotulo), 1 /* TEXT */)
                ]),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["situacao"])
            ])
          }), 64 /* STABLE_FRAGMENT */))
        ])
      ])
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["usuario", "sair-desabilitado"]))
}
}

}
componente.__scopeId="data-v-829a9483"
export default componente
