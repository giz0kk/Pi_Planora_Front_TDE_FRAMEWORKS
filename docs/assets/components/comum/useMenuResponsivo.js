import { nextTick, onMounted, onUnmounted, ref, watch } from '../../vendor/vue.js'
import { useBreakpoint } from './useBreakpoint.js'

export const chaveMenuResponsivo = Symbol('menuResponsivo')
export const idMenuLateral = 'menu-lateral-planora'
export const idBotaoMenu = 'botao-menu-planora'

export function useMenuResponsivo(rotaAtual) {
  const computador = useBreakpoint()
  const aberto = ref(false)

  function fechar() {
    if (!aberto.value) return
    aberto.value = false
    nextTick(() => requestAnimationFrame(() => {
      // Ao navegar, o diálogo anterior precisa sair da camada modal antes do foco.
      if (aberto.value) return
      const botao = document.getElementById(idBotaoMenu) ?? document.querySelector('.app-header__marca')
      botao?.focus({ preventScroll: true })
    }))
  }

  function alternar() {
    if (aberto.value) fechar()
    else if (!computador.value) aberto.value = true
  }

  watch([computador, rotaAtual], fechar)
  onMounted(() => window.addEventListener('hashchange', fechar))
  onUnmounted(() => window.removeEventListener('hashchange', fechar))

  return { computador, aberto, alternar, fechar }
}
