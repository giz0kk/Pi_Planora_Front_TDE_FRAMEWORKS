import { unref as _unref, createVNode as _createVNode, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, toDisplayString as _toDisplayString, withCtx as _withCtx, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, renderList as _renderList, Fragment as _Fragment, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = { class: "admin-shell" }
const _hoisted_2 = { class: "admin-layout" }
const _hoisted_3 = { class: "admin-content app-content" }
const _hoisted_4 = { class: "admin-date" }
const _hoisted_5 = { class: "admin-welcome" }
const _hoisted_6 = {
  class: "admin-metrics",
  "aria-label": "Resumo do sistema"
}
const _hoisted_7 = { class: "admin-metric app-card app-card--painel" }
const _hoisted_8 = { class: "admin-metric app-card app-card--painel" }
const _hoisted_9 = { class: "admin-metric app-card app-card--painel" }
const _hoisted_10 = { class: "admin-metric app-card app-card--painel" }
const _hoisted_11 = { class: "admin-table-card app-card app-card--painel" }
const _hoisted_12 = { class: "admin-section-heading" }
const _hoisted_13 = { class: "admin-table-subtitle" }
const _hoisted_14 = ["onClick"]
const _hoisted_15 = { key: 0 }
const _hoisted_16 = { key: 1 }
const _hoisted_17 = {
  key: 0,
  class: "admin-pagination"
}
const _hoisted_18 = { class: "admin-lower-grid" }
const _hoisted_19 = { class: "admin-info-card app-card app-card--painel" }
const _hoisted_20 = { class: "admin-info-card app-card app-card--painel" }

import AppTable from '../comum/AppTable.vue.js'
import FeedbackState from '../comum/FeedbackState.vue.js'
import PageHeading from '../comum/PageHeading.vue.js'
import StatusChip from '../comum/StatusChip.vue.js'
import { computed, onMounted, ref } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
import { useAuth } from '../../stores/auth.js'
import AppSidebar from '../comum/AppSidebar.vue.js'
import { itensAdmin } from '../../router/index.js'
import AppHeader from '../comum/AppHeader.vue.js'


const componente = {
  __name: 'PainelAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
const carregando = ref(true)
const erro = ref('')
const painel = ref(null)
const solicitacoesPendentes = computed(() => painel.value?.indicadores.solicitacoesPendentes ?? null)
const nomeAdministrador = computed(() => auth.usuario?.nome || 'Administrador')
const saudacao = computed(() => {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
})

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

  try {
    painel.value = await api.obterPainelAdmin({
      pagina: 1,
      limite: 5
    })
  } catch (falha) {
    erro.value = falha.message
  } finally {
    carregando.value = false
  }
})

function formatarData(data) {
  if (!data) return 'Sem prazo definido'
  const valor = new Date(`${data}T00:00:00`)
  return Number.isNaN(valor.getTime()) ? 'Sem prazo definido' : valor.toLocaleDateString('pt-BR')
}

function rotuloStatus(status) {
  return status?.replaceAll('_', ' ') || 'sem status'
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _createVNode(AppHeader, {
      class: "admin-topbar",
      administrativo: "",
      usuario: _unref(auth).usuario,
      onSair: sair
    }, null, 8 /* PROPS */, ["usuario"]),
    _createElementVNode("div", _hoisted_2, [
      _createVNode(AppSidebar, {
        class: "admin-sidebar",
        itens: _unref(itensAdmin),
        onSair: sair
      }, null, 8 /* PROPS */, ["itens"]),
      _createElementVNode("section", _hoisted_3, [
        _cache[23] || (_cache[23] = _createElementVNode("div", { class: "admin-breadcrumb app-breadcrumb" }, [
          _createTextVNode("Administração "),
          _createElementVNode("span", null, "/"),
          _createTextVNode(" Painel")
        ], -1 /* CACHED */)),
        _createVNode(PageHeading, {
          tag: "div",
          class: "admin-heading"
        }, {
          default: _withCtx(() => [
            _cache[2] || (_cache[2] = _createElementVNode("div", null, [
              _createElementVNode("h1", null, "Painel administrativo"),
              _createElementVNode("p", null, "Uma visão das iniciativas e das próximas ações.")
            ], -1 /* CACHED */)),
            _createElementVNode("span", _hoisted_4, _toDisplayString(new Date().toLocaleDateString('pt-BR')), 1 /* TEXT */)
          ]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("section", _hoisted_5, [
          _createElementVNode("div", null, [
            _cache[3] || (_cache[3] = _createElementVNode("span", { class: "admin-welcome__eyebrow" }, "PLANORA · SESFA", -1 /* CACHED */)),
            _createElementVNode("h2", null, _toDisplayString(saudacao.value) + ", " + _toDisplayString(nomeAdministrador.value) + ". Vamos transformar planos em ações?", 1 /* TEXT */),
            _cache[4] || (_cache[4] = _createElementVNode("p", null, "Gerencie iniciativas, acompanhe entregas e consulte pendências.", -1 /* CACHED */))
          ]),
          _createElementVNode("button", {
            type: "button",
            onClick: _cache[0] || (_cache[0] = $event => (emit('navegar', 'programas/novo')))
          }, [...(_cache[5] || (_cache[5] = [
            _createElementVNode("span", { "aria-hidden": "true" }, "＋", -1 /* CACHED */),
            _createTextVNode(" Novo programa", -1 /* CACHED */)
          ]))])
        ]),
        (erro.value)
          ? (_openBlock(), _createBlock(FeedbackState, {
              key: 0,
              tag: "p",
              tipo: "erro",
              class: "admin-error"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(erro.value), 1 /* TEXT */)
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true),
        _createElementVNode("div", _hoisted_6, [
          _createElementVNode("article", _hoisted_7, [
            _cache[6] || (_cache[6] = _createElementVNode("span", null, "Programas", -1 /* CACHED */)),
            _createElementVNode("strong", null, _toDisplayString(carregando.value ? '…' : painel.value?.indicadores.programas ?? '—'), 1 /* TEXT */),
            _cache[7] || (_cache[7] = _createElementVNode("small", null, "Programas não excluídos", -1 /* CACHED */))
          ]),
          _createElementVNode("article", _hoisted_8, [
            _cache[8] || (_cache[8] = _createElementVNode("span", null, "Projetos", -1 /* CACHED */)),
            _createElementVNode("strong", null, _toDisplayString(carregando.value ? '…' : painel.value?.indicadores.projetos ?? '—'), 1 /* TEXT */),
            _cache[9] || (_cache[9] = _createElementVNode("small", null, "Projetos não excluídos", -1 /* CACHED */))
          ]),
          _createElementVNode("article", _hoisted_9, [
            _cache[10] || (_cache[10] = _createElementVNode("span", null, "Atividades a concluir", -1 /* CACHED */)),
            _createElementVNode("strong", null, _toDisplayString(carregando.value ? '…' : painel.value?.indicadores.atividadesAConcluir ?? '—'), 1 /* TEXT */),
            _cache[11] || (_cache[11] = _createElementVNode("small", null, "Em aberto, bloqueadas ou em andamento", -1 /* CACHED */))
          ]),
          _createElementVNode("article", _hoisted_10, [
            _cache[12] || (_cache[12] = _createElementVNode("span", null, "Solicitações pendentes", -1 /* CACHED */)),
            _createElementVNode("strong", null, _toDisplayString(carregando.value ? '…' : solicitacoesPendentes.value ?? '—'), 1 /* TEXT */),
            _cache[13] || (_cache[13] = _createElementVNode("small", null, "Aguardando avaliação", -1 /* CACHED */))
          ])
        ]),
        _createElementVNode("section", _hoisted_11, [
          _createElementVNode("div", _hoisted_12, [
            _cache[14] || (_cache[14] = _createElementVNode("div", null, [
              _createElementVNode("h2", null, "Projetos em acompanhamento"),
              _createElementVNode("p", null, "Consulte o andamento das iniciativas.")
            ], -1 /* CACHED */)),
            _createElementVNode("button", {
              type: "button",
              onClick: _cache[1] || (_cache[1] = $event => (emit('navegar', 'projetos')))
            }, "Ver todos os projetos →")
          ]),
          _createVNode(AppTable, { class: "admin-table-scroll" }, {
            default: _withCtx(() => [
              _createElementVNode("table", null, [
                _cache[17] || (_cache[17] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "PROJETO / PROGRAMA"),
                    _createElementVNode("th", null, "SITUAÇÃO"),
                    _createElementVNode("th", null, "PRAZO"),
                    _createElementVNode("th", null, "ATIVIDADES"),
                    _createElementVNode("th", null, "AÇÃO")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(painel.value?.projetosEmAcompanhamento || [], (projeto) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: projeto.idProjeto
                    }, [
                      _createElementVNode("td", null, [
                        _createElementVNode("strong", null, _toDisplayString(projeto.nomeProjeto), 1 /* TEXT */),
                        _createElementVNode("small", _hoisted_13, _toDisplayString(projeto.nomePrograma || 'Projeto independente'), 1 /* TEXT */)
                      ]),
                      _createElementVNode("td", null, [
                        _createVNode(StatusChip, { class: "admin-status" }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(rotuloStatus(projeto.statusProjeto)), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */)
                      ]),
                      _createElementVNode("td", null, _toDisplayString(formatarData(projeto.dataFimPrevista)), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(projeto.atividadesConcluidas) + " de " + _toDisplayString(projeto.totalAtividades) + " concluídas", 1 /* TEXT */),
                      _createElementVNode("td", null, [
                        _createElementVNode("button", {
                          class: "admin-table-link",
                          type: "button",
                          onClick: $event => (emit('navegar', `projetos/${projeto.idProjeto}`))
                        }, "Acompanhar", 8 /* PROPS */, _hoisted_14)
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */)),
                  (!carregando.value && !painel.value?.projetosEmAcompanhamento.length)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_15, [...(_cache[15] || (_cache[15] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "admin-empty"
                        }, "Nenhum projeto em andamento no momento.", -1 /* CACHED */)
                      ]))]))
                    : _createCommentVNode("v-if", true),
                  (carregando.value)
                    ? (_openBlock(), _createElementBlock("tr", _hoisted_16, [...(_cache[16] || (_cache[16] = [
                        _createElementVNode("td", {
                          colspan: "5",
                          class: "admin-empty"
                        }, "Carregando projetos…", -1 /* CACHED */)
                      ]))]))
                    : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }),
          (painel.value?.paginacao.total)
            ? (_openBlock(), _createElementBlock("div", _hoisted_17, "Exibindo " + _toDisplayString(painel.value.projetosEmAcompanhamento.length) + " de " + _toDisplayString(painel.value.paginacao.total) + " projetos em andamento", 1 /* TEXT */))
            : _createCommentVNode("v-if", true)
        ]),
        _createElementVNode("div", _hoisted_18, [
          _createElementVNode("article", _hoisted_19, [
            _cache[20] || (_cache[20] = _createElementVNode("span", { class: "admin-info-card__label" }, "PRÓXIMA ATIVIDADE", -1 /* CACHED */)),
            (painel.value?.proximaAtividade)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _createElementVNode("h2", null, _toDisplayString(painel.value.proximaAtividade.titulo), 1 /* TEXT */),
                  _createElementVNode("p", null, _toDisplayString(painel.value.proximaAtividade.nomeProjeto) + " · " + _toDisplayString(formatarData(painel.value.proximaAtividade.dataFimPrevista)), 1 /* TEXT */)
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                  _cache[18] || (_cache[18] = _createElementVNode("h2", null, "Sem atividades pendentes", -1 /* CACHED */)),
                  _cache[19] || (_cache[19] = _createElementVNode("p", null, "Quando houver atividades a concluir, elas serão mostradas aqui.", -1 /* CACHED */))
                ], 64 /* STABLE_FRAGMENT */))
          ]),
          _createElementVNode("article", _hoisted_20, [
            _cache[21] || (_cache[21] = _createElementVNode("span", { class: "admin-info-card__label" }, "ACESSO ADMINISTRATIVO", -1 /* CACHED */)),
            _createElementVNode("h2", null, _toDisplayString(carregando.value ? 'Consultando solicitações…' : `${solicitacoesPendentes.value ?? 0} solicitações aguardam avaliação`), 1 /* TEXT */),
            _cache[22] || (_cache[22] = _createElementVNode("p", null, "As solicitações pendentes são contabilizadas a partir dos registros do banco.", -1 /* CACHED */))
          ])
        ]),
        _cache[24] || (_cache[24] = _createElementVNode("footer", { class: "admin-content__footer" }, "Ambiente administrativo · Dados carregados do Planora.", -1 /* CACHED */))
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-727c5687"
export default componente
