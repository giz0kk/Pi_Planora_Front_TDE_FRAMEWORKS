import { renderSlot as _renderSlot, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

import { onBeforeUnmount, onMounted, ref } from '../../vendor/vue.js'


const componente = {
  __name: 'AppTable',
  setup(__props) {

const area = ref(null)
let observador

function prepararCartoes() {
  const tabela = area.value?.querySelector(':scope > table:not(.grade-calendario)')
  if (!tabela?.tHead?.rows.length) return

  const cabecalho = tabela.tHead.rows[0]
  const rotulos = Array.from(cabecalho.cells, celula =>
    (celula.textContent.trim() || celula.getAttribute('aria-label') || '').replace(/\s+/g, ' ')
  )
  tabela.setAttribute('role', 'table')
  tabela.tHead.setAttribute('role', 'rowgroup')
  for (const linha of tabela.tHead.rows) {
    linha.setAttribute('role', 'row')
    for (const celula of linha.cells) celula.setAttribute('role', 'columnheader')
  }
  for (const grupo of tabela.tBodies) {
    grupo.setAttribute('role', 'rowgroup')
    for (const linha of grupo.rows) {
      linha.setAttribute('role', 'row')
      for (const celula of linha.cells) {
        celula.setAttribute('role', celula.tagName === 'TH' ? 'rowheader' : 'cell')
        const rotulo = celula.colSpan === 1 ? rotulos[celula.cellIndex] : ''
        if (rotulo) celula.dataset.rotulo = rotulo
        else delete celula.dataset.rotulo
      }
    }
  }
}

onMounted(() => {
  prepararCartoes()
  observador = new MutationObserver(prepararCartoes)
  observador.observe(area.value, { subtree: true, childList: true, characterData: true })
})
onBeforeUnmount(() => observador?.disconnect())

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("div", {
    ref_key: "area",
    ref: area,
    class: "app-table"
  }, [
    _renderSlot(_ctx.$slots, "default")
  ], 512 /* NEED_PATCH */))
}
}

}
export default componente
