import { computed, onBeforeUnmount, ref, watch } from '../../vendor/vue.js'

const limite = 20

export function useRolagemConsulta(carregarPagina, campoId) {
  const dados = ref([])
  const total = ref(0)
  const carregando = ref(true)
  const carregandoMais = ref(false)
  const erroInicial = ref(null)
  const erroMais = ref(null)
  const temMais = ref(false)
  const fimDaLista = ref(null)
  const completando = ref(false)
  let consulta

  async function buscarPagina(atual) {
    const { signal } = atual.controller
    const pagina = atual.proximaPagina
    const inicial = pagina === 1
    if (inicial) {
      erroInicial.value = null
      carregando.value = true
    } else {
      erroMais.value = null
      carregandoMais.value = true
    }

    try {
      const resposta = await carregarPagina({ pagina, limite, signal })
      if (signal.aborted) return false
      if (!Array.isArray(resposta?.dados) || !Number.isSafeInteger(resposta.paginacao?.total)) {
        throw new Error('O servidor retornou uma lista inválida.')
      }

      const itensNovos = resposta.dados.filter(item => {
        const id = String(item[campoId])
        if (atual.ids.has(id)) return false
        atual.ids.add(id)
        return true
      })
      dados.value = [...dados.value, ...itensNovos]
      total.value = resposta.paginacao.total
      atual.proximaPagina++
      temMais.value = resposta.dados.length > 0 && pagina * limite < total.value
      return true
    } catch (falha) {
      if (signal.aborted) return false
      if (falha.status === 401) {
        temMais.value = false
        window.location.replace('#login-user')
        return false
      }
      const mensagem = falha instanceof TypeError ? 'Não foi possível conectar à API do Planora.' : falha.message
      if (inicial) erroInicial.value = { mensagem, tentar: carregar }
      else erroMais.value = { mensagem, tentar: carregar }
      return false
    } finally {
      if (!signal.aborted) {
        carregando.value = false
        carregandoMais.value = false
      }
    }
  }

  function carregar() {
    const atual = consulta
    if (!atual || atual.controller.signal.aborted) return Promise.resolve(false)
    atual.pendente ??= buscarPagina(atual).finally(() => { atual.pendente = null })
    return atual.pendente
  }

  function recarregar() {
    consulta?.controller.abort()
    consulta = { controller: new AbortController(), proximaPagina: 1, ids: new Set(), pendente: null }
    dados.value = []
    total.value = 0
    temMais.value = false
    carregandoMais.value = false
    erroMais.value = null
    completando.value = false
    return carregar()
  }

  async function completar() {
    const atual = consulta
    if (!atual || completando.value) return false
    completando.value = true
    try {
      if (atual.pendente && !await atual.pendente) return false
      while (!atual.controller.signal.aborted && temMais.value) {
        if (!await carregar()) return false
      }
      return !atual.controller.signal.aborted
    } finally {
      if (atual === consulta) completando.value = false
    }
  }

  const podeCarregar = computed(() =>
    temMais.value && !carregando.value && !carregandoMais.value && !erroMais.value && !completando.value
  )
  watch([fimDaLista, podeCarregar, dados], ([alvo, disponivel], _, aoCancelar) => {
    if (!alvo || !disponivel) return
    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting && fimDaLista.value === alvo && podeCarregar.value) carregar()
    }, { rootMargin: '0px 0px 240px 0px' })
    observer.observe(alvo)
    aoCancelar(() => observer.disconnect())
  }, { flush: 'post' })

  onBeforeUnmount(() => consulta?.controller.abort())

  return { dados, total, carregando, carregandoMais, erroInicial, erroMais, temMais, fimDaLista, recarregar, completar }
}
