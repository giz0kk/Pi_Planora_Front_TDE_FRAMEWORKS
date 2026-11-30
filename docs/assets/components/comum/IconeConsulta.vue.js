import { createElementVNode as _createElementVNode, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = {
  viewBox: "0 0 24 24",
  "aria-hidden": "true"
}
const _hoisted_2 = ["d"]


const componente = {
  __name: 'IconeConsulta',
  props: { nome: { type: String, required: true } },
  setup(__props) {



const caminhos = {
  inicio: 'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
  painel: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h8M8 12h8M8 16h4',
  programas: 'M4 5h16v14H4zM8 9h8M8 13h8',
  'programas-camadas': 'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  projetos: 'M4 7h16v13H4zM8 7V4h8v3M4 11h16',
  'projetos-pasta': 'M3 6h6l2 2h10v11H3z',
  atividades: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0z M9 12l2 2 4-4',
  'atividades-quadrado': 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 12l2.5 2.5L16 9',
  responsaveis: 'M12 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M3 20c0-3 2.4-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6m2 4c2 .7 3 2.3 3 5',
  'responsaveis-alternativo': 'M12 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M3 20c0-3 2.4-5 6-5s6 2 6 5m1-9a3 3 0 1 0 0-6m1 9c2 .7 3 2.3 3 5',
  participantes: 'M12 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M19.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z M3 20c0-3 2.4-5 6-5s6 2 6 5m1-4c3 0 5 1.5 5 4',
  execucao: 'M4 19V5m0 14h16M8 16l4-5 3 2 5-7',
  'execucao-painel': 'M4 19V5m0 14h17M8 16l4-5 3 2 5-7',
  historico: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5',
  calendario: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  relatorios: 'M4 19V5m0 14h16M8 15l3-4 3 2 4-6',
  acessos: 'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M19 13l2 1-2 4-2-1-2 1v2H9v-2l-2-1-2 1-2-4 2-1v-2l-2-1 2-4 2 1 2-1V4h6v2l2 1 2-1 2 4-2 1z',
  solicitacoes: 'M4 5h16v14H4zM8 9h8M8 13h5 M20 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0z',
  'solicitacoes-escudo': 'M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6z M9 12l2 2 4-4',
  conta: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-1a8 8 0 0 1 16 0v1',
  busca: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M14.2 14.2 21 21',
  chevron: 'm6 9 6 6 6-6',
  seta: 'M4 12h15m-6-6 6 6-6 6'
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("svg", _hoisted_1, [
    _createElementVNode("path", {
      d: caminhos[__props.nome]
    }, null, 8 /* PROPS */, _hoisted_2)
  ]))
}
}

}
export default componente
