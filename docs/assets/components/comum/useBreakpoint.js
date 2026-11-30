import { onMounted, onUnmounted, ref } from '../../vendor/vue.js'

// Faixas documentadas em styles/tokens.css.
export function useBreakpoint() {
  const consulta = window.matchMedia('(min-width: 1200px)')
  const computador = ref(consulta.matches)

  function atualizar(evento) {
    computador.value = evento.matches
  }

  onMounted(() => consulta.addEventListener('change', atualizar))
  onUnmounted(() => consulta.removeEventListener('change', atualizar))
  return computador
}
